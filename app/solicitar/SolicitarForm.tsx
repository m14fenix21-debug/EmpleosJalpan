'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Aviso, Campo, enfocarError, type Mensaje } from '@/components/Campo';
import { GIROS, PUESTOS, SM, TEMPORADAS, type Ficha } from '@/lib/catalogos';
import { db } from '@/lib/db';
import { errorTexto, fmt, telValido } from '@/lib/util';

const inicial = {
  puesto: PUESTOS[0], temporada: TEMPORADAS[0], personas: '2', horario: '8:00 a 16:00', fecha_inicio: '',
  negocio: '', giro: GIROS[0], contacto: '', telefono: '', notas: '', acepta: false
};

export default function SolicitarForm() {
  const [f, setF] = useState(inicial);
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [fichas, setFichas] = useState<Ficha[] | null>(null);
  const [muestra, setMuestra] = useState(false);
  const [elegidos, setElegidos] = useState<string[]>([]);
  const [msg, setMsg] = useState<Mensaje>(null);
  const [enviando, setEnviando] = useState(false);
  const [enviada, setEnviada] = useState(false);
  const msgRef = useRef<HTMLDivElement>(null);

  const n = Math.min(10, Math.max(1, parseInt(f.personas) || 1));
  const set = <K extends keyof typeof inicial>(k: K, v: (typeof inicial)[K]) => setF(prev => ({ ...prev, [k]: v }));

  // Prellenar desde la URL (?puesto=…&temporada=…)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const p = q.get('puesto'), t = q.get('temporada');
    setF(prev => ({ ...prev, ...(p && PUESTOS.includes(p) ? { puesto: p } : {}), ...(t && TEMPORADAS.includes(t) ? { temporada: t } : {}) }));
  }, []);

  // Cargar fichas cuando cambia el puesto
  useEffect(() => {
    let vigente = true;
    setFichas(null);
    setElegidos([]);
    db.fichas(f.puesto).then(r => { if (vigente) { setFichas(r.lista); setMuestra(r.muestra); } });
    return () => { vigente = false; };
  }, [f.puesto]);

  // Al cambiar la temporada o reducir personas, ajustar la selección
  useEffect(() => { setElegidos([]); }, [f.temporada]);
  useEffect(() => { setElegidos(e => e.slice(0, n)); }, [n]);

  const ordenadas = useMemo(() => {
    const t = f.temporada;
    return [...(fichas || [])].sort((a, b) => Number(b.disponibilidad.includes(t)) - Number(a.disponibilidad.includes(t)) || b.referencias - a.referencias);
  }, [fichas, f.temporada]);

  const alternar = (id: string) => setElegidos(e => (e.includes(id) ? e.filter(x => x !== id) : e.length < n ? [...e, id] : e));

  const reiniciar = () => { setF(inicial); setErrores({}); setMsg(null); setEnviada(false); setElegidos([]); };

  async function enviar(e: FormEvent) {
    e.preventDefault();
    const err: Record<string, string> = {};
    const p = parseInt(f.personas);
    if (!(p >= 1 && p <= 10)) err.n = 'Indica entre 1 y 10 personas.';
    if (f.negocio.trim().length < 2) err.neg = 'Escribe el nombre del negocio.';
    if (f.contacto.trim().length < 2) err.con = 'Escribe el nombre de la persona de contacto.';
    if (!telValido(f.telefono)) err.tel = 'Escribe un WhatsApp de 10 dígitos.';
    if (!f.acepta) err.ok = 'Necesitamos tu autorización para contactarte.';
    setErrores(err);
    if (Object.keys(err).length) return enfocarError(err);

    setEnviando(true);
    try {
      await db.crearSolicitud({
        negocio: f.negocio.trim(), contacto: f.contacto.trim(), telefono: f.telefono.trim(), giro: f.giro,
        puesto: f.puesto, temporada: f.temporada, personas: n,
        horario: f.horario.trim() || null, fecha_inicio: f.fecha_inicio || null, notas: f.notas.trim() || null,
        candidatos_elegidos: elegidos
      });
      setEnviada(true);
      setMsg({ tipo: 'ok', texto: `¡Solicitud enviada! Te escribiremos por WhatsApp para coordinar entrevistas de ${n} ${f.puesto.toLowerCase()} para ${f.temporada}. Pagarías ${fmt(SM * 3 * n)} a ${fmt(SM * 5 * n)} solo cuando cumplan su primera semana.` });
      requestAnimationFrame(() => msgRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
    } catch (ex) {
      setMsg({ tipo: 'bad', texto: `No pudimos enviar la solicitud: ${errorTexto(ex)}. Intenta de nuevo.` });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="demo">
      <form className="panel" noValidate onSubmit={enviar} onReset={reiniciar}>
        <div className="steps" aria-hidden="true">
          <span className="on">1 · Necesidad</span>
          <span className={elegidos.length ? 'on' : ''}>2 · Candidatos</span>
          <span className={enviada ? 'on' : ''}>3 · Enviar</span>
        </div>
        <Campo id="puesto" label="Puesto">
          <select value={f.puesto} onChange={e => set('puesto', e.target.value)}>{PUESTOS.map(p => <option key={p}>{p}</option>)}</select>
        </Campo>
        <div className="inline">
          <Campo id="temp" label="Temporada">
            <select value={f.temporada} onChange={e => set('temporada', e.target.value)}>{TEMPORADAS.map(t => <option key={t}>{t}</option>)}</select>
          </Campo>
          <Campo id="n" label="Personas" error={errores.n}>
            <input type="number" min={1} max={10} inputMode="numeric" value={f.personas} onChange={e => set('personas', e.target.value)} />
          </Campo>
        </div>
        <div className="inline">
          <Campo id="hor" label="Horario"><input value={f.horario} onChange={e => set('horario', e.target.value)} /></Campo>
          <Campo id="ini" label="Fecha de inicio" hint="opcional"><input type="date" value={f.fecha_inicio} onChange={e => set('fecha_inicio', e.target.value)} /></Campo>
        </div>
        <div className="price" aria-live="polite">
          <span>Costo estimado por colocación (rango preliminar)</span>
          <b>{fmt(SM * 3 * n)} – {fmt(SM * 5 * n)}</b>
          <span>{n} {n === 1 ? 'persona' : 'personas'} × {fmt(SM * 3)} a {fmt(SM * 5)} por colocación. Sin anticipo.</span>
        </div>

        <h3 style={{ marginTop: 28 }}>Datos de tu negocio</h3>
        <Campo id="neg" label="Nombre del negocio" error={errores.neg}>
          <input placeholder="Ej. Restaurante del centro" autoComplete="organization" maxLength={120} value={f.negocio} onChange={e => set('negocio', e.target.value)} />
        </Campo>
        <Campo id="giro" label="Giro">
          <select value={f.giro} onChange={e => set('giro', e.target.value)}>{GIROS.map(g => <option key={g}>{g}</option>)}</select>
        </Campo>
        <div className="inline">
          <Campo id="con" label="Persona de contacto" error={errores.con}>
            <input autoComplete="name" maxLength={120} value={f.contacto} onChange={e => set('contacto', e.target.value)} />
          </Campo>
          <Campo id="tel" label="WhatsApp" error={errores.tel}>
            <input type="tel" inputMode="tel" autoComplete="tel" placeholder="441 123 4567" maxLength={20} value={f.telefono} onChange={e => set('telefono', e.target.value)} />
          </Campo>
        </div>
        <Campo id="notas" label="Notas" hint="opcional: requisitos, idioma, uniforme…">
          <textarea maxLength={1000} value={f.notas} onChange={e => set('notas', e.target.value)} />
        </Campo>
        <label className="check-row">
          <input id="ok" type="checkbox" checked={f.acepta} onChange={e => set('acepta', e.target.checked)} aria-invalid={errores.ok ? true : undefined} aria-describedby={errores.ok ? 'ok-err' : undefined} />
          <span>Acepto el <Link href="/privacidad" target="_blank">aviso de privacidad</Link> y que me contacten por WhatsApp.</span>
        </label>
        {errores.ok && <p className="err" id="ok-err">{errores.ok}</p>}
        <div className="btns">
          <button className="btn pri" type="submit" disabled={enviando}>{enviando ? 'Enviando…' : 'Enviar solicitud'}</button>
          <button className="btn sec" type="reset">Reiniciar</button>
        </div>
        <div ref={msgRef}><Aviso msg={msg} /></div>
        <p className="note">Rango de 3 a 5 días de salario mínimo 2026 ($315.04 diarios) por persona colocada, sin anticipo. Está condicionado a validar costos y disposición a pagar.</p>
      </form>

      <div>
        <h2 className="h2sm">Fichas disponibles</h2>
        <p className="note" style={{ marginBottom: 16 }}>
          {muestra
            ? 'Fichas de muestra: aún no hay candidatos reales con curso completado para este puesto. Tu solicitud se atenderá con nuevos registros.'
            : 'Fichas anónimas de personas registradas que ya completaron el curso. Nombre y teléfono se comparten después, con su autorización.'}
        </p>
        <div className="cards" aria-live="polite">
          {fichas === null && <div className="empty">Buscando fichas…</div>}
          {fichas?.length === 0 && <div className="empty">No hay fichas para este puesto todavía.</div>}
          {ordenadas.map(c => {
            const disp = c.disponibilidad.includes(f.temporada);
            const sel = elegidos.includes(c.ficha);
            return (
              <article className={'cand' + (sel ? ' sel' : '')} key={c.ficha}>
                <div className="av">{c.ficha}</div>
                <h3>Ficha {c.ficha}</h3>
                <dl>
                  <dt>Puesto</dt><dd>{c.puesto}</dd>
                  <dt>Disponible</dt><dd>{disp ? `Sí, en ${f.temporada}` : `Otras fechas: ${c.disponibilidad.join(', ')}`}</dd>
                  <dt>Experiencia</dt><dd>{c.experiencia}</dd>
                  <dt>Curso</dt><dd>Atención al cliente, completado</dd>
                  <dt>Referencias</dt><dd>{c.referencias} verificada{c.referencias === 1 ? '' : 's'}</dd>
                </dl>
                <button className={'btn ' + (sel ? 'pri' : 'sec')} type="button" aria-pressed={sel} disabled={!disp} onClick={() => alternar(c.ficha)}>
                  {sel ? 'Elegida' : 'Me interesa'}
                </button>
              </article>
            );
          })}
        </div>
        {elegidos.length > 0 && (
          <div className="msgbox">
            {elegidos.length >= n
              ? `${elegidos.length} de ${n} fichas elegidas. Completa los datos de tu negocio y envía la solicitud.`
              : `${elegidos.length} de ${n} fichas elegidas. Puedes elegir ${n - elegidos.length} más o enviar así; completaremos con nuevos candidatos.`}
          </div>
        )}
      </div>
    </div>
  );
}
