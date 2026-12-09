import type { Metadata } from 'next';
import Reintentar from './Reintentar';

export const metadata: Metadata = { title: 'Sin conexión', robots: { index: false } };

export default function SinConexion() {
  return (
    <section className="relative grid min-h-[80vh] place-items-center overflow-hidden px-5 pt-24 text-center">
      <div className="animate-aurora pointer-events-none absolute top-1/4 left-1/2 -z-10 size-[420px] -translate-x-1/2 rounded-full bg-coral-500/15 blur-[120px]" />
      <div className="max-w-md">
        <svg viewBox="0 0 24 24" className="mx-auto size-16 text-coral-500" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 20h.01M8.5 16.43a5 5 0 0 1 7 0M5 12.86a10 10 0 0 1 5.17-2.69M19 12.86a10 10 0 0 0-2.01-1.52M2 8.82a15 15 0 0 1 4.18-2.65M22 8.82a15 15 0 0 0-11.29-3.76M2 2l20 20" />
        </svg>
        <h1 className="mt-6 text-3xl font-bold">Sin conexión a internet</h1>
        <p className="mt-3 text-muted">
          No pudimos cargar esta página. Las páginas que ya visitaste siguen disponibles; para enviar una solicitud o registrarte necesitas conexión.
        </p>
        <Reintentar />
      </div>
    </section>
  );
}
