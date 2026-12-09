'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Aviso, Campo, type Mensaje } from '@/components/Campo';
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

function Badge({ estado, mapa }: { estado: string; mapa: Record<string, string> }) {
  const c = ROJOS.includes(estado) ? ' coral' : VERDES.includes(estado) ? ' ok' : '';
  return <span className={'badge' + c}>{mapa[estado] || estado}</span>;
}

function SelectEstado({ mapa, valor, onChange, label }: { mapa: Record<string, string>; valor: string; onChange: (v: string) => void; label: string }) {
  return (
    <select value={valor} aria-label={label} onChange={e => onChange(e.target.value)}>
      {Object.entries(mapa).map(([k, t]) => <option key={k} value={k}>{t}</option>)}
    </select>
  );
}

export default function Panel() {
  const [vista, setVista] = useState<Vista>('cargando');
  const [datos, setDatos] = useState<Datos>({ solicitudes: [], candidatos: [], colocaciones: [] });
  const [tab, setTab] = useState<Pestana>('solicitudes');
  const [q, setQ] = useState('');
  const [estado, setEstado] = useState('');
  const [puesto, setPuesto] = useState('');
  const [msg, setMsg] = useState<Mensaje>(null);
  const [propuesta, setPropuesta] = useState<number | null>(null);

  const fallo = (e: unknown) => setMsg({ tipo: 'bad', texto: 'Error: ' + errorTexto(e) });

  const recargar = useCallback(async () => {
    try {
      const [solicitudes, candidatos, colocaciones] = await Promise.all([db.listar('solicitudes'), db.listar('candidatos'), db.listar('colocaciones')]);
      setDatos({ solicitudes, candidatos, colocaciones });
    } catch (e) { fallo(e); }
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

  const nombreCand = (id: number) => datos.candidatos.find(c => c.id === id)?.nombre || `#${id}`;
  const sol = (id: number) => datos.solicitudes.find(s => s.id === id);

  const filas = useMemo(() => {
    const txt = q.trim().toLowerCase();
    const pasa = (estadoFila: string, texto: string) => (!estado || estadoFila === estado) && (!txt || texto.toLowerCase().includes(txt));
    if (tab === 'solicitudes') return datos.solicitudes.filter(r => (!puesto || r.puesto === puesto) && pasa(r.estado, Object.values(r).flat().join(' ')));
    if (tab === 'candidatos') return datos.candidatos.filter(r => (!puesto || r.puestos.includes(puesto)) && pasa(r.estado, Object.values(r).flat().join(' ')));
    return datos.colocaciones.filter(r => pasa(r.estado, `${nombreCand(r.candidato_id)} ${sol(r.solicitud_id)?.negocio ?? ''}`));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [datos, tab, q, estado, puesto]);

  const kpis = useMemo(() => {
    const abiertas = datos.solicitudes.filter(x => x.estado === 'nueva' || x.estado === 'en_proceso');
    const exitos = datos.colocaciones.filter(x => x.estado === 'primera_semana' || x.estado === 'pagado').length;
    return [
      [abiertas.length, `solicitudes abiertas · ${abiertas.reduce((t, x) => t + x.personas, 0)} personas`],
      [datos.candidatos.filter(x => x.estado !== 'baja').length, `candidatos activos · ${datos.candidatos.filter(x => x.estado === 'listo').length} listos`],
      [exitos, 'colocaciones con primera semana cumplida'],
      [`${fmt(SM * 3 * exitos)}–${fmt(SM * 5 * exitos)}`, 'ingreso estimado por colocaciones']
    ] as const;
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

  if (vista === 'cargando') return <p className="soft">Cargando…</p>;
  if (vista === 'login') return <Login onEntrar={iniciar} />;
  if (vista === 'noadmin') return (
    <div className="panel login">
      <h2 className="h2sm">Sin permisos</h2>
      <p className="lead" style={{ fontSize: 16 }}>Tu usuario inició sesión pero no está en la tabla <code>admins</code>. Pide a quien administra Supabase que ejecute el paso «Primer administrador» de <code>supabase/schema.sql</code> con tu correo.</p>
      <div className="btns"><button className="btn sec" type="button" onClick={salir}>Cerrar sesión</button></div>
    </div>
  );

  const vacio = <tr><td colSpan={6} className="empty">No hay registros{datos[tab].length ? ' con estos filtros' : ' todavía'}.</td></tr>;

  return (
    <>
      <div className="admin-head">
        <div><p className="eyebrow">Panel del equipo</p><h1 style={{ fontSize: 'clamp(30px,4vw,44px)' }}>Administración</h1></div>
        <div className="admin-actions">
          <button className="btn sec sm" type="button" onClick={exportar}>Exportar CSV</button>
          <button className="btn sec sm" type="button" onClick={recargar}>Actualizar</button>
          {modo === 'supabase' && <button className="btn sec sm" type="button" onClick={salir}>Cerrar sesión</button>}
        </div>
      </div>

      <div className="kpis">{kpis.map(([b, t]) => <div key={t}><b>{b}</b><span>{t}</span></div>)}</div>

      <div className="tabs" role="tablist">
        {(['solicitudes', 'candidatos', 'colocaciones'] as const).map(t => (
          <button key={t} role="tab" aria-selected={tab === t} onClick={() => { setTab(t); setEstado(''); }}>
            {t[0].toUpperCase() + t.slice(1)} ({datos[t].length})
          </button>
        ))}
      </div>

      <div className="toolbar">
        <div><label htmlFor="qq">Buscar</label><input id="qq" type="search" placeholder="Nombre, negocio, teléfono…" value={q} onChange={e => setQ(e.target.value)} /></div>
        <div><label htmlFor="qe">Estado</label>
          <select id="qe" value={estado} onChange={e => setEstado(e.target.value)}>
            <option value="">Todos</option>
            {Object.entries(ESTADOS[tab]).map(([k, t]) => <option key={k} value={k}>{t}</option>)}
          </select>
        </div>
        {tab !== 'colocaciones' && (
          <div><label htmlFor="qp">Puesto</label>
            <select id="qp" value={puesto} onChange={e => setPuesto(e.target.value)}>
              <option value="">Todos</option>
              {PUESTOS.map(p => <option key={p}>{p}</option>)}
            </select>
          </div>
        )}
      </div>

      <div className="scroll" style={{ marginTop: 18 }}>
        <table className="admin-table">
          {tab === 'solicitudes' && (
            <>
              <thead><tr><th>Fecha</th><th>Negocio</th><th>Necesita</th><th>Fichas elegidas</th><th>Estado</th><th /></tr></thead>
              <tbody>
                {(filas as Solicitud[]).map(r => (
                  <tr key={r.id}>
                    <td>{fecha(r.created_at)}<small>#{r.id}</small></td>
                    <td><b>{r.negocio}</b><small>{r.giro}</small><small>{r.contacto} · <a href={whatsapp(r.telefono)} target="_blank" rel="noopener noreferrer">{r.telefono}</a></small></td>
                    <td>{r.personas} × {r.puesto}<small>{r.temporada}{r.horario ? ` · ${r.horario}` : ''}{r.fecha_inicio ? ` · desde ${fecha(r.fecha_inicio + 'T12:00')}` : ''}</small>{r.notas && <small>{r.notas}</small>}</td>
                    <td>{r.candidatos_elegidos?.join(', ') || '—'}</td>
                    <td><SelectEstado mapa={ESTADOS_SOL} valor={r.estado} label={`Estado de la solicitud ${r.id}`} onChange={v => actualizar('solicitudes', r.id, { estado: v as Solicitud['estado'] })} /></td>
                    <td><button className="btn sec sm" type="button" onClick={() => setPropuesta(r.id)}>Proponer</button></td>
                  </tr>
                ))}
                {!filas.length && vacio}
              </tbody>
            </>
          )}
          {tab === 'candidatos' && (
            <>
              <thead><tr><th>Registro</th><th>Persona</th><th>Puestos y disponibilidad</th><th>Curso</th><th>Refs.</th><th>Estado</th></tr></thead>
              <tbody>
                {(filas as Candidato[]).map(r => (
                  <tr key={r.id}>
                    <td>{fecha(r.created_at)}<small>C-{r.id}</small></td>
                    <td><b>{r.nombre}</b><small>{r.edad ? `${r.edad} años · ` : ''}{r.localidad}</small><small><a href={whatsapp(r.telefono)} target="_blank" rel="noopener noreferrer">{r.telefono}</a></small></td>
                    <td>{r.puestos.join(', ')}<small>{r.disponibilidad.join(', ')}</small>{r.experiencia && <small>{r.experiencia}</small>}</td>
                    <td><input className="cb" type="checkbox" checked={r.curso_completado} aria-label={`Curso completado por ${r.nombre}`} onChange={e => actualizar('candidatos', r.id, { curso_completado: e.target.checked })} /></td>
                    <td>
                      <select value={r.referencias_verificadas} aria-label="Referencias verificadas" onChange={e => actualizar('candidatos', r.id, { referencias_verificadas: parseInt(e.target.value) })}>
                        {[0, 1, 2, 3, 4, 5].map(n => <option key={n}>{n}</option>)}
                      </select>
                    </td>
                    <td><SelectEstado mapa={ESTADOS_CAND} valor={r.estado} label={`Estado de ${r.nombre}`} onChange={v => actualizar('candidatos', r.id, { estado: v as Candidato['estado'] })} /></td>
                  </tr>
                ))}
                {!filas.length && vacio}
              </tbody>
            </>
          )}
          {tab === 'colocaciones' && (
            <>
              <thead><tr><th>Fecha</th><th>Candidato</th><th>Negocio</th><th>Estado</th><th /></tr></thead>
              <tbody>
                {(filas as Colocacion[]).map(r => {
                  const s = sol(r.solicitud_id);
                  return (
                    <tr key={r.id}>
                      <td>{fecha(r.created_at)}</td>
                      <td><b>{nombreCand(r.candidato_id)}</b><small>C-{r.candidato_id}</small></td>
                      <td>{s?.negocio ?? `#${r.solicitud_id}`}<small>{s ? `${s.puesto} · ${s.temporada}` : ''}</small></td>
                      <td><SelectEstado mapa={ESTADOS_COL} valor={r.estado} label="Estado de la colocación" onChange={v => actualizar('colocaciones', r.id, { estado: v as Colocacion['estado'] })} /></td>
                      <td><button className="btn sec sm" type="button" onClick={() => quitarColocacion(r.id)}>Quitar</button></td>
                    </tr>
                  );
                })}
                {!filas.length && vacio}
              </tbody>
            </>
          )}
        </table>
      </div>
      <Aviso msg={msg} />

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
    <form className="panel login" noValidate onSubmit={entrar}>
      <h1 style={{ fontSize: 32 }}>Administración</h1>
      <p className="note">Acceso solo para el equipo.</p>
      <Campo id="em" label="Correo"><input type="email" autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} /></Campo>
      <Campo id="pw" label="Contraseña"><input type="password" autoComplete="current-password" value={pw} onChange={e => setPw(e.target.value)} /></Campo>
      <div className="btns"><button className="btn pri" type="submit" disabled={enviando}>{enviando ? 'Entrando…' : 'Entrar'}</button></div>
      <Aviso msg={msg} />
    </form>
  );
}

function Proponer({ solicitud: s, datos, onCerrar, onProponer }: { solicitud: Solicitud; datos: Datos; onCerrar: () => void; onProponer: (candId: number) => Promise<void> }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [ocupado, setOcupado] = useState<number | null>(null);
  useEffect(() => { ref.current?.showModal(); }, []);

  const ya = new Set(datos.colocaciones.filter(k => k.solicitud_id === s.id).map(k => k.candidato_id));
  const aptos = datos.candidatos
    .filter(c => c.puestos.includes(s.puesto) && c.estado !== 'baja' && c.estado !== 'colocado')
    .map(c => ({ c, puntos: (c.disponibilidad.includes(s.temporada) ? 4 : 0) + (c.curso_completado ? 2 : 0) + c.referencias_verificadas + (c.estado === 'listo' ? 1 : 0) }))
    .sort((a, b) => b.puntos - a.puntos);

  return (
    <dialog ref={ref} aria-labelledby="dlg-t" onClose={onCerrar}>
      <div className="head">
        <h3 id="dlg-t">{s.negocio}: {s.personas} × {s.puesto} ({s.temporada})</h3>
        <button className="btn sec sm" type="button" onClick={() => ref.current?.close()}>Cerrar</button>
      </div>
      <div className="body">
        {!aptos.length && <p className="empty">No hay candidatos registrados para este puesto.</p>}
        {aptos.map(({ c }) => (
          <div className="match" key={c.id}>
            <div>
              <b>{c.nombre}</b> <small className="soft">C-{c.id}</small><br />
              <Badge estado={c.estado} mapa={ESTADOS_CAND} />
              {c.disponibilidad.includes(s.temporada) ? <span className="badge ok">Disponible</span> : <span className="badge coral">Otras fechas</span>}
              {c.curso_completado && <span className="badge ok">Curso</span>}
              <span className="badge">{c.referencias_verificadas} refs.</span>
            </div>
            <button
              className={'btn sm ' + (ya.has(c.id) ? 'pri' : 'sec')} type="button" disabled={ya.has(c.id) || ocupado === c.id}
              onClick={async () => { setOcupado(c.id); await onProponer(c.id); setOcupado(null); }}
            >
              {ya.has(c.id) ? 'Propuesto' : 'Proponer'}
            </button>
          </div>
        ))}
      </div>
    </dialog>
  );
}
