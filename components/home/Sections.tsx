'use client';

import clsx from 'clsx';
import {
  ArrowRight, BadgeCheck, Check, ChevronDown, ClipboardList, EyeOff, GraduationCap, HandCoins, MapPinned,
  MessageCircle, RefreshCw, Search, Store, UserCheck, Users, X
} from 'lucide-react';
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useScroll, useSpring } from 'motion/react';
import Link from 'next/link';
import { useRef, useState, type ReactNode } from 'react';
import { Bar, Counter, Reveal, Stagger, StaggerItem, ease } from '@/components/motion';

export function Encabezado({ eyebrow, titulo, lead, centro, oscuro }: { eyebrow: string; titulo: ReactNode; lead?: string; centro?: boolean; oscuro?: boolean }) {
  return (
    <Reveal className={clsx(centro && 'mx-auto text-center', 'max-w-3xl')}>
      <span className={clsx('eyebrow', oscuro && 'border-white/15 bg-white/5 text-coral-300')}>{eyebrow}</span>
      <h2 className={clsx('h-section mt-5', oscuro && 'text-white')}>{titulo}</h2>
      {lead && <p className={clsx('lead', centro && 'mx-auto', oscuro && 'text-slate-300')}>{lead}</p>}
    </Reveal>
  );
}

