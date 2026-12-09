'use client';

import clsx from 'clsx';
import {
  BadgeCheck, Briefcase, CalendarDays, Download, Inbox, Loader2, LogOut, MessageCircle, RefreshCw, Search, ShieldAlert,
  Trash2, TrendingUp, UserPlus, Users, X
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Aviso, Campo, type Mensaje } from '@/components/Campo';
import { Counter, ease } from '@/components/motion';
import {
  ESTADOS_CAND, ESTADOS_COL, ESTADOS_SOL, PUESTOS, SM,
  type Candidato, type Colocacion, type Solicitud
} from '@/lib/catalogos';
import { db, modo } from '@/lib/db';
import { errorTexto, fecha, fmt, whatsapp } from '@/lib/util';

type Vista = 'cargando' | 'login' | 'noadmin' | 'panel';
type Pestana = 'solicitudes' | 'candidatos' | 'colocaciones';
type Datos = { solicitudes: Solicitud[]; candidatos: Candidato[]; colocaciones: Colocacion[] };

const ESTADOS = { solicitudes: ESTADOS_SOL, candidatos: ESTADOS_CAND, colocaciones: ESTADOS_COL };
const VERDES = ['cubierta', 'listo', 'colocado', 'pagado', 'primera_semana'];
const ROJOS = ['cancelada', 'baja', 'reemplazo'];
const tonoEstado = (e: string) => (ROJOS.includes(e) ? 'border-coral-500/40 text-coral-600 dark:text-coral-400' : VERDES.includes(e) ? 'border-mint-500/40 text-mint-500' : 'border-border');

function SelectEstado({ mapa, valor, onChange, label }: { mapa: Record<string, string>; valor: string; onChange: (v: string) => void; label: string }) {
  return (
    <select value={valor} aria-label={label} onChange={e => onChange(e.target.value)}
      className={clsx('h-9 cursor-pointer rounded-lg border bg-bg px-2.5 text-sm font-medium outline-none focus:ring-4 focus:ring-brand-500/15', tonoEstado(valor))}>
      {Object.entries(mapa).map(([k, t]) => <option key={k} value={k}>{t}</option>)}
    </select>
  );
}

const Fila = ({ children, i }: { children: ReactNode; i: number }) => (
  <motion.tr layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, delay: Math.min(i, 10) * 0.025 }}
    className="border-t border-border align-top transition-colors hover:bg-bg-soft/60">
    {children}
  </motion.tr>
);
const Th = ({ children, className }: { children?: ReactNode; className?: string }) => <th className={clsx('px-4 py-3 text-left text-xs font-semibold tracking-wide text-muted uppercase', className)}>{children}</th>;
const Td = ({ children, className }: { children?: ReactNode; className?: string }) => <td className={clsx('px-4 py-3.5', className)}>{children}</td>;
const Sub = ({ children }: { children: ReactNode }) => <span className="mt-0.5 block text-xs text-muted">{children}</span>;
const Wa = ({ tel }: { tel: string }) => (
  <a href={whatsapp(tel)} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-mint-500 hover:underline"><MessageCircle size={12} />{tel}</a>
);

