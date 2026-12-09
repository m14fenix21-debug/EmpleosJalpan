import type { Metadata } from 'next';
import SolicitarForm from './SolicitarForm';

export const metadata: Metadata = {
  title: 'Solicitar personal',
  description: 'Solicita personal capacitado para la temporada alta en Jalpan de Serra. Pagas solo si la persona cumple su primera semana.'
};

export default function Solicitar() {
  return (
    <section className="band tint">
      <div className="wrap">
        <p className="eyebrow">Para negocios</p>
        <h1>Solicitar personal de temporada</h1>
        <p className="lead">Describe lo que necesitas, revisa las fichas anónimas disponibles y envía tu solicitud. Te contactamos por WhatsApp para coordinar entrevistas.</p>
        <SolicitarForm />
      </div>
    </section>
  );
}
