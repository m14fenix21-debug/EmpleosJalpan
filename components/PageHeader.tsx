'use client';

import clsx from 'clsx';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { ease } from './motion';

export default function PageHeader({ eyebrow, titulo, lead, tono = 'brand', children }: { eyebrow: ReactNode; titulo: ReactNode; lead?: string; tono?: 'brand' | 'coral'; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden pt-36 pb-14 sm:pt-40">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className={clsx('animate-aurora absolute -top-40 left-[-10%] size-[520px] rounded-full blur-[120px]', tono === 'coral' ? 'bg-coral-500/20' : 'bg-brand-500/25')} />
        <div className={clsx('animate-aurora absolute -top-20 right-[-5%] size-[420px] rounded-full blur-[120px] [animation-delay:-8s]', tono === 'coral' ? 'bg-brand-500/15' : 'bg-coral-500/15')} />
        <div className="bg-grid-light mask-fade absolute inset-0 opacity-40" />
      </div>
      <div className="container-x">
        <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="eyebrow">{eyebrow}</motion.span>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08, ease }} className="mt-5 max-w-3xl text-4xl leading-[1.05] font-bold sm:text-6xl">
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
