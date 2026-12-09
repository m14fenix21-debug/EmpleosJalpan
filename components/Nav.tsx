'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { modo } from '@/lib/db';

const LINKS = [
  ['/', 'Inicio'],
  ['/solicitar', 'Solicitar personal'],
  ['/registro', 'Busco trabajo'],
  ['/#preguntas', 'Preguntas']
] as const;

export default function Nav() {
  const path = usePathname();
  const [abierto, setAbierto] = useState(false);

  const cambiarTema = () => {
    const root = document.documentElement;
    const oscuro = matchMedia('(prefers-color-scheme: dark)').matches;
    const actual = root.dataset.theme || (oscuro ? 'dark' : 'light');
    const nuevo = actual === 'dark' ? 'light' : 'dark';
    root.dataset.theme = nuevo;
    localStorage.setItem('ej_tema', nuevo);
  };

  return (
    <>
      <nav className="top">
        <div className="wrap">
          <Link className="brand" href="/"><span className="dot" />Empleos Jalpan</Link>
          <button className="menu" type="button" aria-expanded={abierto} aria-controls="links" onClick={() => setAbierto(a => !a)}>Menú</button>
          <div className={'links' + (abierto ? ' open' : '')} id="links">
            {LINKS.map(([href, texto]) => (
              <Link key={href} href={href} aria-current={href === path ? 'page' : undefined} onClick={() => setAbierto(false)}>{texto}</Link>
            ))}
            <button className="theme" type="button" aria-label="Cambiar tema claro u oscuro" title="Tema" onClick={cambiarTema}>◐</button>
          </div>
        </div>
      </nav>
      {modo === 'demo' && (
        <div className="demo-bar">Modo demostración: la base de datos aún no está conectada, los datos se guardan solo en este navegador.</div>
      )}
    </>
  );
}
