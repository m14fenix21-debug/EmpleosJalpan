import Link from 'next/link';
import Cifras from '@/components/Cifras';

const dificultad: [string, number, boolean?][] = [
  ['Las personas no tienen experiencia', 4, true],
  ['Hay pocas personas interesadas', 3],
  ['No son confiables o no se quedan', 2],
  ['Tarda mucho en encontrar a alguien', 1]
];
const consecuencia: [string, number, boolean?][] = [
  ['El dueño o su familia cubrieron el trabajo', 4, true],
  ['Atendió a menos clientes', 3, true],
  ['Perdió ventas', 2, true],
  ['No pasó nada importante', 1]
];
const pasos = [
  ['Solicitas', 'En línea o por WhatsApp: puesto, fechas, horario y lo que necesitas.'],
  ['Recibes fichas', 'Candidatos de la región con curso previo y referencias verificadas.'],
  ['Eliges y contratas', 'Entrevistas y contratas directamente a la persona que prefieras.'],
  ['Pagas si funciona', 'Al cumplirse la primera semana. Si la persona falla, recibes un reemplazo.']
];
const competencia = [
  ['Recomendación y grupos de Facebook o WhatsApp', 'Gratis', 'No garantiza experiencia ni compromiso'],
  ['Servicio Nacional de Empleo', 'Gratis', 'No capacita para la temporada ni da garantía'],
  ['Bolsas en línea (OCC, Computrabajo)', 'OCC desde $1,599 + IVA por vacante; Computrabajo básico gratis', 'No preparan ni verifican a candidatos locales'],
  ['Agencias de reclutamiento', 'Tarifa fija o porcentaje del salario mensual', 'Lejos de Jalpan y sin enfoque en temporada']
];
const linea: [string, string, string, boolean?][] = [
  ['Oct. 2026', 'Gate 0 y cuadernillo U2', 'La falta de personal en temporada obtuvo el puntaje más alto en la priorización.'],
  ['Nov. 2026', 'Diagnóstico a 10 negocios', 'Cuestionario en Google Forms: el problema es la falta de experiencia e interés.'],
  ['Nov. 2026', 'Design Thinking', 'Mapa de empatía, POV, 15 ideas y matriz F13: esta alternativa obtuvo 3.90 de 5.'],
  ['Dic. 2026', 'Propuesta comercial y plataforma', 'Modelo de negocio, precio condicionado, estrategia y esta plataforma de prueba con registro real.'],
  ['Dic. 2026 – feb. 2027', 'Validación pendiente', 'Entrevistas a candidatos, prueba con negocios, costos y requisitos legales.', true],
  ['Mar. 2027', 'Piloto', 'Pocos negocios en Semana Santa de 2027, si la validación lo respalda.', true]
];
const faq = [
  ['¿Quién contrata a la persona?', 'El negocio, directamente. Nosotros reclutamos, capacitamos y preseleccionamos; la relación laboral y sus obligaciones son entre el negocio y la persona.'],
  ['¿Cuánto cuesta y cuándo se paga?', 'Una cuota por persona colocada, en un rango preliminar de 3 a 5 días de salario mínimo. Se paga solo cuando la persona cumple su primera semana. No hay anticipo.'],
  ['¿Qué pasa si la persona no se presenta o renuncia?', 'Te enviamos un reemplazo sin costo adicional dentro de la misma temporada.'],
  ['¿Le cuesta algo a quien busca trabajo?', 'No. El registro, el curso y la vinculación son gratuitos para las personas candidatas.'],
  ['¿Qué datos ven los negocios?', 'Antes de elegir, solo una ficha anónima: puesto, disponibilidad, experiencia y referencias verificadas. Nombre y teléfono se comparten únicamente con la autorización de la persona.']
];
const equipo = ['Felix Salvador Gracia Cruz', 'Cynthia Otero Olvera', 'Alexander Landaverde Paramo', 'Cristian Jesus Gonzalez Tavera'];

function Barras({ filas }: { filas: [string, number, boolean?][] }) {
  return filas.map(([t, v, hi]) => (
    <div className="row" key={t}>
      <span className="lab">{t}</span>
      <span className="val">{v} de 10</span>
      <div className="track"><div className={'fill' + (hi ? ' hi' : '')} style={{ width: `${v * 10}%` }} /></div>
    </div>
  ));
}

