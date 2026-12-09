'use client';

import { useEffect, useState } from 'react';
import { db } from '@/lib/db';
import type { Resumen } from '@/lib/catalogos';

// Contadores en vivo para la portada (solo cifras agregadas, sin datos personales).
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
    <div className="kpis" aria-live="polite">
      {items.map(([n, t]) => <div key={t}><b>{Number(n) || 0}</b><span>{t}</span></div>)}
    </div>
  );
}
