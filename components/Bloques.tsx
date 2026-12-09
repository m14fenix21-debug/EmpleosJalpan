'use client';

import clsx from 'clsx';
import {
  ArrowRight, BedDouble, Calculator, ChefHat, ClipboardCheck, Coffee, ConciergeBell, CreditCard, Handshake, HeartHandshake,
  Mail, MapPin, MessageCircle, Mountain, RefreshCw, Send, ShieldCheck, Smile, Sparkles, Store, Target, Users, UtensilsCrossed
} from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { useState, type FormEvent, type ReactNode } from 'react';
import { PUESTOS, SM, TEMPORADAS } from '@/lib/catalogos';
import { SITIO, waLink } from '@/lib/sitio';
import { fmt } from '@/lib/util';
import { Campo, enfocarError } from './Campo';
import { Encabezado } from './home/Sections';
import { NumeroAnimado, Reveal, Stagger, StaggerItem, ease } from './motion';

/* ───────────── Tarjetas de beneficios genéricas ───────────── */
type Item = { icono: typeof Users; titulo: string; texto: string };
export function Beneficios({ eyebrow, titulo, lead, items, tono = 'brand', fondo }: { eyebrow: string; titulo: ReactNode; lead?: string; items: Item[]; tono?: 'brand' | 'coral'; fondo?: boolean }) {
  return (
    <section className={clsx('section', fondo && 'bg-bg-soft')}>
      <div className="container-x">
        <Encabezado eyebrow={eyebrow} titulo={titulo} lead={lead} />
        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icono: I, titulo: t, texto }) => (
            <StaggerItem key={t}>
              <motion.div whileHover={{ y: -4 }} className="card group h-full p-7">
                <span className={clsx('grid size-12 place-items-center rounded-xl transition group-hover:scale-110 group-hover:-rotate-6',
                  tono === 'coral' ? 'bg-coral-500/12 text-coral-500' : 'bg-brand-600/10 text-brand-600 dark:text-brand-300')}><I size={22} /></span>
                <h3 className="mt-5 text-xl font-bold">{t}</h3>
                <p className="mt-2 text-muted">{texto}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export const BENEFICIOS_NEGOCIO: Item[] = [
  { icono: Sparkles, titulo: 'Llegan capacitados', texto: 'Curso de atención al cliente, higiene y servicio antes de la temporada. Menos tiempo enseñando, más tiempo atendiendo.' },
  { icono: ShieldCheck, titulo: 'Referencias verificadas', texto: 'Llamamos a empleos anteriores y personas de referencia antes de proponer a alguien.' },
  { icono: CreditCard, titulo: 'Sin anticipo', texto: 'Pagas solo cuando la persona cumple su primera semana de trabajo.' },
  { icono: RefreshCw, titulo: 'Reemplazo garantizado', texto: 'Si alguien no se presenta o renuncia, te enviamos a otra persona sin costo extra.' },
  { icono: Handshake, titulo: 'Contratas directo', texto: 'La persona trabaja para ti, con tus condiciones. Nosotros no somos intermediarios de nómina.' },
  { icono: MapPin, titulo: 'Gente de la región', texto: 'Personas de Jalpan y municipios vecinos: llegan a tiempo y conocen a los visitantes.' }
];

export const BENEFICIOS_CANDIDATO: Item[] = [
  { icono: HeartHandshake, titulo: 'Gratis para ti', texto: 'Registro, curso y vinculación sin costo. Quien paga es el negocio, y solo si te quedas.' },
  { icono: Sparkles, titulo: 'Te preparamos', texto: 'Un curso corto de atención al cliente que te sirve en cualquier trabajo de servicio.' },
  { icono: Mountain, titulo: 'Cerca de casa', texto: 'Trabajo en Jalpan y alrededores, sin tener que irte de la Sierra Gorda.' },
  { icono: ShieldCheck, titulo: 'Tus datos protegidos', texto: 'Los negocios ven una ficha anónima. Tu nombre y teléfono, solo si tú aceptas.' },
  { icono: Handshake, titulo: 'Contrato directo', texto: 'El negocio te contrata y te paga, con las obligaciones laborales de ley.' },
  { icono: Target, titulo: 'Cada temporada', texto: 'Semana Santa, verano, puentes y diciembre: te avisamos cuando haya trabajo para ti.' }
];

/* ───────────── Calculadora de costo ───────────── */
export function Calculadora() {
  const [n, setN] = useState(2);
  const [puesto, setPuesto] = useState(PUESTOS[0]);
  const [temp, setTemp] = useState(TEMPORADAS[0]);
  const q = new URLSearchParams({ puesto, temporada: temp }).toString();
  return (
    <section id="precio" className="section">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div>
          <Encabezado eyebrow="Precio y garantía" titulo={<>Pagas solo <span className="text-coral-500">si funciona</span></>}
            lead="Una cuota por persona colocada, de 3 a 5 días de salario mínimo. Se paga al cumplirse la primera semana. Si la persona falla, te enviamos un reemplazo sin costo." />
          <Reveal delay={0.1}>
            <ul className="mt-8 space-y-3">
              {['Sin anticipo ni mensualidades', 'Sin costo si la persona no se queda la primera semana', 'Reemplazo sin costo durante la temporada'].map(t => (
                <li key={t} className="flex items-center gap-3"><span className="grid size-6 place-items-center rounded-full bg-mint-500/15 text-mint-500"><ShieldCheck size={14} /></span>{t}</li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <div className="relative overflow-hidden rounded-3xl bg-navy p-8 text-white shadow-2xl shadow-brand-900/30">
            <div className="animate-aurora pointer-events-none absolute -top-20 -right-20 size-64 rounded-full bg-brand-500/40 blur-3xl" />
            <div className="relative">
              <p className="flex items-center gap-2 text-sm font-semibold text-brand-200"><Calculator size={16} />Calcula tu costo estimado</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label><span className="mb-1.5 block text-sm text-slate-300">Puesto</span>
                  <select value={puesto} onChange={e => setPuesto(e.target.value)} className="h-11 w-full rounded-xl border border-white/15 bg-white/5 px-3 text-white [&>option]:text-navy">{PUESTOS.map(p => <option key={p}>{p}</option>)}</select>
                </label>
                <label><span className="mb-1.5 block text-sm text-slate-300">Temporada</span>
                  <select value={temp} onChange={e => setTemp(e.target.value)} className="h-11 w-full rounded-xl border border-white/15 bg-white/5 px-3 text-white [&>option]:text-navy">{TEMPORADAS.map(t => <option key={t}>{t}</option>)}</select>
                </label>
              </div>
              <label className="mt-6 block">
                <span className="flex justify-between text-sm text-slate-300"><span>Personas</span><b className="font-display text-lg text-white">{n}</b></span>
                <input type="range" min={1} max={10} value={n} onChange={e => setN(+e.target.value)} className="mt-2 w-full cursor-pointer accent-coral-500" aria-label="Número de personas" />
              </label>
              <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm text-slate-400">Total estimado</p>
                <p className="mt-1 font-display text-4xl font-bold whitespace-nowrap"><NumeroAnimado value={SM * 3 * n} format={fmt} /> <span className="text-slate-500">–</span> <NumeroAnimado value={SM * 5 * n} format={fmt} /></p>
                <p className="mt-1 text-xs text-slate-400">{fmt(SM * 3)} a {fmt(SM * 5)} por persona · rango preliminar 2026</p>
              </div>
              <Link href={`/solicitar?${q}`} className="btn btn-coral group mt-6 w-full">Solicitar con estos datos <ArrowRight size={17} className="transition group-hover:translate-x-1" /></Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── Giros que atendemos ───────────── */
const GIROS_ICONOS = [
  [UtensilsCrossed, 'Restaurantes', 'Meseros, ayudantes de cocina y cajeros'],
  [BedDouble, 'Hoteles y hospedaje', 'Recamaristas y recepcionistas'],
  [Coffee, 'Cafeterías', 'Atención en barra, caja y mesas'],
  [Store, 'Comercios', 'Cajeros y atención al cliente'],
  [Mountain, 'Turismo', 'Guías para misiones, ríos y la Sierra Gorda']
] as const;
export function Giros() {
  return (
    <section className="section bg-bg-soft">
      <div className="container-x">
        <Encabezado centro eyebrow="A quién atendemos" titulo="Negocios que viven del turismo" />
        <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {GIROS_ICONOS.map(([I, t, d]) => (
            <StaggerItem key={t}>
              <motion.div whileHover={{ y: -6, rotate: -1 }} className="card h-full p-6 text-center">
                <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-800 text-white shadow-lg shadow-brand-600/20"><I size={24} /></span>
                <h3 className="mt-4 font-bold">{t}</h3>
                <p className="mt-1 text-sm text-muted">{d}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ───────────── Puestos (para candidatos) ───────────── */
const PUESTOS_INFO = [
  [UtensilsCrossed, 'Mesero(a)', 'Atiendes mesas, tomas órdenes y cuidas que los clientes se vayan contentos.'],
  [BedDouble, 'Recamarista', 'Preparas y mantienes las habitaciones limpias y listas para los huéspedes.'],
  [CreditCard, 'Cajero(a)', 'Cobras, das cambio y atiendes a los clientes en tiendas y restaurantes.'],
  [ChefHat, 'Ayudante de cocina', 'Apoyas en la preparación de alimentos, limpieza y orden de la cocina.'],
  [ConciergeBell, 'Recepcionista', 'Recibes a los huéspedes, haces registros y resuelves sus dudas.'],
  [Mountain, 'Guía turístico(a)', 'Acompañas a visitantes a las misiones, ríos y paisajes de la Sierra Gorda.']
] as const;
export function Puestos() {
  return (
    <section className="section">
      <div className="container-x">
        <Encabezado eyebrow="Puestos" titulo="¿En qué te gustaría trabajar?" lead="Estos son los puestos que más piden los negocios de la región en temporada alta." />
        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PUESTOS_INFO.map(([I, t, d]) => (
            <StaggerItem key={t}>
              <Link href={`/registro?${new URLSearchParams({ puesto: t })}`} className="card group flex h-full gap-4 p-6 transition hover:-translate-y-1 hover:border-coral-400">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-coral-500/12 text-coral-500 transition group-hover:bg-coral-500 group-hover:text-white"><I size={22} /></span>
                <div>
                  <h3 className="flex items-center gap-1 font-bold">{t}<ArrowRight size={15} className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" /></h3>
                  <p className="mt-1 text-sm text-muted">{d}</p>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ───────────── El curso ───────────── */
const MODULOS = [
  [Smile, 'Atención al cliente', 'Cómo recibir, escuchar y resolver; trato con turistas nacionales y extranjeros.'],
  [ClipboardCheck, 'Higiene y seguridad', 'Manejo de alimentos, limpieza y prevención de accidentes.'],
  [ConciergeBell, 'Servicio en temporada', 'Trabajar con prisa sin perder la calidad: orden, ritmo y trabajo en equipo.'],
  [Handshake, 'Responsabilidad laboral', 'Puntualidad, compromiso y tus derechos como trabajador.']
] as const;
export function Curso() {
  return (
    <section className="section relative overflow-hidden bg-navy text-white">
      <div className="bg-grid mask-fade pointer-events-none absolute inset-0" />
      <div className="animate-aurora pointer-events-none absolute -bottom-40 -left-20 size-[500px] rounded-full bg-coral-500/25 blur-[140px]" />
      <div className="container-x relative grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
        <Encabezado oscuro eyebrow="El curso" titulo="Un curso corto que te abre puertas" lead="Gratuito, antes de cada temporada. Al terminarlo, tu ficha queda lista para que los negocios te elijan." />
        <Stagger className="grid gap-4 sm:grid-cols-2">
          {MODULOS.map(([I, t, d], i) => (
            <StaggerItem key={t}>
              <div className="glass h-full rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-coral-500 text-white"><I size={20} /></span>
                  <span className="font-display text-3xl font-bold text-white/15">0{i + 1}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold">{t}</h3>
                <p className="mt-1 text-sm text-slate-300">{d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ───────────── Proceso a detalle, por público ───────────── */
const PROCESO = {
  negocios: [
    ['Solicitas', 'Llenas la solicitud en línea o nos escribes por WhatsApp: puesto, temporada, horario y número de personas.', 'Día 1'],
    ['Te proponemos fichas', 'En pocos días recibes fichas anónimas de candidatos con curso y referencias verificadas.', 'Días 2 a 5'],
    ['Entrevistas y eliges', 'Coordinamos entrevistas. Tú decides a quién contratar y en qué condiciones.', 'Antes de la temporada'],
    ['Primera semana', 'La persona empieza a trabajar. Te llamamos para saber cómo va.', 'Semana 1'],
    ['Pagas o te reponemos', 'Si cumplió la semana, pagas la cuota. Si no, te enviamos un reemplazo sin costo.', 'Al cierre de la semana 1']
  ],
  candidatos: [
    ['Te registras', 'Llenas el registro en dos minutos con tus puestos de interés y disponibilidad.', 'Día 1'],
    ['Te llamamos', 'Confirmamos tus datos y pedimos tus referencias.', 'En la semana'],
    ['Tomas el curso', 'Curso corto y gratuito de atención al cliente, antes de la temporada.', 'Antes de la temporada'],
    ['Te recomendamos', 'Tu ficha anónima aparece para los negocios. Si te eligen, te avisamos y tú decides.', 'Cuando haya vacante'],
    ['Empiezas a trabajar', 'El negocio te contrata directamente. Te damos seguimiento la primera semana.', 'Temporada alta']
  ]
} as const;

export function ProcesoDetallado() {
  const [tab, setTab] = useState<'negocios' | 'candidatos'>('negocios');
  const pasos = PROCESO[tab];
  return (
    <section className="section">
      <div className="container-x">
        <Encabezado centro eyebrow="Paso a paso" titulo="El proceso completo" lead="Elige tu caso para ver qué pasa en cada etapa." />
        <div className="mt-10 flex justify-center">
          <div className="relative inline-flex rounded-2xl border border-border bg-card p-1.5" role="tablist">
            {(['negocios', 'candidatos'] as const).map(t => (
              <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
                className={clsx('relative z-10 cursor-pointer rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors', tab === t ? 'text-white' : 'text-muted hover:text-fg')}>
                {tab === t && <motion.span layoutId="proceso-tab" className={clsx('absolute inset-0 -z-10 rounded-xl', t === 'negocios' ? 'bg-brand-600' : 'bg-coral-500')} transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                {t === 'negocios' ? 'Soy un negocio' : 'Busco trabajo'}
              </button>
            ))}
          </div>
        </div>
        <div className="relative mx-auto mt-14 max-w-3xl">
          <div className="absolute top-2 bottom-2 left-[23px] w-0.5 bg-border" />
          {pasos.map(([t, d, cuando], i) => (
            <motion.div key={tab + t} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08, duration: 0.5, ease }} className="relative flex gap-6 pb-10 last:pb-0">
              <span className={clsx('relative z-10 grid size-12 shrink-0 place-items-center rounded-2xl font-display text-lg font-bold text-white shadow-lg',
                tab === 'negocios' ? 'bg-brand-600 shadow-brand-600/25' : 'bg-coral-500 shadow-coral-500/25')}>{i + 1}</span>
              <div className="card flex-1 p-5">
                <p className={clsx('text-xs font-semibold tracking-wide uppercase', tab === 'negocios' ? 'text-brand-600 dark:text-brand-300' : 'text-coral-500')}>{cuando}</p>
                <h3 className="mt-1 text-lg font-bold">{t}</h3>
                <p className="mt-1 text-muted">{d}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href={tab === 'negocios' ? '/solicitar' : '/registro'} className={clsx('btn group', tab === 'negocios' ? 'btn-primary' : 'btn-coral')}>
            {tab === 'negocios' ? 'Solicitar personal' : 'Registrarme'} <ArrowRight size={17} className="transition group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Misión (Nosotros) ───────────── */
export function Mision() {
  return (
    <section className="section">
      <div className="container-x grid gap-6 md:grid-cols-3">
        {[
          [Target, 'Misión', 'Que ningún negocio de la Sierra Gorda pierda ventas en temporada alta por falta de personal preparado.'],
          [Users, 'Para quién', 'Restaurantes, hoteles, comercios y servicios turísticos de Jalpan, y las personas de la región que buscan trabajo.'],
          [HeartHandshake, 'Cómo lo hacemos', 'Reclutamos local, capacitamos antes de la temporada y cobramos solo cuando la colocación funciona.']
        ].map(([I, t, d], i) => {
          const Icono = I as typeof Target;
          return (
            <Reveal key={t as string} delay={i * 0.08}>
              <div className="card h-full p-8">
                <Icono size={28} className="text-coral-500" />
                <h2 className="mt-5 text-2xl font-bold">{t as string}</h2>
                <p className="mt-2 text-muted">{d as string}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ───────────── Contacto ───────────── */
export function Contacto() {
  const [f, setF] = useState({ nombre: '', soy: 'Negocio', mensaje: '' });
  const [errores, setErrores] = useState<Record<string, string>>({});
  const texto = `Hola, soy ${f.nombre.trim()} (${f.soy.toLowerCase()}). ${f.mensaje.trim()}`;

  const enviar = (e: FormEvent, via: 'wa' | 'mail') => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (f.nombre.trim().length < 2) err.cnom = 'Escribe tu nombre.';
    if (f.mensaje.trim().length < 5) err.cmsg = 'Escribe tu mensaje.';
    setErrores(err);
    if (Object.keys(err).length) return enfocarError(err);
    const url = via === 'wa' ? waLink(texto) : `mailto:${SITIO.correo}?subject=${encodeURIComponent('Contacto desde Empleos Jalpan')}&body=${encodeURIComponent(texto)}`;
    window.open(url, via === 'wa' ? '_blank' : '_self', 'noopener');
  };

  const canales = [
    { I: MessageCircle, t: 'WhatsApp', v: SITIO.whatsappVisible, href: waLink('Hola, quiero información de Empleos Jalpan.'), c: 'bg-mint-500', d: 'La forma más rápida. Respondemos el mismo día.' },
    { I: Mail, t: 'Correo', v: SITIO.correo, href: `mailto:${SITIO.correo}`, c: 'bg-brand-600', d: 'Para propuestas, dudas largas o documentos.' },
    { I: MapPin, t: 'Ubicación', v: SITIO.ubicacion, href: 'https://www.google.com/maps/search/?api=1&query=Jalpan+de+Serra+Quer%C3%A9taro', c: 'bg-coral-500', d: 'Atendemos Jalpan y municipios vecinos de la Sierra Gorda.' }
  ];

  return (
    <section className="container-x grid items-start gap-8 pb-24 lg:grid-cols-[.9fr_1.1fr]">
      <Stagger className="space-y-4">
        {canales.map(({ I, t, v, href, c, d }) => (
          <StaggerItem key={t}>
            <a href={href} target={t === 'Correo' ? undefined : '_blank'} rel="noopener noreferrer" className="card group flex items-start gap-4 p-6 transition hover:-translate-y-1 hover:border-brand-400">
              <span className={clsx('grid size-12 shrink-0 place-items-center rounded-xl text-white shadow-md', c)}><I size={22} /></span>
              <div className="min-w-0">
                <p className="text-sm text-muted">{t}</p>
                <p className="truncate font-display text-lg font-bold">{v}</p>
                <p className="mt-1 text-sm text-muted">{d}</p>
              </div>
              <ArrowRight size={18} className="ml-auto shrink-0 self-center text-muted transition group-hover:translate-x-1 group-hover:text-fg" />
            </a>
          </StaggerItem>
        ))}
      </Stagger>

      <motion.form initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15, ease }} noValidate onSubmit={e => enviar(e, 'wa')} className="card p-6 sm:p-8">
        <h2 className="text-2xl font-bold">Escríbenos</h2>
        <p className="mt-1 text-sm text-muted">Tu mensaje se abre en WhatsApp o en tu correo, listo para enviar. No guardamos estos datos.</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <Campo id="cnom" label="Tu nombre" error={errores.cnom}><input autoComplete="name" value={f.nombre} onChange={e => setF({ ...f, nombre: e.target.value })} /></Campo>
          <Campo id="csoy" label="Soy"><select value={f.soy} onChange={e => setF({ ...f, soy: e.target.value })}><option>Negocio</option><option>Candidato(a)</option><option>Otro</option></select></Campo>
          <Campo id="cmsg" label="Mensaje" error={errores.cmsg} className="sm:col-span-2"><textarea maxLength={800} value={f.mensaje} onChange={e => setF({ ...f, mensaje: e.target.value })} placeholder="¿En qué te podemos ayudar?" /></Campo>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="submit" className="btn btn-primary"><Send size={16} />Enviar por WhatsApp</button>
          <button type="button" className="btn btn-ghost" onClick={e => enviar(e, 'mail')}><Mail size={16} />Enviar por correo</button>
        </div>
      </motion.form>
    </section>
  );
}
