import type { Metadata } from 'next';
import { Reveal } from '@/components/motion';
import PageHeader from '@/components/PageHeader';
import { SITIO } from '@/lib/sitio';

export const metadata: Metadata = { title: 'Aviso de privacidad' };

const SECCIONES: [string, React.ReactNode][] = [
  ['Responsable', <p key="r">El equipo del proyecto Empleos Jalpan · Personal Listo de Temporada (UTSJR, Jalpan de Serra, Querétaro) es responsable del tratamiento de los datos que se recaban en este sitio.</p>],
  ['Datos que recabamos', <>
    <ul key="d">
      <li><b>Personas candidatas:</b> nombre, WhatsApp, edad, localidad, puestos de interés, disponibilidad y experiencia laboral.</li>
      <li><b>Negocios:</b> nombre del negocio, giro, persona de contacto, WhatsApp y detalles de la vacante.</li>
    </ul>
    <p>No recabamos datos sensibles ni datos financieros.</p>
  </>],
  ['Para qué los usamos', <ul key="u">
    <li>Contactarte por WhatsApp sobre cursos, vacantes o solicitudes.</li>
    <li>Preparar fichas anónimas (sin nombre ni teléfono) que ven los negocios.</li>
    <li>Vincular a personas candidatas con negocios y dar seguimiento a la primera semana de trabajo.</li>
    <li>Generar estadísticas agregadas para la evaluación del proyecto.</li>
  </ul>],
  ['Con quién los compartimos', <p key="c">Tu nombre y teléfono solo se comparten con el negocio que elige tu ficha, y únicamente después de confirmarlo contigo. Los datos se almacenan en Supabase (proveedor de base de datos) con acceso restringido al equipo.</p>],
  ['Tus derechos (ARCO)', <p key="a">Puedes acceder, rectificar, cancelar u oponerte al uso de tus datos, o retirar tu consentimiento, escribiendo por WhatsApp al <b>{SITIO.whatsappVisible}</b> o al correo <b>{SITIO.correo}</b>. Responderemos en un plazo máximo de 20 días hábiles.</p>],
  ['Cambios', <p key="m">Cualquier cambio a este aviso se publicará en esta página. Última actualización: diciembre de 2026.</p>]
];

export default function Privacidad() {
  return (
    <>
      <PageHeader ruta={[['/privacidad', 'Aviso de privacidad']]} eyebrow="Borrador para el piloto" titulo="Aviso de privacidad"
        lead="Borrador académico basado en la Ley Federal de Protección de Datos Personales en Posesión de los Particulares. Debe revisarse con asesoría legal antes de operar comercialmente." />
      <section className="container-x max-w-4xl pb-24">
        <div className="space-y-4">
          {SECCIONES.map(([t, c], i) => (
            <Reveal key={t} delay={i * 0.04}>
              <div className="card grid gap-3 p-7 sm:grid-cols-[48px_1fr]">
                <span className="grid size-10 place-items-center rounded-xl bg-brand-600/10 font-display font-bold text-brand-600 dark:text-brand-300">{i + 1}</span>
                <div className="space-y-3 text-muted [&_b]:text-fg [&_li]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">
                  <h2 className="text-xl font-bold text-fg">{t}</h2>
                  {c}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
