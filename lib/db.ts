// Acceso a datos desde el navegador. Usa Supabase si las variables de entorno
// están configuradas; si no, un modo demostración que guarda en localStorage.
// La seguridad real la imponen las políticas RLS de supabase/schema.sql.
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { MUESTRA, type Candidato, type Colocacion, type Ficha, type Resumen, type Solicitud, type Vacante } from './catalogos';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const sb: SupabaseClient | null = url && anonKey ? createClient(url, anonKey) : null;
export const modo: 'supabase' | 'demo' = sb ? 'supabase' : 'demo';

type Tablas = { solicitudes: Solicitud; candidatos: Candidato; colocaciones: Colocacion };
type Tabla = keyof Tablas;

export type NuevaSolicitud = Omit<Solicitud, 'id' | 'created_at' | 'estado'>;
export type NuevoCandidato = Pick<Candidato, 'nombre' | 'telefono' | 'edad' | 'localidad' | 'puestos' | 'disponibilidad' | 'experiencia' | 'acepta_privacidad'>;

// ── Almacenamiento local (modo demostración) ──
const local = {
  get<T extends Tabla>(t: T): Tablas[T][] {
    try { return JSON.parse(localStorage.getItem('ej_' + t) || '[]'); } catch { return []; }
  },
  set<T extends Tabla>(t: T, v: Tablas[T][]) { localStorage.setItem('ej_' + t, JSON.stringify(v)); },
  add<T extends Tabla>(t: T, row: Omit<Tablas[T], 'id' | 'created_at'>) {
    const all = this.get(t);
    const id = all.reduce((m, r) => Math.max(m, r.id), 0) + 1;
    all.push({ id, created_at: new Date().toISOString(), ...row } as Tablas[T]);
    this.set(t, all);
  }
};

function check(error: { message: string } | null) {
  if (error) throw new Error(error.message || 'Error al conectar con la base de datos');
}

export const db = {
  async crearSolicitud(s: NuevaSolicitud) {
    const row = { ...s, estado: 'nueva' as const };
    if (!sb) return local.add('solicitudes', row);
    const { error } = await sb.from('solicitudes').insert(row);
    check(error);
  },

  async registrarCandidato(c: NuevoCandidato) {
    const row = { ...c, estado: 'registrado' as const, curso_completado: false, referencias_verificadas: 0 };
    if (!sb) return local.add('candidatos', row);
    const { error } = await sb.from('candidatos').insert(row);
    check(error);
  },

  // Fichas anónimas: reales si existen; si no, de muestra.
  async fichas(puesto: string): Promise<{ lista: Ficha[]; muestra: boolean }> {
    let reales: Ficha[] = [];
    if (sb) {
      const { data, error } = await sb.rpc('fichas_publicas', { p_puesto: puesto });
      if (!error && data) reales = data as Ficha[];
    } else {
      reales = local.get('candidatos')
        .filter(c => c.estado === 'listo' && c.curso_completado && c.puestos.includes(puesto))
        .map(c => ({ ficha: 'C-' + c.id, puesto, disponibilidad: c.disponibilidad, experiencia: c.experiencia || 'Sin experiencia previa; curso completado', referencias: c.referencias_verificadas }));
    }
    if (reales.length) return { lista: reales, muestra: false };
    return { lista: MUESTRA.filter(m => m.puesto === puesto), muestra: true };
  },

  // Vacantes abiertas, sin datos que identifiquen al negocio. null = no disponible.
  async vacantes(): Promise<Vacante[] | null> {
    if (sb) {
      const { data, error } = await sb.rpc('vacantes_publicas');
      return error ? null : ((data || []) as Vacante[]);
    }
    return local.get('solicitudes')
      .filter(s => s.estado === 'nueva' || s.estado === 'en_proceso')
      .sort((a, b) => b.id - a.id)
      .map(s => ({ id: s.id, publicada: s.created_at, puesto: s.puesto, temporada: s.temporada, personas: s.personas, giro: s.giro, horario: s.horario, fecha_inicio: s.fecha_inicio }));
  },

  async resumen(): Promise<Resumen | null> {
    if (sb) {
      const { data, error } = await sb.rpc('resumen_publico');
      return error ? null : (data as Resumen);
    }
    const c = local.get('candidatos'), s = local.get('solicitudes'), k = local.get('colocaciones');
    return {
      candidatos: c.filter(x => x.estado !== 'baja').length,
      listos: c.filter(x => x.estado === 'listo').length,
      solicitudes: s.length,
      colocados: k.filter(x => x.estado === 'primera_semana' || x.estado === 'pagado').length
    };
  },

  // ── Administración ──
  async haySesion() {
    if (!sb) return true;
    const { data } = await sb.auth.getSession();
    return !!data.session;
  },
  async entrar(email: string, password: string) {
    if (!sb) return;
    const { error } = await sb.auth.signInWithPassword({ email, password });
    check(error);
  },
  async salir() {
    if (sb) await sb.auth.signOut();
  },
  async esAdmin() {
    if (!sb) return true;
    const { data, error } = await sb.rpc('es_admin');
    return !error && data === true;
  },
  async listar<T extends Tabla>(t: T): Promise<Tablas[T][]> {
    if (!sb) return local.get(t).sort((a, b) => b.id - a.id);
    const { data, error } = await sb.from(t).select('*').order('id', { ascending: false });
    check(error);
    return (data || []) as Tablas[T][];
  },
  async actualizar<T extends Tabla>(t: T, id: number, cambios: Partial<Tablas[T]>) {
    if (!sb) return local.set(t, local.get(t).map(r => (r.id === id ? { ...r, ...cambios } : r)));
    const { error } = await sb.from(t).update(cambios as Record<string, unknown>).eq('id', id);
    check(error);
  },
  async eliminar(t: Tabla, id: number) {
    if (!sb) return local.set(t, local.get(t).filter(r => r.id !== id));
    const { error } = await sb.from(t).delete().eq('id', id);
    check(error);
  },
  async proponer(solicitud_id: number, candidato_id: number) {
    if (!sb) {
      if (local.get('colocaciones').some(k => k.solicitud_id === solicitud_id && k.candidato_id === candidato_id)) return;
      return local.add('colocaciones', { solicitud_id, candidato_id, estado: 'propuesto' });
    }
    const { error } = await sb.from('colocaciones').upsert(
      { solicitud_id, candidato_id, estado: 'propuesto' },
      { onConflict: 'solicitud_id,candidato_id', ignoreDuplicates: true }
    );
    check(error);
  }
};
