import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NoEncontrado() {
  return (
    <section className="relative grid min-h-[80vh] place-items-center overflow-hidden px-5 pt-24 text-center">
      <div className="animate-aurora pointer-events-none absolute top-1/4 left-1/2 -z-10 size-[480px] -translate-x-1/2 rounded-full bg-brand-500/20 blur-[120px]" />
      <div>
        <p className="text-gradient animate-shine font-display text-[8rem] leading-none font-bold sm:text-[11rem]">404</p>
        <h1 className="mt-2 text-3xl font-bold">Esta página no existe</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">Puede que el enlace esté mal escrito o que la página se haya movido.</p>
        <Link className="btn btn-primary mt-8" href="/"><ArrowLeft size={17} />Volver al inicio</Link>
      </div>
    </section>
  );
}
