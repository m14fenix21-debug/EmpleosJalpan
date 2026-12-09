import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import SolicitarForm from './SolicitarForm';

export const metadata: Metadata = {
  title: 'Solicitar personal',
  description: 'Solicita personal capacitado para la temporada alta en Jalpan de Serra. Pagas solo si la persona cumple su primera semana.'
};

export default function Solicitar() {
  return (
    <>
      <PageHeader ruta={[['/negocios', 'Negocios'], ['/solicitar', 'Solicitar personal']]} eyebrow="Para negocios" titulo={<>Solicita personal <span className="text-gradient">listo para la temporada</span></>}
        lead="Describe lo que necesitas, revisa las fichas anónimas disponibles y envía tu solicitud. Te contactamos por WhatsApp para coordinar entrevistas." />
      <section className="container-x pb-24">
        <SolicitarForm />
      </section>
    </>
  );
}
