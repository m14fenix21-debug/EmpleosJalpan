'use client';

import clsx from 'clsx';
import { ArrowRight, Briefcase, CalendarDays, Clock, MapPin, SearchX, Store, Users } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { PUESTOS, TEMPORADAS, type Vacante } from '@/lib/catalogos';
import { db } from '@/lib/db';
import { fecha } from '@/lib/util';

const hace = (iso: string) => {
  const d = Math.floor((Date.now() - new Date(iso).getTime()) / 864e5);
  return d <= 0 ? 'hoy' : d === 1 ? 'ayer' : d < 30 ? `hace ${d} días` : fecha(iso);
};

function Tarjeta({ v, i }: { v: Vacante; i: number }) {
  const q = new URLSearchParams({ puesto: v.puesto, temporada: v.temporada }).toString();
  return (
    <motion.article layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, delay: Math.min(i, 8) * 0.05 }} whileHover={{ y: -4 }}
      className="card group flex flex-col p-6">
      <div className="flex items-start justify-between gap-3">
        <span className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-800 text-white shadow-md"><Briefcase size={20} /></span>
        <span className="badge bg-mint-500/12 text-mint-500">
          <span className="relative flex size-1.5"><span className="absolute inline-flex size-full animate-ping rounded-full bg-mint-500 opacity-70" /><span className="relative size-1.5 rounded-full bg-mint-500" /></span>
          Abierta · {hace(v.publicada)}
        </span>
      </div>
      <h3 className="mt-5 text-xl font-bold">{v.puesto}</h3>
      <p className="text-sm text-muted">{v.personas} {v.personas === 1 ? 'vacante' : 'vacantes'}</p>
      <ul className="mt-4 space-y-2 text-sm">
        <li className="flex items-center gap-2"><CalendarDays size={15} className="text-coral-500" />{v.temporada}{v.fecha_inicio ? ` · desde ${fecha(v.fecha_inicio + 'T12:00')}` : ''}</li>
        {v.horario && <li className="flex items-center gap-2"><Clock size={15} className="text-coral-500" />{v.horario}</li>}
        {v.giro && <li className="flex items-center gap-2"><Store size={15} className="text-coral-500" />{v.giro}</li>}
        <li className="flex items-center gap-2"><MapPin size={15} className="text-coral-500" />Jalpan de Serra y alrededores</li>
      </ul>
      <Link href={`/registro?${q}`} className="btn btn-coral btn-sm group/b mt-6 self-start">
        Me interesa <ArrowRight size={15} className="transition group-hover/b:translate-x-0.5" />
      </Link>
    </motion.article>
  );
}

export default function Vacantes({ limite, filtros = false }: { limite?: number; filtros?: boolean }) {
  const [lista, setLista] = useState<Vacante[] | null | undefined>(undefined);
  const [puesto, setPuesto] = useState('');
  const [temporada, setTemporada] = useState('');

  useEffect(() => { db.vacantes().then(setLista); }, []);

  const visibles = useMemo(() => {
    const l = (lista || []).filter(v => (!puesto || v.puesto === puesto) && (!temporada || v.temporada === temporada));
    return limite ? l.slice(0, limite) : l;
  }, [lista, puesto, temporada, limite]);

  const total = (lista || []).reduce((t, v) => t + v.personas, 0);

  return (
    <div>
      {filtros && (
        <div className="card mb-8 flex flex-wrap items-end gap-4 p-4">
          <label className="min-w-48 flex-1"><span className="field-label">Puesto</span>
            <select className="field" value={puesto} onChange={e => setPuesto(e.target.value)}>
              <option value="">Todos los puestos</option>{PUESTOS.map(p => <option key={p}>{p}</option>)}
            </select>
          </label>
          <label className="min-w-48 flex-1"><span className="field-label">Temporada</span>
            <select className="field" value={temporada} onChange={e => setTemporada(e.target.value)}>
              <option value="">Todas las temporadas</option>{TEMPORADAS.map(t => <option key={t}>{t}</option>)}
            </select>
          </label>
          {lista && lista.length > 0 && (
            <p className="flex h-12 items-center gap-2 text-sm text-muted"><Users size={16} className="text-brand-500" />{total} {total === 1 ? 'persona buscada' : 'personas buscadas'} en {lista.length} {lista.length === 1 ? 'vacante' : 'vacantes'}</p>
          )}
        </div>
      )}

      {lista === undefined && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{[0, 1, 2].map(i => <div key={i} className="h-72 animate-pulse rounded-2xl bg-bg-soft" />)}</div>
      )}

      {lista !== undefined && !visibles.length && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card flex flex-col items-center p-12 text-center">
          <SearchX size={40} className="text-muted/60" />
          <h3 className="mt-4 text-xl font-bold">{lista?.length ? 'No hay vacantes con estos filtros' : 'Aún no hay vacantes publicadas'}</h3>
          <p className="mt-2 max-w-md text-muted">
            {lista?.length ? 'Prueba con otro puesto o temporada.' : 'Los negocios publican sus solicitudes conforme se acerca la temporada. Regístrate y te avisamos por WhatsApp en cuanto haya una para ti.'}
          </p>
          <Link href="/registro" className="btn btn-coral mt-6">Registrarme</Link>
        </motion.div>
      )}

      <div className={clsx('grid gap-5 sm:grid-cols-2 lg:grid-cols-3', !visibles.length && 'hidden')}>
        <AnimatePresence mode="popLayout">
          {visibles.map((v, i) => <Tarjeta key={v.id} v={v} i={i} />)}
        </AnimatePresence>
      </div>
    </div>
  );
}
