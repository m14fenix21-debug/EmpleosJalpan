import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Cifras from '@/components/Cifras';
import Hero from '@/components/home/Hero';
import { Caminos, Cinta, ComoFunciona, Encabezado, LlamadoFinal, Preguntas, Ventajas } from '@/components/home/Sections';
import { Reveal } from '@/components/motion';
import Vacantes from '@/components/Vacantes';
import { FAQ_INICIO } from '@/lib/faq';

export default function Inicio() {
  return (
    <>
      <Hero />
      <Cinta />
      <Cifras />
      <Caminos />
      <ComoFunciona />
      <Ventajas />
      <section className="section">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Encabezado eyebrow="Vacantes" titulo="Trabajo de temporada disponible" lead="Solicitudes abiertas de negocios de la región. Regístrate y te proponemos para la que mejor te quede." />
            <Reveal><Link href="/vacantes" className="btn btn-ghost group">Ver todas <ArrowRight size={16} className="transition group-hover:translate-x-1" /></Link></Reveal>
          </div>
          <div className="mt-12"><Vacantes limite={3} /></div>
        </div>
      </section>
      <div className="bg-bg-soft"><Preguntas items={FAQ_INICIO} /></div>
      <LlamadoFinal />
    </>
  );
}
