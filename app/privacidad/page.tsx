import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Aviso de privacidad' };

export default function Privacidad() {
  return (
    <section className="band">
      <div className="wrap narrow prose">
        <p className="eyebrow">Borrador para el piloto</p>
        <h1>Aviso de privacidad</h1>
        <p className="lead">Este aviso es un borrador académico basado en la Ley Federal de Protección de Datos Personales en Posesión de los Particulares. Debe revisarse con asesoría legal antes de operar comercialmente.</p>

        <h2>Responsable</h2>
        <p>El equipo del proyecto Empleos Jalpan · Personal Listo de Temporada (UTSJR, Jalpan de Serra, Querétaro) es responsable del tratamiento de los datos que se recaban en este sitio.</p>

        <h2>Datos que recabamos</h2>
        <ul>
          <li>Personas candidatas: nombre, WhatsApp, edad, localidad, puestos de interés, disponibilidad y experiencia laboral.</li>
          <li>Negocios: nombre del negocio, giro, persona de contacto, WhatsApp y detalles de la vacante.</li>
        </ul>
        <p>No recabamos datos sensibles ni datos financieros.</p>

        <h2>Para qué los usamos</h2>
        <ul>
          <li>Contactarte por WhatsApp sobre cursos, vacantes o solicitudes.</li>
          <li>Preparar fichas anónimas (sin nombre ni teléfono) que ven los negocios.</li>
          <li>Vincular a personas candidatas con negocios y dar seguimiento a la primera semana de trabajo.</li>
          <li>Generar estadísticas agregadas para la evaluación del proyecto.</li>
        </ul>

        <h2>Con quién los compartimos</h2>
        <p>Tu nombre y teléfono solo se comparten con el negocio que elige tu ficha, y únicamente después de confirmarlo contigo. Los datos se almacenan en Supabase (proveedor de base de datos) con acceso restringido al equipo.</p>

        <h2>Tus derechos (ARCO)</h2>
        <p>Puedes acceder, rectificar, cancelar u oponerte al uso de tus datos, o retirar tu consentimiento, escribiendo al WhatsApp o correo del proyecto. Responderemos en un plazo máximo de 20 días hábiles.</p>

        <h2>Cambios</h2>
        <p>Cualquier cambio a este aviso se publicará en esta página.</p>
        <p className="note">Última actualización: diciembre de 2026.</p>
      </div>
    </section>
  );
}
