import { ArrowRight, Briefcase } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { BENEFICIOS_CANDIDATO, Beneficios, Curso, Puestos } from '@/components/Bloques';
import { LlamadoFinal, Preguntas } from '@/components/home/Sections';
import PageHeader from '@/components/PageHeader';
import { FAQ_CANDIDATOS } from '@/lib/faq';

export const metadata: Metadata = {
  title: 'Para candidatos',
  description: 'Trabajo de temporada en Jalpan de Serra y la Sierra Gorda. Registro y curso gratuitos; los negocios te contratan directamente.',
  alternates: { canonical: '/candidatos' }
};

export default function Candidatos() {
  return (
    <>
      <PageHeader tono="coral" ruta={[['/candidatos', 'Candidatos']]} eyebrow="Para personas de la región" titulo={<>Trabajo de temporada <span className="text-gradient">sin salir de la Sierra</span></>}
        lead="Regístrate gratis, toma un curso corto y te recomendamos con negocios de Jalpan en Semana Santa, verano, puentes y diciembre.">
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/registro" className="btn btn-coral group">Registrarme gratis <ArrowRight size={17} className="transition group-hover:translate-x-1" /></Link>
          <Link href="/vacantes" className="btn btn-ghost"><Briefcase size={17} />Ver vacantes</Link>
        </div>
      </PageHeader>
      <Beneficios fondo tono="coral" eyebrow="Beneficios" titulo="Lo que ganas al registrarte" items={BENEFICIOS_CANDIDATO} />
      <Puestos />
      <Curso />
      <Preguntas items={FAQ_CANDIDATOS} titulo="Preguntas de candidatos" />
      <LlamadoFinal titulo="Tu próxima temporada empieza aquí" texto="Regístrate en dos minutos. Te avisamos por WhatsApp del próximo curso y de las vacantes para ti."
        principal={{ href: '/registro', texto: 'Registrarme gratis' }} secundario={{ href: '/vacantes', texto: 'Ver vacantes' }} />
    </>
  );
}
