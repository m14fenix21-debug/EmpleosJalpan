'use client';

import clsx from 'clsx';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { modo } from '@/lib/db';

import { MENU, MENU_EXTRA } from '@/lib/sitio';

const LINKS = MENU;
const LINKS_MOVIL = [['/', 'Inicio'], ...MENU, ...MENU_EXTRA] as const;

/** Logo: una "j" de Jalpan cuyo punto es un sol coral (la temporada). */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" className={clsx('size-8 shrink-0', className)} aria-hidden="true">
      <defs>
        <linearGradient id="logo-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3B66BD" />
          <stop offset="1" stopColor="#0A1228" />
        </linearGradient>
      </defs>
      <rect width="512" height="512" rx="116" fill="url(#logo-bg)" />
      <circle cx="290" cy="138" r="74" fill="#E8603C" opacity=".22" />
      <circle cx="290" cy="138" r="46" fill="#E8603C" />
      <path d="M290 240 V340 Q290 412 218 412 Q178 412 154 388" fill="none" stroke="#fff" strokeWidth="64" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TemaToggle() {
  const [oscuro, setOscuro] = useState<boolean | null>(null);
  useEffect(() => { setOscuro(document.documentElement.dataset.theme === 'dark'); }, []);
  const cambiar = () => {
    const nuevo = oscuro ? 'light' : 'dark';
    document.documentElement.dataset.theme = nuevo;
    localStorage.setItem('ej_tema', nuevo);
    setOscuro(!oscuro);
  };
  return (
    <button type="button" onClick={cambiar} aria-label={oscuro ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
      className="relative grid size-9 cursor-pointer place-items-center overflow-hidden rounded-lg border border-border bg-card/60 text-fg transition hover:border-brand-400">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={oscuro ? 'luna' : 'sol'} initial={{ y: -18, opacity: 0, rotate: -90 }} animate={{ y: 0, opacity: 1, rotate: 0 }} exit={{ y: 18, opacity: 0, rotate: 90 }} transition={{ duration: 0.25 }}>
          {oscuro ? <Moon size={16} /> : <Sun size={16} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export default function Nav() {
  const path = usePathname();
  const [abierto, setAbierto] = useState(false);
  const [compacto, setCompacto] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', y => setCompacto(y > 24));
  useEffect(() => { setAbierto(false); }, [path]);

  // Las páginas de acción cuentan como parte de su sección (Solicitar → Negocios, Registro → Candidatos).
  const seccion = path.startsWith('/solicitar') ? '/negocios' : path.startsWith('/registro') ? '/candidatos' : path;
  const activo = (href: string) => (href === '/' ? path === '/' : seccion.startsWith(href));

  return (
    <>
      {modo === 'demo' && (
        <div className="relative z-50 bg-coral-500 px-4 py-1.5 text-center text-xs font-medium text-white">
          Modo demostración: la base de datos aún no está conectada; los datos se guardan solo en este navegador.
        </div>
      )}
      <header className="sticky top-0 z-40 -mb-[76px] px-3 pt-3 sm:px-5">
        <motion.nav
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={clsx(
            'mx-auto flex max-w-6xl items-center gap-3 rounded-2xl border px-3 transition-all duration-300 sm:px-4',
            compacto ? 'h-14 border-border bg-card/75 shadow-lg shadow-black/5 backdrop-blur-xl' : 'h-16 border-transparent bg-card/40 backdrop-blur-md'
          )}
        >
          <Link href="/" className="flex items-center gap-2.5 font-display text-[17px] font-bold">
            <Logo />
            <span>Empleos <span className="text-coral-500">Jalpan</span></span>
          </Link>

          <div className="ml-auto hidden items-center gap-0.5 lg:flex">
            {LINKS.map(([href, texto]) => (
              <Link key={href} href={href} aria-current={activo(href) ? 'page' : undefined}
                className={clsx('relative rounded-lg px-3 py-2 text-sm font-medium transition-colors', activo(href) ? 'text-fg' : 'text-muted hover:text-fg')}>
                {activo(href) && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-lg bg-bg-soft" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                {texto}
              </Link>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-2 lg:ml-2">
            <TemaToggle />
            <Link href="/solicitar" className="btn btn-primary btn-sm hidden sm:inline-flex">Solicitar personal</Link>
            <button type="button" className="grid size-9 cursor-pointer place-items-center rounded-lg border border-border bg-card/60 lg:hidden"
              aria-expanded={abierto} aria-controls="menu-movil" aria-label="Menú" onClick={() => setAbierto(a => !a)}>
              {abierto ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </motion.nav>

        <AnimatePresence>
          {abierto && (
            <motion.div id="menu-movil" initial={{ opacity: 0, y: -10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }} className="card mx-auto mt-2 max-h-[calc(100dvh-110px)] max-w-6xl overflow-y-auto p-2 lg:hidden">
              {LINKS_MOVIL.map(([href, texto], i) => (
                <motion.div key={href} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}>
                  <Link href={href} aria-current={activo(href) ? 'page' : undefined} className={clsx('block rounded-lg px-4 py-3 font-medium', activo(href) ? 'bg-bg-soft text-fg' : 'text-muted hover:bg-bg-soft hover:text-fg')} onClick={() => setAbierto(false)}>
                    {texto}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-border p-2 pt-3">
                <Link href="/solicitar" className="btn btn-primary btn-sm" onClick={() => setAbierto(false)}>Solicitar personal</Link>
                <Link href="/registro" className="btn btn-coral btn-sm" onClick={() => setAbierto(false)}>Busco trabajo</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
