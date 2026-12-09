import type { Metadata } from 'next';
import { Contacto } from '@/components/Bloques';
import PageHeader from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Escríbenos por WhatsApp al 441 115 5049 o por correo. Atendemos a negocios y candidatos de Jalpan de Serra y la Sierra Gorda.',
  alternates: { canonical: '/contacto' }
};

export default function ContactoPagina() {
  return (
    <>
      <PageHeader ruta={[['/contacto', 'Contacto']]} eyebrow="Contacto" titulo={<>Hablemos <span className="text-gradient">por donde prefieras</span></>}
        lead="¿Tienes un negocio, buscas trabajo o quieres saber más del proyecto? Escríbenos." />
      <Contacto />
    </>
  );
}
