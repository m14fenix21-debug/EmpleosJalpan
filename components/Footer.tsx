import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="band deep">
      <div className="wrap">
        <p>
          <b style={{ color: '#fff' }}>Empleos Jalpan · Personal Listo de Temporada</b>
          <br />
          Proyecto integrador · Desarrollo de Nuevos Productos · UTSJR, Jalpan de Serra, Querétaro · 2026.
        </p>
        <div className="foot-links">
          <Link href="/solicitar">Solicitar personal</Link>
          <Link href="/registro">Registro de candidatos</Link>
          <Link href="/privacidad">Aviso de privacidad</Link>
          <Link href="/admin">Administración</Link>
        </div>
        <p className="note">Prototipo académico en fase de prueba: el servicio aún no opera comercialmente.</p>
      </div>
    </footer>
  );
}
