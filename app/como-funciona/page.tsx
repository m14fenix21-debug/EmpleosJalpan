import type { Metadata } from 'next';
import { ProcesoDetallado } from '@/components/Bloques';
import { ComoFunciona, Comparativa, LlamadoFinal } from '@/components/home/Sections';
import PageHeader from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'Cómo funciona',
  description: 'De la solicitud al pago: así conectamos a negocios de Jalpan con personal capacitado de la región, con garantía de reemplazo.',
  alternates: { canonical: '/como-funciona' }
};

export default function ComoFuncionaPagina() {
  return (
    <>
      <PageHeader ruta={[['/como-funciona', 'Cómo funciona']]} eyebrow="Cómo funciona" titulo={<>Simple para el negocio, <span className="text-gradient">gratis para el candidato</span></>}
        lead="El negocio contrata directamente a la persona. Nosotros reclutamos, capacitamos, preseleccionamos y damos seguimiento hasta que la colocación funciona." />
      <ComoFunciona enlace={false} />
      <ProcesoDetallado />
      <div className="bg-bg-soft"><Comparativa /></div>
      <LlamadoFinal />
    </>
  );
}
