'use client';

import clsx from 'clsx';
import { GraduationCap, Store } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { Acordeon } from '@/components/home/Sections';
import { FAQ_CANDIDATOS, FAQ_NEGOCIOS } from '@/lib/faq';

export default function PreguntasTabs() {
  const [tab, setTab] = useState<'negocios' | 'candidatos'>('negocios');
  return (
    <>
      <div className="mb-8 inline-flex rounded-2xl border border-border bg-card p-1.5" role="tablist">
        {([['negocios', 'Negocios', Store], ['candidatos', 'Candidatos', GraduationCap]] as const).map(([k, t, I]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
            className={clsx('relative z-10 flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors', tab === k ? 'text-white' : 'text-muted hover:text-fg')}>
            {tab === k && <motion.span layoutId="faq-tab" className={clsx('absolute inset-0 -z-10 rounded-xl', k === 'negocios' ? 'bg-brand-600' : 'bg-coral-500')} transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            <I size={16} />{t}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
          <Acordeon items={tab === 'negocios' ? FAQ_NEGOCIOS : FAQ_CANDIDATOS} />
        </motion.div>
      </AnimatePresence>
    </>
  );
}
