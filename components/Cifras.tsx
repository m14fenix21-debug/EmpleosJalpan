'use client';

import { Activity } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Counter, Reveal } from '@/components/motion';
import { db } from '@/lib/db';
import type { Resumen } from '@/lib/catalogos';

// Contadores en vivo (solo cifras agregadas, sin datos personales). Se ocultan si aún no hay datos.
export default function Cifras() {
  const [r, setR] = useState<Resumen | null>(null);
  useEffect(() => { db.resumen().then(setR); }, []);
  if (!r || !(r.candidatos || r.solicitudes)) return null;
  const items: [number, string][] = [
    [r.candidatos, 'personas registradas'],
    [r.listos, 'con curso completado'],
    [r.solicitudes, 'solicitudes de negocios'],
    [r.colocados, 'colocaciones exitosas']
  ];
  return (
    <section className="container-x pt-14">
      <Reveal className="card flex flex-col gap-6 p-6 sm:flex-row sm:items-center">
        <span className="flex items-center gap-2 text-sm font-semibold text-mint-500">
          <span className="relative flex size-2.5"><span className="absolute inline-flex size-full animate-ping rounded-full bg-mint-500 opacity-60" /><span className="relative inline-flex size-2.5 rounded-full bg-mint-500" /></span>
          <Activity size={16} /> En vivo
        </span>
        <dl className="grid flex-1 grid-cols-2 gap-4 sm:grid-cols-4">
          {items.map(([n, t]) => (
            <div key={t} className="flex flex-col-reverse">
              <dt className="text-sm text-muted">{t}</dt>
              <dd className="font-display text-3xl font-bold"><Counter to={Number(n) || 0} /></dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
