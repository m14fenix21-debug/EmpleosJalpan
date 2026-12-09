import type { Metadata } from 'next';
import { LlamadoFinal } from '@/components/home/Sections';
import PageHeader from '@/components/PageHeader';
import Vacantes from '@/components/Vacantes';

export const metadata: Metadata = {
  title: 'Vacantes de temporada',
  description: 'Vacantes de temporada abiertas en Jalpan de Serra: meseros, recamaristas, cocina, caja, recepción y guías.',
  alternates: { canonical: '/vacantes' }
};

export default function VacantesPagina() {
  return (
    <>
      <PageHeader tono="coral" ruta={[['/vacantes', 'Vacantes']]} eyebrow="Vacantes abiertas" titulo={<>Trabajo de temporada <span className="text-gradient">disponible ahora</span></>}
        lead="Solicitudes reales de negocios de la región. Por privacidad no mostramos el nombre del negocio: regístrate y te ponemos en contacto si eres buen candidato." />
      <section className="container-x pb-16"><Vacantes filtros /></section>
      <LlamadoFinal titulo="¿Tienes un negocio y necesitas personal?" texto="Publica tu solicitud: aparecerá aquí, sin tus datos, y te proponemos candidatos capacitados."
        principal={{ href: '/solicitar', texto: 'Solicitar personal' }} secundario={{ href: '/negocios', texto: 'Saber más' }} />
    </>
  );
}
