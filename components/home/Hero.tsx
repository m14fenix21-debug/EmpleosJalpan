'use client';

import { ArrowRight, BadgeCheck, CheckCheck, GraduationCap, ShieldCheck, Sparkles, Wallet } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Counter, ease } from '@/components/motion';

const PALABRAS = ['meseros', 'recamaristas', 'cocineros', 'cajeros', 'recepcionistas', 'guías'];

function PalabraRotativa() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI(x => (x + 1) % PALABRAS.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative block h-[1.12em] overflow-hidden" aria-live="off">
      <span className="sr-only">meseros, recamaristas, cocineros, cajeros, recepcionistas y guías</span>
      <AnimatePresence initial={false}>
        <motion.span
          key={PALABRAS[i]}
          aria-hidden="true"
          initial={{ y: '100%', opacity: 0, filter: 'blur(8px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '-100%', opacity: 0, filter: 'blur(8px)' }}
          transition={{ duration: 0.6, ease }}
          className="text-gradient animate-shine absolute inset-x-0 top-0 whitespace-nowrap"
        >
          {PALABRAS[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

type Msg = { de: 'yo' | 'ej' | 'ficha'; t: string; s?: string };
const CHAT: Msg[] = [
  { de: 'yo', t: 'Hola, necesito 2 meseros para Semana Santa, de 8:00 a 16:00.' },
  { de: 'ej', t: '¡Claro! Te comparto candidatos con curso de atención al cliente:' },
  { de: 'ficha', t: 'Ficha C-12 · Mesera', s: '2 temporadas · 2 referencias verificadas' },
  { de: 'ficha', t: 'Ficha C-31 · Mesero', s: 'Curso completado · fines de semana' },
  { de: 'ej', t: 'Pagas cuando cumplan su primera semana. Si alguno falla, te enviamos reemplazo. ✅' }
];

function Telefono() {
  const [n, setN] = useState(0);
  const [escribiendo, setEscribiendo] = useState(false);
  useEffect(() => {
    let vivo = true;
    const ciclo = async () => {
      await new Promise(r => setTimeout(r, 700));
      for (let k = 1; k <= CHAT.length && vivo; k++) {
        if (CHAT[k - 1].de !== 'yo') { setEscribiendo(true); await new Promise(r => setTimeout(r, 900)); setEscribiendo(false); }
        if (!vivo) return;
        setN(k);
        await new Promise(r => setTimeout(r, 1100));
      }
      await new Promise(r => setTimeout(r, 4000));
      if (vivo) { setN(0); ciclo(); }
    };
    ciclo();
    return () => { vivo = false; };
  }, []);

  return (
    <div className="relative mx-auto w-[300px] sm:w-[330px]">
      <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-brand-500/30 via-coral-500/20 to-transparent blur-2xl" />
      <div className="relative rounded-[2.6rem] border border-white/10 bg-[#0b1220] p-3 shadow-2xl shadow-brand-900/40">
        <div className="absolute top-3 left-1/2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-black" />
        <div className="overflow-hidden rounded-[2rem] bg-[#ece5dd] text-[#14213d]">
          <div className="flex items-center gap-2.5 bg-brand-600 px-4 pt-8 pb-3 text-white">
            <span className="grid size-8 place-items-center rounded-full bg-coral-500 text-xs font-bold">EJ</span>
            <div className="leading-tight">
              <p className="text-sm font-semibold">Empleos Jalpan</p>
              <p className="text-[11px] text-white/75">{escribiendo ? 'escribiendo…' : 'en línea'}</p>
            </div>
          </div>
          <div className="flex h-[400px] flex-col justify-end gap-2 overflow-hidden p-3 text-[13px]">
            <AnimatePresence initial={false}>
              {CHAT.slice(0, n).map((m, i) => (
                <motion.div key={i} layout initial={{ opacity: 0, y: 14, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  className={m.de === 'yo' ? 'max-w-[85%] self-end rounded-xl rounded-tr-sm bg-[#dcf8c6] px-3 py-2 shadow-sm'
                    : m.de === 'ficha' ? 'rounded-xl border-l-4 border-brand-600 bg-white px-3 py-2 shadow-sm'
                    : 'max-w-[85%] rounded-xl rounded-tl-sm bg-white px-3 py-2 shadow-sm'}>
                  {m.de === 'ficha' ? (<><b className="flex items-center gap-1">{m.t}<BadgeCheck size={14} className="text-brand-600" /></b><small className="text-slate-500">{m.s}</small></>) : m.t}
                  {m.de === 'yo' && <CheckCheck size={14} className="ml-1 inline text-sky-500" />}
                </motion.div>
              ))}
              {escribiendo && (
                <motion.div key="typing" layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex w-14 gap-1 rounded-xl bg-white px-3 py-3 shadow-sm">
                  {[0, 1, 2].map(d => (
                    <motion.span key={d} className="size-1.5 rounded-full bg-slate-400" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: d * 0.15 }} />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1, duration: 0.7, ease }}
        className="card animate-float absolute top-24 -left-16 hidden items-center gap-2.5 p-3 lg:flex">
        <span className="grid size-9 place-items-center rounded-lg bg-mint-500/15 text-mint-500"><ShieldCheck size={18} /></span>
        <div className="text-xs leading-tight"><b className="block text-sm">Referencias</b><span className="text-muted">verificadas</span></div>
      </motion.div>
      <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.3, duration: 0.7, ease }}
        className="card absolute -right-14 bottom-24 hidden items-center gap-2.5 p-3 lg:flex [animation-delay:1.5s] animate-float">
        <span className="grid size-9 place-items-center rounded-lg bg-coral-500/15 text-coral-500"><Wallet size={18} /></span>
        <div className="text-xs leading-tight"><b className="block text-sm">$0 de anticipo</b><span className="text-muted">pagas si funciona</span></div>
      </motion.div>
    </div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yTel = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opac = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Fondo: aurora + cuadrícula */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-aurora absolute -top-40 -left-32 size-[560px] rounded-full bg-brand-500/25 blur-[120px] dark:bg-brand-500/30" />
        <div className="animate-aurora absolute top-20 right-[-10%] size-[480px] rounded-full bg-coral-500/20 blur-[120px] [animation-delay:-6s]" />
        <div className="animate-aurora absolute bottom-[-20%] left-1/3 size-[420px] rounded-full bg-sky-400/15 blur-[120px] [animation-delay:-12s]" />
        <div className="bg-grid-light mask-fade absolute inset-0 opacity-50" />
      </div>

      <div className="container-x grid items-center gap-16 lg:grid-cols-[1.15fr_.85fr]">
        <motion.div style={{ opacity: opac }}>
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="eyebrow">
            <Sparkles size={13} className="text-coral-500" /> Jalpan de Serra · Sierra Gorda de Querétaro
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1, ease }}
            className="mt-6 text-[2.6rem] leading-[1.02] font-bold sm:text-6xl lg:text-7xl">
            Personal listo para la temporada alta: <PalabraRotativa />
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.25, ease }} className="lead text-lg sm:text-xl">
            Reclutamos a personas de la región, las capacitamos antes de la temporada y te enviamos fichas verificadas. <b className="text-fg">Pagas solo cuando la persona cumple su primera semana.</b>
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4, ease }} className="mt-9 flex flex-wrap gap-3">
            <Link href="/solicitar" className="btn btn-primary group h-13 px-7">
              Solicitar personal <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </Link>
            <Link href="/registro" className="btn btn-ghost h-13 px-7"><GraduationCap size={18} /> Busco trabajo de temporada</Link>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.8 }}
            className="mt-12 grid max-w-xl grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-card/60 backdrop-blur">
            {[
              [<Counter key="a" to={9} suffix="/10" />, 'negocios sufrieron por falta de personal'],
              [<Counter key="b" to={7} suffix="/10" />, 'necesitan más gente en temporada'],
              [<Counter key="c" to={0} prefix="$" />, 'de anticipo para tu negocio']
            ].map(([n, t], i) => (
              <div key={i} className="p-4 sm:p-5">
                <p className="font-display text-2xl font-bold text-brand-600 sm:text-3xl dark:text-brand-300">{n}</p>
                <p className="mt-1 text-xs leading-snug text-muted sm:text-[13px]">{t}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div style={{ y: yTel }} initial={{ opacity: 0, scale: 0.9, rotate: 4 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, delay: 0.3, ease }}>
          <Telefono />
        </motion.div>
      </div>
    </section>
  );
}
