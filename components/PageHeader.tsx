'use client';

import clsx from 'clsx';
import { ChevronRight, Home } from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ease } from './motion';

type Props = {
  eyebrow: ReactNode;
  titulo: ReactNode;
  lead?: string;
  tono?: 'brand' | 'coral';
  /** Migas de pan: [href, texto]; la última es la página actual. */
  ruta?: [string, string][];
  children?: ReactNode;
};

export default function PageHeader({ eyebrow, titulo, lead, tono = 'brand', ruta, children }: Props) {
  return (
    <section className="relative overflow-hidden pt-32 pb-14 sm:pt-36">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className={clsx('animate-aurora absolute -top-40 left-[-10%] size-[520px] rounded-full blur-[120px]', tono === 'coral' ? 'bg-coral-500/20' : 'bg-brand-500/25')} />
        <div className={clsx('animate-aurora absolute -top-20 right-[-5%] size-[420px] rounded-full blur-[120px] [animation-delay:-8s]', tono === 'coral' ? 'bg-brand-500/15' : 'bg-coral-500/15')} />
        <div className="bg-grid-light mask-fade absolute inset-0 opacity-40" />
      </div>
      <div className="container-x">
        {ruta && (
          <motion.nav aria-label="Ruta de navegación" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
              <li><Link href="/" className="flex items-center gap-1 hover:text-fg"><Home size={14} />Inicio</Link></li>
              {ruta.map(([href, texto], i) => (
                <li key={href} className="flex items-center gap-1.5">
                  <ChevronRight size={14} className="opacity-50" />
                  {i === ruta.length - 1 ? <span aria-current="page" className="font-medium text-fg">{texto}</span> : <Link href={href} className="hover:text-fg">{texto}</Link>}
                </li>
              ))}
            </ol>
          </motion.nav>
        )}
        <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="eyebrow">{eyebrow}</motion.span>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08, ease }} className="mt-5 max-w-4xl text-4xl leading-[1.05] font-bold sm:text-6xl">
          {titulo}
        </motion.h1>
        {lead && (
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.18, ease }} className="lead">{lead}</motion.p>
        )}
        {children}
      </div>
    </section>
  );
}
