'use client';

import clsx from 'clsx';
import { ArrowRight, BadgeCheck, CalendarDays, Check, Clock, GraduationCap, Loader2, RotateCcw, Send, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { Acepto, Aviso, Campo, enfocarError, type Mensaje } from '@/components/Campo';
import { NumeroAnimado, ease } from '@/components/motion';
import { GIROS, PUESTOS, SM, TEMPORADAS, type Ficha } from '@/lib/catalogos';
import { db } from '@/lib/db';
import { errorTexto, fmt, telValido } from '@/lib/util';

const inicial = {
  puesto: PUESTOS[0], temporada: TEMPORADAS[0], personas: 2, horario: '8:00 a 16:00', fecha_inicio: '',
  negocio: '', giro: GIROS[0], contacto: '', telefono: '', notas: '', acepta: false
};

function Paso({ n, titulo, sub, hecho, children }: { n: number; titulo: string; sub: string; hecho?: boolean; children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: n * 0.08, ease }} className="card p-6 sm:p-8">
      <div className="mb-6 flex items-start gap-4">
        <span className={clsx('grid size-10 shrink-0 place-items-center rounded-xl font-display font-bold transition-colors duration-500', hecho ? 'bg-mint-500 text-white' : 'bg-brand-600 text-white')}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={hecho ? 'ok' : 'n'} initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }}>{hecho ? <Check size={18} strokeWidth={3} /> : n}</motion.span>
          </AnimatePresence>
        </span>
        <div><h2 className="text-xl font-bold">{titulo}</h2><p className="text-sm text-muted">{sub}</p></div>
      </div>
      {children}
    </motion.div>
  );
}

function Personas({ valor, onChange }: { valor: number; onChange: (n: number) => void }) {
  return (
    <div>
      <span className="field-label" id="n-lbl">Personas</span>
      <div className="flex h-12 items-center justify-between rounded-xl border border-border bg-bg px-1.5" role="group" aria-labelledby="n-lbl">
        <button type="button" aria-label="Una persona menos" disabled={valor <= 1} onClick={() => onChange(valor - 1)} className="grid size-9 cursor-pointer place-items-center rounded-lg text-xl hover:bg-bg-soft disabled:opacity-30">−</button>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={valor} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} className="font-display text-lg font-bold" aria-live="polite">{valor}</motion.span>
        </AnimatePresence>
        <button type="button" aria-label="Una persona más" disabled={valor >= 10} onClick={() => onChange(valor + 1)} className="grid size-9 cursor-pointer place-items-center rounded-lg text-xl hover:bg-bg-soft disabled:opacity-30">+</button>
      </div>
    </div>
  );
}

function TarjetaFicha({ c, temporada, elegida, onClick }: { c: Ficha; temporada: string; elegida: boolean; onClick: () => void }) {
  const disp = c.disponibilidad.includes(temporada);
  return (
    <motion.article layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: disp ? 1 : 0.55, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 380, damping: 32 }} whileHover={disp ? { y: -4 } : undefined}
      className={clsx('relative flex flex-col rounded-2xl border bg-bg p-5 transition-[border-color,box-shadow]', elegida ? 'border-coral-500 shadow-lg shadow-coral-500/15 ring-4 ring-coral-500/10' : 'border-border')}>
      <AnimatePresence>
        {elegida && (
          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: 'spring', stiffness: 500, damping: 20 }}
            className="absolute -top-2.5 -right-2.5 grid size-7 place-items-center rounded-full bg-coral-500 text-white shadow-lg"><Check size={15} strokeWidth={3} /></motion.span>
        )}
      </AnimatePresence>
      <div className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-800 font-display text-sm font-bold text-white">{c.ficha}</span>
        <div className="min-w-0">
          <h3 className="flex items-center gap-1 font-bold">Ficha {c.ficha}<BadgeCheck size={15} className="text-brand-500" /></h3>
          <p className="text-xs text-muted">{c.puesto}</p>
        </div>
      </div>
      <p className="mt-4 text-sm">{c.experiencia}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <span className={clsx('badge', disp ? 'bg-mint-500/12 text-mint-500' : 'bg-border/60 text-muted')}><CalendarDays size={12} />{disp ? 'Disponible' : 'Otras fechas'}</span>
        <span className="badge bg-brand-500/10 text-brand-600 dark:text-brand-300"><GraduationCap size={12} />Curso</span>
        <span className="badge bg-brand-500/10 text-brand-600 dark:text-brand-300"><ShieldCheck size={12} />{c.referencias} ref.</span>
      </div>
      {!disp && <p className="mt-2 text-xs text-muted">{c.disponibilidad.join(' · ')}</p>}
      <button type="button" aria-pressed={elegida} disabled={!disp} onClick={onClick}
        className={clsx('btn btn-sm mt-5 w-full', elegida ? 'btn-coral' : 'btn-ghost')}>
        {elegida ? 'Elegida' : 'Me interesa'}
      </button>
    </motion.article>
  );
}