export default function Inicio() {
  return (
    <>
      <header className="band" id="inicio">
        <div className="wrap hero">
          <div>
            <p className="eyebrow">Jalpan de Serra · Sierra Gorda de Querétaro</p>
            <h1>Personal preparado para la temporada alta</h1>
            <p className="lead">Reclutamos a personas de la región, les damos un curso corto antes de la temporada y te enviamos fichas de candidatos verificados. Pagas solo cuando la persona cumple su primera semana; si falla, te enviamos un reemplazo.</p>
            <div className="btns">
              <Link className="btn pri" href="/solicitar">Solicitar personal</Link>
              <Link className="btn sec" href="/registro">Busco trabajo de temporada</Link>
            </div>
            <div className="facts">
              <div className="fact"><b>9 de 10</b><span>negocios tuvieron consecuencias al faltarles personal</span></div>
              <div className="fact"><b>7 de 10</b><span>necesitan más personal en Semana Santa, puentes o diciembre</span></div>
              <div className="fact"><b>$0</b><span>de anticipo: pagas solo si la persona se queda</span></div>
            </div>
          </div>
          <div className="phone" role="img" aria-label="Ejemplo de solicitud por WhatsApp: un negocio pide 2 meseros y recibe fichas de candidatos">
            <div className="screen">
              <div className="chat-top"><i />Empleos Jalpan</div>
              <div className="chat">
                <div className="msg me">Hola, necesito 2 meseros para Semana Santa, de 8:00 a 16:00.</div>
                <div className="msg">¡Claro! Te comparto 3 candidatos con curso de atención al cliente:</div>
                <div className="mini"><b>Ficha C-12 · Mesera</b><small>2 temporadas en restaurante · 2 referencias verificadas</small></div>
                <div className="mini"><b>Ficha C-31 · Mesero</b><small>Curso completado · disponible fines de semana</small></div>
                <div className="msg">Pagas cuando cumplan su primera semana. Si alguno falla, te enviamos reemplazo.</div>
              </div>
            </div>
          </div>
        </div>
        <div className="wrap"><Cifras /></div>
      </header>

      <section className="band tint" id="problema">
        <div className="wrap">
          <h2>A los negocios no les falta gente: les falta gente preparada</h2>
          <p className="lead">Resultados del cuestionario aplicado a 10 negocios de Jalpan de Serra del 17 al 23 de noviembre de 2026. Contratan rápido (7 de 10 en menos de una semana), pero los candidatos llegan sin experiencia o sin interés.</p>
          <div className="stats">
            <div className="bars"><h3>Principal dificultad para encontrar personal</h3><Barras filas={dificultad} /></div>
            <div className="bars"><h3>Qué pasó la última vez que faltó personal</h3><Barras filas={consecuencia} /></div>
          </div>
          <p className="note">Además, 8 de 10 negocios han pagado alguna vez por conseguir personal, pero a 5 de esos 8 no les fue bien.</p>
        </div>
      </section>

      <section className="band" id="como">
        <div className="wrap">
          <h2>Cómo funciona</h2>
          <p className="lead">El negocio contrata directamente a la persona; nosotros reclutamos, capacitamos, preseleccionamos y damos seguimiento.</p>
          <div className="route">
            {pasos.map(([h, p], i) => (
              <div className="st" key={h}><div className="n">{i + 1}</div><h3>{h}</h3><p>{p}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="band tint" id="caminos">
        <div className="wrap">
          <h2>¿Qué necesitas?</h2>
          <div className="paths">
            <article className="path">
              <p className="eyebrow" style={{ color: 'var(--blue)' }}>Para negocios</p>
              <h3>Necesito personal para la temporada</h3>
              <p className="soft">Restaurantes, hoteles, comercios y servicios turísticos. Calcula el costo, revisa fichas anónimas y envía tu solicitud en dos minutos.</p>
              <Link className="btn pri" href="/solicitar">Solicitar personal</Link>
            </article>
            <article className="path alt">
              <p className="eyebrow">Para personas de la región</p>
              <h3>Busco trabajo de temporada</h3>
              <p className="soft">Regístrate gratis, toma el curso de atención al cliente y te recomendamos con negocios de Jalpan en las fechas de más trabajo.</p>
              <Link className="btn coral" href="/registro">Registrarme</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="band" id="competencia">
        <div className="wrap">
          <h2>Lo que existe resuelve solo una parte</h2>
          <div className="scroll">
            <table>
              <thead><tr><th scope="col">Alternativa</th><th scope="col">Costo para el negocio</th><th scope="col">Lo que no resuelve</th></tr></thead>
              <tbody>
                {competencia.map(r => <tr key={r[0]}>{r.map(c => <td key={c}>{c}</td>)}</tr>)}
                <tr className="ours"><td>Empleos Jalpan · Personal Listo de Temporada</td><td>Cuota por colocación, solo si la persona se queda</td><td>Curso previo, garantía y enfoque en temporada</td></tr>
              </tbody>
            </table>
          </div>
          <p className="note">Fuentes: OCC (s.f.), precios para empresas; Betterteam (s.f.); STPS (2018); Factorial (s.f.).</p>
        </div>
      </section>

      <section className="band tint" id="proyecto">
        <div className="wrap two">
          <div>
            <h2>Del diagnóstico a la propuesta</h2>
            <p className="lead">Así llegamos a esta idea en la materia Desarrollo de Nuevos Productos, y lo que falta antes del piloto.</p>
            <div className="time">
              {linea.map(([w, h, p, pend]) => (
                <div className={'ev' + (pend ? ' pend' : '')} key={h}><div className="when">{w}</div><h3>{h}</h3><p>{p}</p></div>
              ))}
            </div>
          </div>
          <div className="panel">
            <h3>Lo que todavía debemos validar</h3>
            <ul className="check">
              <li>Que haya candidatos disponibles en temporada y que acepten el curso.</li>
              <li>Que los negocios acepten la tarifa y las condiciones de la garantía.</li>
              <li>El costo real de reclutar, capacitar, sustituir y dar seguimiento.</li>
              <li>La autorización y registro ante la STPS como agencia de colocación y el aviso de privacidad.</li>
            </ul>
            <p className="note">Decisión del equipo: continuar con un piloto pequeño en la Semana Santa de 2027, solo si las entrevistas y la prueba con usuarios lo respaldan.</p>
          </div>
        </div>
      </section>

      <section className="band" id="preguntas">
        <div className="wrap narrow">
          <h2>Preguntas frecuentes</h2>
          <div style={{ marginTop: 20 }}>
            {faq.map(([q, a]) => (
              <details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
            <p className="note">Consulta el <Link href="/privacidad">aviso de privacidad</Link>.</p>
          </div>
        </div>
      </section>

      <section className="band deep" id="equipo">
        <div className="wrap">
          <h2>Equipo</h2>
          <div className="team">
            {equipo.map(n => <div className="mem" key={n}><b>{n}</b><span>Licenciatura en Negocios y Mercadotecnia</span></div>)}
          </div>
          <p style={{ marginTop: 24 }}>Prof. Edgardo López Hernández · Diciembre de 2026.</p>
        </div>
      </section>
    </>
  );
}