/* ───────────── Cinta de puestos ───────────── */
const CINTA = ['Meseros', 'Recamaristas', 'Ayudantes de cocina', 'Cajeros', 'Recepcionistas', 'Guías turísticos', 'Semana Santa', 'Verano', 'Puentes', 'Diciembre'];
export function Cinta() {
  return (
    <div className="mask-x relative overflow-hidden border-y border-border bg-card/50 py-5">
      <div className="animate-marquee flex w-max gap-10">
        {[...CINTA, ...CINTA].map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-lg font-semibold whitespace-nowrap text-muted">
            {t}<span className="size-1.5 rounded-full bg-coral-500" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ───────────── Problema ───────────── */
const DIFICULTAD: [string, number, boolean?][] = [
  ['Las personas no tienen experiencia', 4, true], ['Hay pocas personas interesadas', 3], ['No son confiables o no se quedan', 2], ['Tarda mucho en encontrar a alguien', 1]
];
const CONSECUENCIA: [string, number, boolean?][] = [
  ['El dueño o su familia cubrieron el trabajo', 4, true], ['Atendió a menos clientes', 3, true], ['Perdió ventas', 2, true], ['No pasó nada importante', 1]
];

function Barras({ titulo, filas, icono }: { titulo: string; filas: [string, number, boolean?][]; icono: ReactNode }) {
  return (
    <div className="card h-full p-7">
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-brand-600/10 text-brand-600 dark:text-brand-300">{icono}</span>
        <h3 className="text-lg font-bold">{titulo}</h3>
      </div>
      <div className="mt-7 space-y-5">
        {filas.map(([t, v, hot], i) => (
          <div key={t}>
            <div className="mb-2 flex items-baseline justify-between gap-4 text-sm">
              <span>{t}</span>
              <span className="font-display text-base font-bold whitespace-nowrap">{v} <span className="text-xs font-medium text-muted">de 10</span></span>
            </div>
            <Bar value={v} hot={hot} delay={i * 0.1} />
          </div>
        ))}
      </div>
    </div>
  );
}

function Anillo({ valor, total }: { valor: number; total: number }) {
  const r = 52, c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 120 120" className="size-36 -rotate-90">
      <circle cx="60" cy="60" r={r} fill="none" strokeWidth="12" className="stroke-white/10" />
      <motion.circle cx="60" cy="60" r={r} fill="none" strokeWidth="12" strokeLinecap="round" className="stroke-coral-500"
        strokeDasharray={c} initial={{ strokeDashoffset: c }} whileInView={{ strokeDashoffset: c * (1 - valor / total) }}
        viewport={{ once: true }} transition={{ duration: 1.4, ease }} />
    </svg>
  );
}

export function Problema() {
  return (
    <section id="problema" className="section">
      <div className="container-x">
        <Encabezado eyebrow="El problema" titulo={<>A los negocios no les falta gente: <span className="text-coral-500">les falta gente preparada</span></>}
          lead="Cuestionario aplicado a 10 negocios de Jalpan de Serra (17 al 23 de noviembre de 2026). Contratan rápido —7 de 10 en menos de una semana— pero los candidatos llegan sin experiencia o sin interés." />
        <div className="mt-14 grid gap-5 lg:grid-cols-[1fr_1fr_.8fr]">
          <Reveal><Barras titulo="Principal dificultad para encontrar personal" filas={DIFICULTAD} icono={<Search size={18} />} /></Reveal>
          <Reveal delay={0.1}><Barras titulo="Qué pasó la última vez que faltó personal" filas={CONSECUENCIA} icono={<Store size={18} />} /></Reveal>
          <Reveal delay={0.2} className="h-full">
            <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-2xl bg-navy p-8 text-center text-white">
              <div className="animate-aurora absolute -top-10 -right-10 size-48 rounded-full bg-coral-500/30 blur-3xl" />
              <div className="relative grid place-items-center">
                <Anillo valor={5} total={8} />
                <span className="absolute font-display text-4xl font-bold"><Counter to={5} />/8</span>
              </div>
              <p className="relative mt-5 text-sm text-slate-300">de los negocios que <b className="text-white">pagaron por conseguir personal</b> dicen que no les fue bien.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Cómo funciona ───────────── */
const PASOS = [
  [MessageCircle, 'Solicitas', 'En línea o por WhatsApp: puesto, fechas, horario y lo que necesitas.'],
  [ClipboardList, 'Recibes fichas', 'Candidatos de la región con curso previo y referencias verificadas.'],
  [UserCheck, 'Eliges y contratas', 'Entrevistas y contratas directamente a la persona que prefieras.'],
  [HandCoins, 'Pagas si funciona', 'Al cumplirse la primera semana. Si la persona falla, recibes un reemplazo.']
] as const;

export function ComoFunciona({ enlace = true }: { enlace?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });
  const progreso = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <section id="como" className="section relative overflow-hidden bg-navy text-white">
      <div className="bg-grid mask-fade pointer-events-none absolute inset-0" />
      <div className="animate-aurora pointer-events-none absolute top-0 left-1/2 size-[600px] -translate-x-1/2 rounded-full bg-brand-600/30 blur-[140px]" />
      <div className="container-x relative">
        <Encabezado oscuro centro eyebrow="Cómo funciona" titulo="Cuatro estaciones, de la solicitud al pago"
          lead="El negocio contrata directamente a la persona; nosotros reclutamos, capacitamos, preseleccionamos y damos seguimiento." />
        <div ref={ref} className="relative mt-20">
          <div className="absolute top-8 right-[12.5%] left-[12.5%] hidden h-1 rounded-full bg-white/10 md:block">
            <motion.div style={{ scaleX: progreso }} className="h-full origin-left rounded-full bg-gradient-to-r from-brand-400 via-brand-300 to-coral-500" />
          </div>
          <div className="absolute top-0 bottom-0 left-8 w-1 rounded-full bg-white/10 md:hidden">
            <motion.div style={{ scaleY: progreso }} className="h-full w-full origin-top rounded-full bg-gradient-to-b from-brand-400 to-coral-500" />
          </div>
          <Stagger className="relative grid gap-10 md:grid-cols-4 md:gap-6">
            {PASOS.map(([Icono, h, p], i) => (
              <StaggerItem key={h} className="flex gap-5 md:flex-col md:items-center md:text-center">
                <motion.div whileHover={{ scale: 1.08, rotate: -4 }}
                  className={clsx('relative z-10 grid size-16 shrink-0 place-items-center rounded-2xl border shadow-xl',
                    i === 3 ? 'border-coral-400/50 bg-coral-500 shadow-coral-500/30' : 'border-white/15 bg-brand-700 shadow-brand-900/50')}>
                  <Icono size={26} />
                  <span className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-white text-xs font-bold text-navy">{i + 1}</span>
                </motion.div>
                <div className="md:mt-6">
                  <h3 className="text-xl font-bold">{h}</h3>
                  <p className="mt-2 text-[15px] text-slate-300">{p}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        {enlace && (
          <Reveal className="mt-16 text-center">
            <Link href="/como-funciona" className="btn group border border-white/20 bg-white/10 text-white backdrop-blur hover:bg-white/20">
              Ver el proceso a detalle <ArrowRight size={17} className="transition group-hover:translate-x-1" />
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* ───────────── Dos caminos (con foco que sigue al ratón) ───────────── */
function TarjetaFoco({ children, color, className }: { children: ReactNode; color: string; className?: string }) {
  const x = useMotionValue(-300), y = useMotionValue(-300);
  const fondo = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, ${color}, transparent 70%)`;
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); x.set(e.clientX - r.left); y.set(e.clientY - r.top); }}
      onMouseLeave={() => { x.set(-300); y.set(-300); }}
      className={clsx('card group relative overflow-hidden p-8 sm:p-10', className)}>
      <motion.div className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100" style={{ background: fondo }} />
      <div className="relative flex h-full flex-col">{children}</div>
    </motion.div>
  );
}

export function Caminos() {
  return (
    <section id="caminos" className="section">
      <div className="container-x">
        <Encabezado centro eyebrow="Empieza aquí" titulo="¿Qué necesitas hoy?" />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <TarjetaFoco color="rgba(59,102,189,.16)" className="h-full">
              <span className="grid size-14 place-items-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-600/30"><Store size={26} /></span>
              <p className="mt-6 text-sm font-semibold tracking-wide text-brand-600 uppercase dark:text-brand-300">Para negocios</p>
              <h3 className="mt-2 text-3xl font-bold">Necesito personal para la temporada</h3>
              <p className="mt-3 text-muted">Restaurantes, hoteles, comercios y servicios turísticos. Calcula el costo, revisa fichas anónimas y envía tu solicitud en dos minutos.</p>
              <ul className="mt-6 mb-8 space-y-2 text-sm">
                {['Sin anticipo', 'Reemplazo si alguien falla', 'Contratas directo'].map(t => <li key={t} className="flex items-center gap-2"><Check size={16} className="text-mint-500" />{t}</li>)}
              </ul>
              <Link href="/solicitar" className="btn btn-primary group mt-auto self-start">Solicitar personal <ArrowRight size={17} className="transition group-hover:translate-x-1" /></Link>
            </TarjetaFoco>
          </Reveal>
          <Reveal delay={0.1}>
            <TarjetaFoco color="rgba(232,96,60,.16)" className="h-full">
              <span className="grid size-14 place-items-center rounded-2xl bg-coral-500 text-white shadow-lg shadow-coral-500/30"><GraduationCap size={26} /></span>
              <p className="mt-6 text-sm font-semibold tracking-wide text-coral-500 uppercase">Para personas de la región</p>
              <h3 className="mt-2 text-3xl font-bold">Busco trabajo de temporada</h3>
              <p className="mt-3 text-muted">Regístrate gratis, toma el curso de atención al cliente y te recomendamos con negocios de Jalpan en las fechas de más trabajo.</p>
              <ul className="mt-6 mb-8 space-y-2 text-sm">
                {['Registro y curso gratuitos', 'Tus datos protegidos', 'Trabajo cerca de casa'].map(t => <li key={t} className="flex items-center gap-2"><Check size={16} className="text-mint-500" />{t}</li>)}
              </ul>
              <Link href="/registro" className="btn btn-coral group mt-auto self-start">Registrarme <ArrowRight size={17} className="transition group-hover:translate-x-1" /></Link>
            </TarjetaFoco>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Ventajas (bento) ───────────── */
const VENTAJAS = [
  [GraduationCap, 'Curso antes de la temporada', 'Atención al cliente, higiene y servicio. Llegan preparados desde el primer día.', 'md:col-span-2', 'brand'],
  [HandCoins, 'Pagas si funciona', 'Sin anticipo. Pagas al cumplirse la primera semana.', '', 'coral'],
  [RefreshCw, 'Reemplazo garantizado', 'Si alguien no se presenta o renuncia, enviamos a otra persona.', '', 'brand'],
  [EyeOff, 'Fichas anónimas', 'Los negocios ven experiencia y referencias; los datos personales solo con autorización.', '', 'brand'],
  [MapPinned, 'Talento local', 'Personas de Jalpan, Landa, Arroyo Seco y alrededores: llegan a tiempo y conocen la región.', '', 'coral']
] as const;

export function Ventajas() {
  return (
    <section className="section bg-bg-soft">
      <div className="container-x">
        <Encabezado eyebrow="Por qué funciona" titulo="Resolvemos la parte que nadie resuelve: la preparación" />
        <Stagger className="mt-14 grid gap-5 md:grid-cols-3">
          {VENTAJAS.map(([Icono, h, p, span, tono]) => (
            <StaggerItem key={h} className={span}>
              <motion.div whileHover={{ y: -4 }} className="card group h-full p-7">
                <span className={clsx('grid size-12 place-items-center rounded-xl transition group-hover:scale-110 group-hover:rotate-[-6deg]',
                  tono === 'coral' ? 'bg-coral-500/12 text-coral-500' : 'bg-brand-600/10 text-brand-600 dark:text-brand-300')}>
                  <Icono size={22} />
                </span>
                <h3 className="mt-5 text-xl font-bold">{h}</h3>
                <p className="mt-2 text-muted">{p}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ───────────── Comparativa ───────────── */
const COMP: [string, string, boolean, boolean, boolean][] = [
  ['Grupos de Facebook o WhatsApp', 'Gratis', false, false, true],
  ['Servicio Nacional de Empleo', 'Gratis', false, false, true],
  ['Bolsas en línea (OCC, Computrabajo)', 'OCC desde $1,599 + IVA por vacante', false, false, false],
  ['Agencias de reclutamiento', 'Tarifa fija o % del salario', false, true, false]
];
const Si = () => <span className="mx-auto grid size-7 place-items-center rounded-full bg-mint-500/15 text-mint-500"><Check size={15} strokeWidth={3} /></span>;
const No = () => <span className="mx-auto grid size-7 place-items-center rounded-full bg-border/60 text-muted"><X size={15} /></span>;

export function Comparativa() {
  return (
    <section id="competencia" className="section">
      <div className="container-x">
        <Encabezado eyebrow="Alternativas" titulo="Lo que existe resuelve solo una parte" />
        <Reveal className="mt-12 overflow-x-auto">
          <table className="card w-full min-w-[720px] overflow-hidden text-left text-sm">
            <thead className="bg-bg-soft text-xs tracking-wide text-muted uppercase">
              <tr>
                <th className="px-5 py-4 font-semibold">Alternativa</th><th className="px-5 py-4 font-semibold">Costo para el negocio</th>
                <th className="px-5 py-4 text-center font-semibold">Capacitación</th><th className="px-5 py-4 text-center font-semibold">Garantía</th><th className="px-5 py-4 text-center font-semibold">Talento local</th>
              </tr>
            </thead>
            <tbody>
              {COMP.map(([a, c, cap, gar, loc], i) => (
                <motion.tr key={a} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="border-t border-border">
                  <td className="px-5 py-4 font-medium">{a}</td><td className="px-5 py-4 text-muted">{c}</td>
                  <td className="px-5 py-4">{cap ? <Si /> : <No />}</td><td className="px-5 py-4">{gar ? <Si /> : <No />}</td><td className="px-5 py-4">{loc ? <Si /> : <No />}</td>
                </motion.tr>
              ))}
              <motion.tr initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.35 }}
                className="border-t-2 border-brand-500 bg-brand-600/[.07] font-semibold">
                <td className="px-5 py-5"><span className="flex items-center gap-2"><BadgeCheck size={18} className="text-brand-600 dark:text-brand-300" />Empleos Jalpan</span></td>
                <td className="px-5 py-5">Cuota por colocación, solo si la persona se queda</td>
                <td className="px-5 py-5"><Si /></td><td className="px-5 py-5"><Si /></td><td className="px-5 py-5"><Si /></td>
              </motion.tr>
            </tbody>
          </table>
        </Reveal>
        <p className="mt-4 text-xs text-muted">Fuentes: OCC (s.f.), precios para empresas; Betterteam (s.f.); STPS (2018); Factorial (s.f.).</p>
      </div>
    </section>
  );
}

/* ───────────── Línea de tiempo del proyecto ───────────── */
const LINEA: [string, string, string, boolean?][] = [
  ['Oct. 2026', 'Gate 0 y cuadernillo U2', 'La falta de personal en temporada obtuvo el puntaje más alto en la priorización.'],
  ['Nov. 2026', 'Diagnóstico a 10 negocios', 'Cuestionario en Google Forms: el problema es la falta de experiencia e interés.'],
  ['Nov. 2026', 'Design Thinking', 'Mapa de empatía, POV, 15 ideas y matriz F13: esta alternativa obtuvo 3.90 de 5.'],
  ['Dic. 2026', 'Propuesta y plataforma', 'Modelo de negocio, precio condicionado y esta plataforma de prueba con registro real.'],
  ['Dic. 2026 – feb. 2027', 'Validación', 'Entrevistas a candidatos, prueba con negocios, costos y requisitos legales.', true],
  ['Mar. 2027', 'Piloto', 'Pocos negocios en Semana Santa de 2027, si la validación lo respalda.', true]
];

export function Proyecto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const alto = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <section id="proyecto" className="section bg-bg-soft">
      <div className="container-x grid gap-14 lg:grid-cols-[1.2fr_.8fr]">
        <div>
          <Encabezado eyebrow="El proyecto" titulo="Del diagnóstico al piloto" lead="Así llegamos a esta idea en Desarrollo de Nuevos Productos, y lo que falta antes de operar." />
          <div ref={ref} className="relative mt-12 pl-10">
            <div className="absolute top-1 bottom-1 left-[11px] w-0.5 bg-border">
              <motion.div style={{ scaleY: alto }} className="h-full w-full origin-top bg-gradient-to-b from-brand-500 to-coral-500" />
            </div>
            {LINEA.map(([w, h, p, pend], i) => (
              <motion.div key={h} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6, delay: i * 0.05, ease }} className="relative pb-9 last:pb-0">
                <span className={clsx('absolute top-1 -left-10 grid size-6 place-items-center rounded-full border-4 bg-bg', pend ? 'border-coral-500' : 'border-brand-600')}>
                  {!pend && <Check size={10} strokeWidth={4} className="text-brand-600" />}
                </span>
                <p className={clsx('text-sm font-semibold', pend ? 'text-coral-500' : 'text-brand-600 dark:text-brand-300')}>{w}{pend && ' · pendiente'}</p>
                <h3 className="mt-1 text-xl font-bold">{h}</h3>
                <p className="mt-1.5 max-w-xl text-muted">{p}</p>
              </motion.div>
            ))}
          </div>
        </div>
        <Reveal delay={0.15} className="lg:sticky lg:top-28 lg:self-start">
          <div className="card p-8">
            <h3 className="text-xl font-bold">Lo que todavía debemos validar</h3>
            <ul className="mt-6 space-y-4">
              {['Que haya candidatos disponibles en temporada y que acepten el curso.', 'Que los negocios acepten la tarifa y las condiciones de la garantía.',
                'El costo real de reclutar, capacitar, sustituir y dar seguimiento.', 'La autorización ante la STPS como agencia de colocación y el aviso de privacidad.'].map(t => (
                <li key={t} className="flex gap-3 text-[15px]"><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border-2 border-coral-500" />{t}</li>
              ))}
            </ul>
            <div className="mt-7 rounded-xl bg-bg-soft p-4 text-sm text-muted">
              <b className="text-fg">Decisión del equipo:</b> piloto pequeño en Semana Santa 2027, solo si las entrevistas y la prueba con usuarios lo respaldan.
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── Preguntas frecuentes ───────────── */
export function Acordeon({ items }: { items: readonly (readonly [string, string])[] }) {
  const [abierta, setAbierta] = useState<number | null>(0);
  return (
        <div className="divide-y divide-border border-y border-border">
          {items.map(([q, a], i) => {
            const on = abierta === i;
            return (
              <div key={q}>
                <button type="button" aria-expanded={on} onClick={() => setAbierta(on ? null : i)}
                  className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left font-display text-lg font-semibold">
                  {q}
                  <motion.span animate={{ rotate: on ? 180 : 0 }} className={clsx('grid size-8 shrink-0 place-items-center rounded-full transition', on ? 'bg-brand-600 text-white' : 'bg-bg-soft')}>
                    <ChevronDown size={17} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease }} className="overflow-hidden">
                      <p className="max-w-2xl pb-6 text-muted">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
  );
}

/** Sección de preguntas con encabezado a la izquierda y acordeón a la derecha. */
export function Preguntas({ items, titulo = 'Lo que más nos preguntan', lead, verTodas = true }: { items: readonly (readonly [string, string])[]; titulo?: string; lead?: string; verTodas?: boolean }) {
  return (
    <section id="preguntas" className="section">
      <div className="container-x grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <Encabezado eyebrow="Preguntas" titulo={titulo} lead={lead ?? '¿Tienes otra duda? Escríbenos por WhatsApp y te respondemos el mismo día.'} />
          {verTodas && (
            <Reveal delay={0.1} className="mt-8">
              <Link href="/preguntas" className="btn btn-ghost group">Ver todas las preguntas <ArrowRight size={16} className="transition group-hover:translate-x-1" /></Link>
            </Reveal>
          )}
        </div>
        <Reveal><Acordeon items={items} /></Reveal>
      </div>
    </section>
  );
}

/* ───────────── Equipo ───────────── */
const EQUIPO = ['Felix Salvador Gracia Cruz', 'Cynthia Otero Olvera', 'Alexander Landaverde Paramo', 'Cristian Jesus Gonzalez Tavera'];
const iniciales = (n: string) => n.split(' ').filter((_, i, a) => i === 0 || i === a.length - 2).map(p => p[0]).join('');

export function Equipo() {
  return (
    <section id="equipo" className="section bg-bg-soft">
      <div className="container-x">
        <Encabezado centro eyebrow="Equipo" titulo="Quiénes estamos detrás" lead="Licenciatura en Negocios y Mercadotecnia · UTSJR · Prof. Edgardo López Hernández." />
        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EQUIPO.map((n, i) => (
            <StaggerItem key={n}>
              <motion.div whileHover={{ y: -6 }} className="card flex h-full flex-col items-center p-7 text-center">
                <span className={clsx('grid size-20 place-items-center rounded-full font-display text-2xl font-bold text-white shadow-lg',
                  ['bg-gradient-to-br from-brand-500 to-brand-800', 'bg-gradient-to-br from-coral-400 to-coral-600', 'bg-gradient-to-br from-brand-400 to-navy', 'bg-gradient-to-br from-coral-500 to-brand-700'][i])}>
                  {iniciales(n)}
                </span>
                <h3 className="mt-5 font-bold">{n}</h3>
                <p className="mt-1 text-sm text-muted">Negocios y Mercadotecnia</p>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ───────────── Llamado final ───────────── */
type Boton = { href: string; texto: string };
export function LlamadoFinal({
  titulo = 'La próxima temporada, con el equipo completo',
  texto = 'Envía tu solicitud hoy y recibe fichas de candidatos capacitados antes de Semana Santa 2027.',
  principal = { href: '/solicitar', texto: 'Solicitar personal' },
  secundario = { href: '/registro', texto: 'Busco trabajo' }
}: { titulo?: string; texto?: string; principal?: Boton; secundario?: Boton }) {
  return (
    <section className="section">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-700 to-navy px-8 py-16 text-center text-white sm:px-16 sm:py-20">
            <div className="bg-grid mask-fade pointer-events-none absolute inset-0" />
            <div className="animate-aurora pointer-events-none absolute -right-20 -bottom-20 size-80 rounded-full bg-coral-500/40 blur-3xl" />
            <div className="relative mx-auto max-w-2xl">
              <Users size={40} className="mx-auto text-coral-300" />
              <h2 className="mt-5 text-3xl font-bold sm:text-5xl">{titulo}</h2>
              <p className="mt-4 text-lg text-brand-100">{texto}</p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <Link href={principal.href} className="btn btn-light group">{principal.texto} <ArrowRight size={17} className="transition group-hover:translate-x-1" /></Link>
                <Link href={secundario.href} className="btn border border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white/20">{secundario.texto}</Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
