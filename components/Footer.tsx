import { ArrowUpRight, MapPin } from 'lucide-react';
import Link from 'next/link';
import { Logo } from './Nav';

const cols = [
  ['Servicio', [['/solicitar', 'Solicitar personal'], ['/registro', 'Busco trabajo'], ['/#como', 'Cómo funciona'], ['/#preguntas', 'Preguntas frecuentes']]],
  ['Proyecto', [['/#proyecto', 'Del diagnóstico al piloto'], ['/#equipo', 'Equipo'], ['/privacidad', 'Aviso de privacidad'], ['/admin', 'Administración']]]
] as const;

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy text-slate-300">
      <div className="bg-grid mask-fade pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5 font-display text-lg font-bold text-white">
            <Logo /> Empleos <span className="text-coral-400">Jalpan</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
            Personal Listo de Temporada. Reclutamos, capacitamos y vinculamos a personas de la región con negocios de la Sierra Gorda.
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm text-slate-400"><MapPin size={15} className="text-coral-400" /> Jalpan de Serra, Querétaro</p>
        </div>
        {cols.map(([t, links]) => (
          <div key={t}>
            <h3 className="text-sm font-semibold text-white">{t}</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {links.map(([href, texto]) => (
                <li key={href}>
                  <Link href={href} className="group inline-flex items-center gap-1 text-slate-400 transition hover:text-white">
                    {texto}<ArrowUpRight size={13} className="opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-slate-500 sm:flex-row sm:justify-between">
          <p>Proyecto integrador · Desarrollo de Nuevos Productos · UTSJR · 2026</p>
          <p>Prototipo académico en fase de prueba: el servicio aún no opera comercialmente.</p>
        </div>
      </div>
    </footer>
  );
}
