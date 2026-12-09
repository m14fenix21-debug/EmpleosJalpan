import Link from 'next/link';

export default function NoEncontrado() {
  return (
    <section className="band">
      <div className="wrap narrow">
        <p className="eyebrow">Error 404</p>
        <h1>Esta página no existe</h1>
        <p className="lead">Puede que el enlace esté mal escrito o que la página se haya movido.</p>
        <div className="btns"><Link className="btn pri" href="/">Volver al inicio</Link></div>
      </div>
    </section>
  );
}
