import { ArrowRight, Calculator } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { BENEFICIOS_NEGOCIO, Beneficios, Calculadora, Giros } from '@/components/Bloques';
import { LlamadoFinal, Preguntas, Problema } from '@/components/home/Sections';
import PageHeader from '@/components/PageHeader';
import { FAQ_NEGOCIOS } from '@/lib/faq';

export const metadata: Metadata = {
  title: 'Para negocios',
  description: 'Personal capacitado y verificado para la temporada alta en Jalpan de Serra. Sin anticipo: pagas solo si la persona cumple su primera semana.',
  alternates: { canonical: '/negocios' }
};

export default function Negocios() {
  return (
    <>
      <PageHeader ruta={[['/negocios', 'Negocios']]} eyebrow="Para negocios" titulo={<>Tu equipo completo <span className="text-gradient">cada temporada alta</span></>}
        lead="Restaurantes, hoteles, comercios y servicios turísticos de Jalpan: te enviamos personas de la región, capacitadas y verificadas. Pagas solo si se quedan.">
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/solicitar" className="btn btn-primary group">Solicitar personal <ArrowRight size={17} className="transition group-hover:translate-x-1" /></Link>
          <a href="#precio" className="btn btn-ghost"><Calculator size={17} />Calcular costo</a>
        </div>
      </PageHeader>
      <Beneficios fondo eyebrow="Beneficios" titulo="Por qué contratar con nosotros" items={BENEFICIOS_NEGOCIO} />
      <Calculadora />
      <Problema />
      <Giros />
      <Preguntas items={FAQ_NEGOCIOS} titulo="Preguntas de negocios" />
      <LlamadoFinal />
    </>
  );
}