function Exito({ n, puesto, temporada, onOtra }: { n: number; puesto: string; temporada: string; onOtra: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease }} className="card relative mx-auto max-w-2xl overflow-hidden p-10 text-center sm:p-14">
      <div className="animate-aurora pointer-events-none absolute -top-24 left-1/2 size-80 -translate-x-1/2 rounded-full bg-mint-500/20 blur-3xl" />
      <svg viewBox="0 0 52 52" className="relative mx-auto size-24">
        <motion.circle cx="26" cy="26" r="24" fill="none" strokeWidth="3" className="stroke-mint-500" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, ease }} />
        <motion.path d="M15 27l7 7 15-16" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="stroke-mint-500" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.5, ease }} />
      </svg>
      <h2 className="relative mt-6 text-3xl font-bold">¡Solicitud enviada!</h2>
      <p className="relative mt-3 text-muted">
        Te escribiremos por WhatsApp para coordinar entrevistas de <b className="text-fg">{n} {puesto.toLowerCase()}</b> para <b className="text-fg">{temporada}</b>.
        Pagarías {fmt(SM * 3 * n)} a {fmt(SM * 5 * n)} solo cuando cumplan su primera semana.
      </p>
      <div className="relative mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={onOtra} className="btn btn-ghost"><RotateCcw size={16} />Nueva solicitud</button>
        <Link href="/" className="btn btn-primary">Volver al inicio <ArrowRight size={16} /></Link>
      </div>
    </motion.div>
  );
}