export default function Panel() {
  const [vista, setVista] = useState<Vista>('cargando');
  const [datos, setDatos] = useState<Datos>({ solicitudes: [], candidatos: [], colocaciones: [] });
  const [tab, setTab] = useState<Pestana>('solicitudes');
  const [q, setQ] = useState('');
  const [estado, setEstado] = useState('');
  const [puesto, setPuesto] = useState('');
  const [msg, setMsg] = useState<Mensaje>(null);
  const [propuesta, setPropuesta] = useState<number | null>(null);
  const [cargando, setCargando] = useState(false);

  const fallo = (e: unknown) => setMsg({ tipo: 'bad', texto: 'Error: ' + errorTexto(e) });

  useEffect(() => {
    if (!msg || msg.tipo === 'bad') return;
    const t = setTimeout(() => setMsg(null), 2500);
    return () => clearTimeout(t);
  }, [msg]);

  const recargar = useCallback(async () => {
    setCargando(true);
    try {
      const [solicitudes, candidatos, colocaciones] = await Promise.all([db.listar('solicitudes'), db.listar('candidatos'), db.listar('colocaciones')]);
      setDatos({ solicitudes, candidatos, colocaciones });
    } catch (e) { fallo(e); }
    finally { setCargando(false); }
  }, []);

  const iniciar = useCallback(async () => {
    if (!(await db.haySesion())) return setVista('login');
    if (!(await db.esAdmin())) return setVista('noadmin');
    setVista('panel');
    await recargar();
  }, [recargar]);

  useEffect(() => { iniciar(); }, [iniciar]);

  const salir = async () => { await db.salir(); setVista('login'); };

  async function actualizar<T extends Pestana>(t: T, id: number, cambios: Partial<Datos[T][number]>) {
    try {
      await db.actualizar(t, id, cambios);
      setDatos(d => ({ ...d, [t]: (d[t] as Datos[T]).map(r => (r.id === id ? { ...r, ...cambios } : r)) }));
      setMsg({ tipo: 'ok', texto: 'Cambio guardado.' });
    } catch (e) { fallo(e); recargar(); }
  }

  async function quitarColocacion(id: number) {
    if (!confirm('¿Quitar esta colocación?')) return;
    try { await db.eliminar('colocaciones', id); await recargar(); } catch (e) { fallo(e); }
  }

  const nombreCand = useCallback((id: number) => datos.candidatos.find(c => c.id === id)?.nombre || `#${id}`, [datos.candidatos]);
  const sol = useCallback((id: number) => datos.solicitudes.find(s => s.id === id), [datos.solicitudes]);

  const filas = useMemo(() => {
    const txt = q.trim().toLowerCase();
    const pasa = (estadoFila: string, texto: string) => (!estado || estadoFila === estado) && (!txt || texto.toLowerCase().includes(txt));
    if (tab === 'solicitudes') return datos.solicitudes.filter(r => (!puesto || r.puesto === puesto) && pasa(r.estado, Object.values(r).flat().join(' ')));
    if (tab === 'candidatos') return datos.candidatos.filter(r => (!puesto || r.puestos.includes(puesto)) && pasa(r.estado, Object.values(r).flat().join(' ')));
    return datos.colocaciones.filter(r => pasa(r.estado, `${nombreCand(r.candidato_id)} ${sol(r.solicitud_id)?.negocio ?? ''}`));
  }, [datos, tab, q, estado, puesto, nombreCand, sol]);

  const kpis = useMemo(() => {
    const abiertas = datos.solicitudes.filter(x => x.estado === 'nueva' || x.estado === 'en_proceso');
    const exitos = datos.colocaciones.filter(x => x.estado === 'primera_semana' || x.estado === 'pagado').length;
    return [
      { icono: Inbox, n: abiertas.length, t: 'Solicitudes abiertas', s: `${abiertas.reduce((t, x) => t + x.personas, 0)} personas requeridas`, c: 'from-brand-500 to-brand-700' },
      { icono: Users, n: datos.candidatos.filter(x => x.estado !== 'baja').length, t: 'Candidatos activos', s: `${datos.candidatos.filter(x => x.estado === 'listo').length} listos para colocar`, c: 'from-coral-400 to-coral-600' },
      { icono: BadgeCheck, n: exitos, t: 'Colocaciones exitosas', s: 'primera semana cumplida', c: 'from-mint-500 to-emerald-700' },
      { icono: TrendingUp, n: null, v: `${fmt(SM * 3 * exitos)}–${fmt(SM * 5 * exitos)}`, t: 'Ingreso estimado', s: 'por colocaciones exitosas', c: 'from-brand-400 to-navy' }
    ];
  }, [datos]);

  function exportar() {
    if (!filas.length) return setMsg({ tipo: 'bad', texto: 'No hay registros para exportar.' });
    const cols = Object.keys(filas[0]);
    const celda = (v: unknown) => { const s = Array.isArray(v) ? v.join('; ') : String(v ?? ''); return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
    const csv = '﻿' + [cols.join(','), ...filas.map(r => cols.map(c => celda((r as unknown as Record<string, unknown>)[c])).join(','))].join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = `${tab}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  if (vista === 'cargando') return <div className="grid place-items-center py-32"><Loader2 className="animate-spin text-brand-500" size={32} /></div>;
  if (vista === 'login') return <Login onEntrar={iniciar} />;
  if (vista === 'noadmin') return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card mx-auto max-w-md p-8 text-center">
      <ShieldAlert size={40} className="mx-auto text-coral-500" />
      <h2 className="mt-4 text-2xl font-bold">Sin permisos</h2>
      <p className="mt-3 text-muted">Tu usuario inició sesión pero no está en la tabla <code className="rounded bg-bg-soft px-1.5">admins</code>. Pide a quien administra Supabase que ejecute el paso «Primer administrador» de <code className="rounded bg-bg-soft px-1.5">supabase/schema.sql</code> con tu correo.</p>
      <button className="btn btn-ghost mt-6" type="button" onClick={salir}><LogOut size={16} />Cerrar sesión</button>
    </motion.div>
  );

  const vacio = (
    <tr><td colSpan={6} className="px-4 py-16 text-center text-muted">
      <Inbox size={32} className="mx-auto mb-3 opacity-40" />No hay registros{datos[tab].length ? ' con estos filtros' : ' todavía'}.
    </td></tr>
  );

  return (
    <>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow">Panel del equipo</span>
          <h1 className="mt-3 text-4xl font-bold">Administración</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="btn btn-ghost btn-sm" type="button" onClick={exportar}><Download size={15} />CSV</button>
          <button className="btn btn-ghost btn-sm" type="button" onClick={recargar}><RefreshCw size={15} className={clsx(cargando && 'animate-spin')} />Actualizar</button>
          {modo === 'supabase' && <button className="btn btn-ghost btn-sm" type="button" onClick={salir}><LogOut size={15} />Salir</button>}
        </div>
      </motion.div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k, i) => (
          <motion.div key={k.t} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07, duration: 0.5, ease }} className="card relative overflow-hidden p-5">
            <div className={clsx('absolute -top-8 -right-8 size-24 rounded-full bg-gradient-to-br opacity-15 blur-xl', k.c)} />
            <span className={clsx('grid size-10 place-items-center rounded-xl bg-gradient-to-br text-white shadow-md', k.c)}><k.icono size={18} /></span>
            <p className="mt-4 font-display text-3xl font-bold">{k.n === null ? k.v : <Counter to={k.n} duration={0.9} />}</p>
            <p className="text-sm font-medium">{k.t}</p>
            <p className="text-xs text-muted">{k.s}</p>
          </motion.div>
        ))}
      </div>

      <div className="card mt-8 overflow-hidden">
        <div className="flex flex-wrap gap-1 border-b border-border px-3 pt-3" role="tablist">
          {(['solicitudes', 'candidatos', 'colocaciones'] as const).map(t => (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => { setTab(t); setEstado(''); }}
              className={clsx('relative cursor-pointer px-4 pt-2 pb-3 text-sm font-semibold transition-colors', tab === t ? 'text-fg' : 'text-muted hover:text-fg')}>
              {t[0].toUpperCase() + t.slice(1)}
              <span className="ml-2 rounded-full bg-bg-soft px-2 py-0.5 text-xs">{datos[t].length}</span>
              {tab === t && <motion.span layoutId="tab-line" className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-coral-500" />}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 border-b border-border bg-bg-soft/40 p-4">
          <label className="relative min-w-56 flex-1">
            <span className="sr-only">Buscar</span>
            <Search size={16} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted" />
            <input type="search" placeholder="Buscar nombre, negocio, teléfono…" value={q} onChange={e => setQ(e.target.value)} className="field h-10 pl-10 text-sm" />
          </label>
          <label className="w-44"><span className="sr-only">Estado</span>
            <select value={estado} onChange={e => setEstado(e.target.value)} className="field h-10 text-sm">
              <option value="">Todos los estados</option>
              {Object.entries(ESTADOS[tab]).map(([k, t]) => <option key={k} value={k}>{t}</option>)}
            </select>
          </label>
          {tab !== 'colocaciones' && (
            <label className="w-48"><span className="sr-only">Puesto</span>
              <select value={puesto} onChange={e => setPuesto(e.target.value)} className="field h-10 text-sm">
                <option value="">Todos los puestos</option>
                {PUESTOS.map(p => <option key={p}>{p}</option>)}
              </select>
            </label>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] text-sm">
            {tab === 'solicitudes' && (
              <>
                <thead><tr><Th>Fecha</Th><Th>Negocio</Th><Th>Necesita</Th><Th>Fichas</Th><Th>Estado</Th><Th /></tr></thead>
                <tbody>
                  <AnimatePresence initial={false}>
                    {(filas as Solicitud[]).map((r, i) => (
                      <Fila key={r.id} i={i}>
                        <Td className="whitespace-nowrap">{fecha(r.created_at)}<Sub>#{r.id}</Sub></Td>
                        <Td><b>{r.negocio}</b><Sub>{r.giro} · {r.contacto}</Sub><Wa tel={r.telefono} /></Td>
                        <Td><span className="font-semibold">{r.personas} × {r.puesto}</span><Sub>{r.temporada}{r.horario ? ` · ${r.horario}` : ''}{r.fecha_inicio ? ` · desde ${fecha(r.fecha_inicio + 'T12:00')}` : ''}</Sub>{r.notas && <Sub>“{r.notas}”</Sub>}</Td>
                        <Td>{r.candidatos_elegidos?.length ? <div className="flex flex-wrap gap-1">{r.candidatos_elegidos.map(x => <span key={x} className="badge bg-coral-500/10 text-coral-600 dark:text-coral-400">{x}</span>)}</div> : <span className="text-muted">—</span>}</Td>
                        <Td><SelectEstado mapa={ESTADOS_SOL} valor={r.estado} label={`Estado de la solicitud ${r.id}`} onChange={v => actualizar('solicitudes', r.id, { estado: v as Solicitud['estado'] })} /></Td>
                        <Td><button className="btn btn-primary btn-sm" type="button" onClick={() => setPropuesta(r.id)}><UserPlus size={14} />Proponer</button></Td>
                      </Fila>
                    ))}
                  </AnimatePresence>
                  {!filas.length && vacio}
                </tbody>
              </>
            )}
            {tab === 'candidatos' && (
              <>
                <thead><tr><Th>Registro</Th><Th>Persona</Th><Th>Puestos y disponibilidad</Th><Th className="text-center">Curso</Th><Th>Refs.</Th><Th>Estado</Th></tr></thead>
                <tbody>
                  <AnimatePresence initial={false}>
                    {(filas as Candidato[]).map((r, i) => (
                      <Fila key={r.id} i={i}>
                        <Td className="whitespace-nowrap">{fecha(r.created_at)}<Sub>C-{r.id}</Sub></Td>
                        <Td><b>{r.nombre}</b><Sub>{[r.edad && `${r.edad} años`, r.localidad].filter(Boolean).join(' · ')}</Sub><Wa tel={r.telefono} /></Td>
                        <Td className="max-w-72"><span className="font-medium">{r.puestos.join(', ')}</span><Sub>{r.disponibilidad.join(' · ')}</Sub>{r.experiencia && <Sub>“{r.experiencia}”</Sub>}</Td>
                        <Td className="text-center">
                          <input type="checkbox" checked={r.curso_completado} aria-label={`Curso completado por ${r.nombre}`} className="size-5 cursor-pointer accent-mint-500"
                            onChange={e => actualizar('candidatos', r.id, { curso_completado: e.target.checked })} />
                        </Td>
                        <Td>
                          <select value={r.referencias_verificadas} aria-label="Referencias verificadas" className="h-9 cursor-pointer rounded-lg border border-border bg-bg px-2 text-sm"
                            onChange={e => actualizar('candidatos', r.id, { referencias_verificadas: parseInt(e.target.value) })}>
                            {[0, 1, 2, 3, 4, 5].map(n => <option key={n}>{n}</option>)}
                          </select>
                        </Td>
                        <Td><SelectEstado mapa={ESTADOS_CAND} valor={r.estado} label={`Estado de ${r.nombre}`} onChange={v => actualizar('candidatos', r.id, { estado: v as Candidato['estado'] })} /></Td>
                      </Fila>
                    ))}
                  </AnimatePresence>
                  {!filas.length && vacio}
                </tbody>
              </>
            )}
            {tab === 'colocaciones' && (
              <>
                <thead><tr><Th>Fecha</Th><Th>Candidato</Th><Th>Negocio</Th><Th>Estado</Th><Th /></tr></thead>
                <tbody>
                  <AnimatePresence initial={false}>
                    {(filas as Colocacion[]).map((r, i) => {
                      const s = sol(r.solicitud_id);
                      return (
                        <Fila key={r.id} i={i}>
                          <Td className="whitespace-nowrap">{fecha(r.created_at)}</Td>
                          <Td><b>{nombreCand(r.candidato_id)}</b><Sub>C-{r.candidato_id}</Sub></Td>
                          <Td>{s?.negocio ?? `#${r.solicitud_id}`}<Sub>{s ? `${s.puesto} · ${s.temporada}` : ''}</Sub></Td>
                          <Td><SelectEstado mapa={ESTADOS_COL} valor={r.estado} label="Estado de la colocación" onChange={v => actualizar('colocaciones', r.id, { estado: v as Colocacion['estado'] })} /></Td>
                          <Td><button className="btn btn-ghost btn-sm text-coral-600 dark:text-coral-400" type="button" onClick={() => quitarColocacion(r.id)}><Trash2 size={14} />Quitar</button></Td>
                        </Fila>
                      );
                    })}
                  </AnimatePresence>
                  {!filas.length && vacio}
                </tbody>
              </>
            )}
          </table>
        </div>
      </div>

      <div className="fixed right-5 bottom-5 z-50 w-80"><Aviso msg={msg} /></div>

      <AnimatePresence>
        {propuesta !== null && sol(propuesta) && (
          <Proponer
            solicitud={sol(propuesta)!}
            datos={datos}
            onCerrar={() => setPropuesta(null)}
            onProponer={async candId => {
              const s = sol(propuesta)!;
              try {
                await db.proponer(s.id, candId);
                if (s.estado === 'nueva') await db.actualizar('solicitudes', s.id, { estado: 'en_proceso' });
                await recargar();
              } catch (e) { fallo(e); }
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}

function Login({ onEntrar }: { onEntrar: () => void }) {
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [msg, setMsg] = useState<Mensaje>(null);
  const [enviando, setEnviando] = useState(false);

  async function entrar(e: FormEvent) {
    e.preventDefault();
    setEnviando(true);
    try { await db.entrar(email.trim(), pw); onEntrar(); }
    catch (ex) { setMsg({ tipo: 'bad', texto: 'No se pudo iniciar sesión: ' + errorTexto(ex) }); }
    finally { setEnviando(false); }
  }

  return (
    <motion.form initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.5, ease }} noValidate onSubmit={entrar}
      className="card relative mx-auto max-w-md overflow-hidden p-8">
      <div className="animate-aurora pointer-events-none absolute -top-20 -right-20 size-56 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="relative">
        <span className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-navy text-white shadow-lg"><Briefcase size={22} /></span>
        <h1 className="mt-5 text-3xl font-bold">Administración</h1>
        <p className="mt-1 text-sm text-muted">Acceso solo para el equipo.</p>
        <div className="mt-6 space-y-4">
          <Campo id="em" label="Correo"><input type="email" autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} /></Campo>
          <Campo id="pw" label="Contraseña"><input type="password" autoComplete="current-password" value={pw} onChange={e => setPw(e.target.value)} /></Campo>
        </div>
        <button className="btn btn-primary mt-6 w-full" type="submit" disabled={enviando}>{enviando ? <><Loader2 size={17} className="animate-spin" />Entrando…</> : 'Entrar'}</button>
        <Aviso msg={msg} />
      </div>
    </motion.form>
  );
}

