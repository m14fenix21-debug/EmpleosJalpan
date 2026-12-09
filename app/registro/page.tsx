import type { Metadata } from 'next';
import RegistroForm from './RegistroForm';

export const metadata: Metadata = {
  title: 'Busco trabajo de temporada',
  description: 'Regístrate gratis, toma un curso corto de atención al cliente y te recomendamos con negocios de Jalpan de Serra en temporada alta.'
};

const pasos: [string, string, string, boolean?][] = [
  ['Paso 1', 'Te registras', 'Llenas este formulario en dos minutos.'],
  ['Paso 2', 'Te llamamos', 'Confirmamos tus datos, disponibilidad y referencias.'],
  ['Paso 3', 'Tomas el curso', 'Atención al cliente, higiene y servicio, antes de la temporada.'],
  ['Paso 4', 'Te recomendamos', 'Los negocios eligen tu ficha y te contactan para entrevista.', true]
];

export default function Registro() {
  return (
    <section className="band">
      <div className="wrap two">
        <div>
          <p className="eyebrow">Para personas de la región</p>
          <h1>¿Buscas trabajo de temporada?</h1>
          <p className="lead">Regístrate, toma un curso corto de atención al cliente y te recomendamos con negocios de Jalpan en las fechas de más trabajo.</p>
          <ul className="check">
            <li>El registro, el curso y la vinculación son gratuitos para ti.</li>
            <li>El negocio te contrata directamente, con sus obligaciones laborales.</li>
            <li>Los negocios solo ven una ficha anónima; tu nombre y teléfono se comparten únicamente con tu autorización.</li>
          </ul>
          <div className="time" style={{ marginTop: 36 }}>
            {pasos.map(([w, h, p, pend]) => (
              <div className={'ev' + (pend ? ' pend' : '')} key={w}><div className="when">{w}</div><h3>{h}</h3><p>{p}</p></div>
            ))}
          </div>
        </div>
        <RegistroForm />
      </div>
    </section>
  );
}
