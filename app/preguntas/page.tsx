import type { Metadata } from 'next';
import { LlamadoFinal } from '@/components/home/Sections';
import PageHeader from '@/components/PageHeader';
import { FAQ_CANDIDATOS, FAQ_NEGOCIOS } from '@/lib/faq';
import PreguntasTabs from './PreguntasTabs';

export const metadata: Metadata = {
  title: 'Preguntas frecuentes',
  description: 'Respuestas sobre precios, garantía, el curso, privacidad y contratación, para negocios y candidatos.',
  alternates: { canonical: '/preguntas' }
};

export default function PreguntasPagina() {
  // Datos estructurados para buscadores (FAQPage)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [...FAQ_NEGOCIOS, ...FAQ_CANDIDATOS].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader ruta={[['/preguntas', 'Preguntas frecuentes']]} eyebrow="Ayuda" titulo="Preguntas frecuentes" lead="Elige tu caso. Si no encuentras tu respuesta, escríbenos por WhatsApp." />
      <section className="container-x max-w-4xl pb-20"><PreguntasTabs /></section>
      <LlamadoFinal titulo="¿Te quedó alguna duda?" texto="Escríbenos por WhatsApp o correo y te respondemos el mismo día."
        principal={{ href: '/contacto', texto: 'Contactar' }} secundario={{ href: '/como-funciona', texto: 'Cómo funciona' }} />
    </>
  );
}