function Proponer({ solicitud: s, datos, onCerrar, onProponer }: { solicitud: Solicitud; datos: Datos; onCerrar: () => void; onProponer: (candId: number) => Promise<void> }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ocupado, setOcupado] = useState<number | null>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') onCerrar(); };
    window.addEventListener('keydown', esc);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', esc); document.body.style.overflow = ''; prev?.focus(); };
  }, [onCerrar]);

  const ya = new Set(datos.colocaciones.filter(k => k.solicitud_id === s.id).map(k => k.candidato_id));
  const aptos = datos.candidatos
    .filter(c => c.puestos.includes(s.puesto) && c.estado !== 'baja' && c.estado !== 'colocado')
    .map(c => ({ c, puntos: (c.disponibilidad.includes(s.temporada) ? 4 : 0) + (c.curso_completado ? 2 : 0) + c.referencias_verificadas + (c.estado === 'listo' ? 1 : 0) }))
    .sort((a, b) => b.puntos - a.puntos);

  return (
    <motion.div className="fixed inset-0 z-50 grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-navy/60 backdrop-blur-sm" onClick={onCerrar} />
      <motion.div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="dlg-t"
        initial={{ opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.97 }} transition={{ type: 'spring', stiffness: 380, damping: 32 }}
        className="card relative flex max-h-[85vh] w-full max-w-xl flex-col overflow-hidden outline-none">
        <div className="flex items-start justify-between gap-4 border-b border-border p-5">
          <div>
            <p className="text-xs font-semibold tracking-wide text-coral-500 uppercase">Proponer candidatos</p>
            <h3 id="dlg-t" className="mt-1 text-lg font-bold">{s.negocio}</h3>
            <p className="flex items-center gap-1.5 text-sm text-muted"><Users size={14} />{s.personas} × {s.puesto} <CalendarDays size={14} className="ml-1" />{s.temporada}</p>
          </div>
          <button type="button" aria-label="Cerrar" onClick={onCerrar} className="grid size-9 cursor-pointer place-items-center rounded-lg hover:bg-bg-soft"><X size={18} /></button>
        </div>
        <div className="overflow-y-auto p-3">
          {!aptos.length && <p className="p-10 text-center text-muted">No hay candidatos registrados para este puesto.</p>}
          {aptos.map(({ c, puntos }, i) => (
            <motion.div key={c.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
              className="flex items-center justify-between gap-3 rounded-xl p-3 hover:bg-bg-soft">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-800 text-xs font-bold text-white">{puntos}</span>
                <div className="min-w-0">
                  <p className="truncate font-semibold">{c.nombre} <span className="text-xs font-normal text-muted">C-{c.id}</span></p>
                  <div className="mt-1 flex flex-wrap gap-1">
                    <span className={clsx('badge border', tonoEstado(c.estado))}>{ESTADOS_CAND[c.estado]}</span>
                    {c.disponibilidad.includes(s.temporada) ? <span className="badge bg-mint-500/12 text-mint-500">Disponible</span> : <span className="badge bg-coral-500/10 text-coral-500">Otras fechas</span>}
                    {c.curso_completado && <span className="badge bg-brand-500/10 text-brand-600 dark:text-brand-300">Curso</span>}
                    <span className="badge bg-bg-soft text-muted">{c.referencias_verificadas} refs.</span>
                  </div>
                </div>
              </div>
              <button className={clsx('btn btn-sm shrink-0', ya.has(c.id) ? 'btn-coral' : 'btn-ghost')} type="button" disabled={ya.has(c.id) || ocupado === c.id}
                onClick={async () => { setOcupado(c.id); await onProponer(c.id); setOcupado(null); }}>
                {ocupado === c.id ? <Loader2 size={14} className="animate-spin" /> : ya.has(c.id) ? 'Propuesto' : 'Proponer'}
              </button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