export default function SolicitarForm() {
  const [f, setF] = useState(inicial);
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [fichas, setFichas] = useState<Ficha[] | null>(null);
  const [muestra, setMuestra] = useState(false);
  const [elegidos, setElegidos] = useState<string[]>([]);
  const [msg, setMsg] = useState<Mensaje>(null);
  const [enviando, setEnviando] = useState(false);
  const [enviada, setEnviada] = useState(false);

  const n = f.personas;
  const set = <K extends keyof typeof inicial>(k: K, v: (typeof inicial)[K]) => setF(prev => ({ ...prev, [k]: v }));

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const p = q.get('puesto'), t = q.get('temporada');
    setF(prev => ({ ...prev, ...(p && PUESTOS.includes(p) ? { puesto: p } : {}), ...(t && TEMPORADAS.includes(t) ? { temporada: t } : {}) }));
  }, []);

  useEffect(() => {
    let vigente = true;
    setFichas(null);
    setElegidos([]);
    db.fichas(f.puesto).then(r => { if (vigente) { setFichas(r.lista); setMuestra(r.muestra); } });
    return () => { vigente = false; };
  }, [f.puesto]);

  useEffect(() => { setElegidos([]); }, [f.temporada]);
  useEffect(() => { setElegidos(e => e.slice(0, n)); }, [n]);

  const ordenadas = useMemo(() => {
    const t = f.temporada;
    return [...(fichas || [])].sort((a, b) => Number(b.disponibilidad.includes(t)) - Number(a.disponibilidad.includes(t)) || b.referencias - a.referencias);
  }, [fichas, f.temporada]);

  const alternar = (id: string) => setElegidos(e => (e.includes(id) ? e.filter(x => x !== id) : e.length < n ? [...e, id] : e));
  const reiniciar = () => { setF(inicial); setErrores({}); setMsg(null); setEnviada(false); setElegidos([]); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  const datosListos = f.negocio.trim().length >= 2 && f.contacto.trim().length >= 2 && telValido(f.telefono) && f.acepta;

  async function enviar(e: FormEvent) {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (f.negocio.trim().length < 2) err.neg = 'Escribe el nombre del negocio.';
    if (f.contacto.trim().length < 2) err.con = 'Escribe el nombre de la persona de contacto.';
    if (!telValido(f.telefono)) err.tel = 'Escribe un WhatsApp de 10 dígitos.';
    if (!f.acepta) err.ok = 'Necesitamos tu autorización para contactarte.';
    setErrores(err);
    if (Object.keys(err).length) return enfocarError(err);

    setEnviando(true);
    setMsg(null);
    try {
      await db.crearSolicitud({
        negocio: f.negocio.trim(), contacto: f.contacto.trim(), telefono: f.telefono.trim(), giro: f.giro,
        puesto: f.puesto, temporada: f.temporada, personas: n,
        horario: f.horario.trim() || null, fecha_inicio: f.fecha_inicio || null, notas: f.notas.trim() || null,
        candidatos_elegidos: elegidos
      });
      setEnviada(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (ex) {
      setMsg({ tipo: 'bad', texto: `No pudimos enviar la solicitud: ${errorTexto(ex)}. Intenta de nuevo.` });
    } finally {
      setEnviando(false);
    }
  }

  if (enviada) return <Exito n={n} puesto={f.puesto} temporada={f.temporada} onOtra={reiniciar} />;

  return (
    <form id="solicitud" noValidate onSubmit={enviar} className="grid items-start gap-6 lg:grid-cols-[1fr_360px]">
      <div className="space-y-6">
        <Paso n={1} titulo="¿Qué necesitas?" sub="Puesto, temporada y número de personas" hecho>
          <div className="grid gap-5 sm:grid-cols-2">
            <Campo id="puesto" label="Puesto">
              <select value={f.puesto} onChange={e => set('puesto', e.target.value)}>{PUESTOS.map(p => <option key={p}>{p}</option>)}</select>
            </Campo>
            <Campo id="temp" label="Temporada">
              <select value={f.temporada} onChange={e => set('temporada', e.target.value)}>{TEMPORADAS.map(t => <option key={t}>{t}</option>)}</select>
            </Campo>
            <Personas valor={n} onChange={v => set('personas', v)} />
            <Campo id="hor" label="Horario"><input value={f.horario} onChange={e => set('horario', e.target.value)} /></Campo>
            <Campo id="ini" label="Fecha de inicio" hint="opcional" className="sm:col-span-2"><input type="date" value={f.fecha_inicio} onChange={e => set('fecha_inicio', e.target.value)} /></Campo>
          </div>
        </Paso>

        <Paso n={2} titulo="Elige fichas" sub={`Hasta ${n} · opcional, también podemos proponerte candidatos`} hecho={elegidos.length > 0}>
          <AnimatePresence mode="wait">
            <motion.p key={String(muestra)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-5 flex items-start gap-2 rounded-xl bg-bg-soft p-3 text-sm text-muted">
              <Sparkles size={16} className="mt-0.5 shrink-0 text-coral-500" />
              {muestra
                ? 'Fichas de muestra: aún no hay candidatos reales con curso completado para este puesto. Tu solicitud se atenderá con nuevos registros.'
                : 'Fichas anónimas de personas que ya completaron el curso. Nombre y teléfono se comparten después, con su autorización.'}
            </motion.p>
          </AnimatePresence>
          <div className="grid gap-4 sm:grid-cols-2" aria-live="polite">
            {fichas === null && [0, 1].map(i => <div key={i} className="h-56 animate-pulse rounded-2xl bg-bg-soft" />)}
            {fichas?.length === 0 && <p className="col-span-full rounded-2xl border border-dashed border-border p-8 text-center text-muted">No hay fichas para este puesto todavía.</p>}
            <AnimatePresence mode="popLayout">
              {ordenadas.map(c => <TarjetaFicha key={c.ficha} c={c} temporada={f.temporada} elegida={elegidos.includes(c.ficha)} onClick={() => alternar(c.ficha)} />)}
            </AnimatePresence>
          </div>
        </Paso>

        <Paso n={3} titulo="Datos de tu negocio" sub="Para contactarte por WhatsApp" hecho={datosListos}>
          <div className="grid gap-5 sm:grid-cols-2">
            <Campo id="neg" label="Nombre del negocio" error={errores.neg}>
              <input placeholder="Ej. Restaurante del centro" autoComplete="organization" maxLength={120} value={f.negocio} onChange={e => set('negocio', e.target.value)} />
            </Campo>
            <Campo id="giro" label="Giro">
              <select value={f.giro} onChange={e => set('giro', e.target.value)}>{GIROS.map(g => <option key={g}>{g}</option>)}</select>
            </Campo>
            <Campo id="con" label="Persona de contacto" error={errores.con}>
              <input autoComplete="name" maxLength={120} value={f.contacto} onChange={e => set('contacto', e.target.value)} />
            </Campo>
            <Campo id="tel" label="WhatsApp" error={errores.tel}>
              <input type="tel" inputMode="tel" autoComplete="tel" placeholder="441 123 4567" maxLength={20} value={f.telefono} onChange={e => set('telefono', e.target.value)} />
            </Campo>
            <Campo id="notas" label="Notas" hint="requisitos, idioma, uniforme…" className="sm:col-span-2">
              <textarea maxLength={1000} value={f.notas} onChange={e => set('notas', e.target.value)} />
            </Campo>
          </div>
          <Acepto checked={f.acepta} onChange={v => set('acepta', v)} error={errores.ok}>
            Acepto el <Link href="/privacidad" target="_blank" className="font-medium text-brand-600 underline dark:text-brand-300">aviso de privacidad</Link> y que me contacten por WhatsApp.
          </Acepto>
        </Paso>
      </div>

      {/* Resumen fijo */}
      <motion.aside initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2, ease }} className="lg:sticky lg:top-24">
        <div className="relative overflow-hidden rounded-2xl bg-navy p-6 text-white shadow-2xl shadow-brand-900/30">
          <div className="animate-aurora pointer-events-none absolute -top-16 -right-16 size-56 rounded-full bg-brand-500/40 blur-3xl" />
          <div className="relative">
            <p className="text-xs font-semibold tracking-wider text-brand-200 uppercase">Tu solicitud</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li className="flex items-center gap-2.5"><Users size={16} className="text-coral-400" />{n} × {f.puesto}</li>
              <li className="flex items-center gap-2.5"><CalendarDays size={16} className="text-coral-400" />{f.temporada}</li>
              <li className="flex items-center gap-2.5"><Clock size={16} className="text-coral-400" />{f.horario || 'Horario por definir'}</li>
            </ul>
            <div className="mt-5 border-t border-white/10 pt-5">
              <p className="text-xs text-slate-400">Costo estimado (rango preliminar)</p>
              <p className="mt-1 font-display text-3xl font-bold whitespace-nowrap">
                <NumeroAnimado value={SM * 3 * n} format={fmt} /> <span className="text-slate-500">–</span> <NumeroAnimado value={SM * 5 * n} format={fmt} />
              </p>
              <p className="mt-1 text-xs text-slate-400">{fmt(SM * 3)} a {fmt(SM * 5)} por persona · sin anticipo</p>
            </div>
            <div className="mt-5 border-t border-white/10 pt-5">
              <p className="text-xs text-slate-400">Fichas elegidas · {elegidos.length} de {n}</p>
              <div className="mt-2 flex min-h-8 flex-wrap gap-1.5">
                <AnimatePresence>
                  {elegidos.map(id => (
                    <motion.span key={id} layout initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="badge bg-coral-500 text-white">{id}</motion.span>
                  ))}
                </AnimatePresence>
                {!elegidos.length && <span className="text-xs text-slate-500">Ninguna aún</span>}
              </div>
            </div>
            <button type="submit" disabled={enviando} className="btn btn-coral mt-6 w-full">
              {enviando ? <><Loader2 size={17} className="animate-spin" />Enviando…</> : <><Send size={16} />Enviar solicitud</>}
            </button>
            <Aviso msg={msg} />
          </div>
        </div>
        <p className="mt-4 px-1 text-xs text-muted">Rango de 3 a 5 días de salario mínimo 2026 ($315.04 diarios) por persona colocada. Condicionado a validar costos y disposición a pagar.</p>
      </motion.aside>
    </form>
  );
}
