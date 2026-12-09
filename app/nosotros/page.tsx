import type { Metadata } from 'next';
import { Mision } from '@/components/Bloques';
import { Equipo, LlamadoFinal, Problema, Proyecto } from '@/components/home/Sections';
import PageHeader from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'Nosotros',
  description: 'Quiénes somos, por qué creamos Empleos Jalpan y cómo llegamos a esta propuesta desde el diagnóstico con negocios de la región.',
  alternates: { canonical: '/nosotros' }
};

export default function Nosotros() {
  return (
    <>
      <PageHeader ruta={[['/nosotros', 'Nosotros']]} eyebrow="Nosotros" titulo={<>Hecho en Jalpan, <span className="text-gradient">para la Sierra Gorda</span></>}
        lead="Somos estudiantes de Negocios y Mercadotecnia de la UTSJR. Detectamos que los negocios de la región sufren cada temporada por falta de personal preparado, y diseñamos este servicio para resolverlo." />
      <Mision />
      <div className="bg-bg-soft"><Problema /></div>
      <Proyecto />
      <Equipo />
      <LlamadoFinal />
    </>
  );
}
