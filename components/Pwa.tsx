'use client';

import { Download, Plus, RefreshCw, Share, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Logo } from './Nav';

type EventoInstalar = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> };

const CLAVE = 'ej_pwa_descartado';

export default function Pwa() {
  const [evento, setEvento] = useState<EventoInstalar | null>(null);
  const [ios, setIos] = useState(false);
  const [visible, setVisible] = useState(false);
  const [nueva, setNueva] = useState<ServiceWorker | null>(null);

  useEffect(() => {
    // Registrar el service worker (solo en producción, para no interferir con el desarrollo).
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker.register('/sw.js', { scope: '/', updateViaCache: 'none' }).then(reg => {
        reg.addEventListener('updatefound', () => {
          const sw = reg.installing;
          sw?.addEventListener('statechange', () => {
            if (sw.state === 'installed' && navigator.serviceWorker.controller) setNueva(sw);
          });
        });
      }).catch(() => {});
      let recargado = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => { if (!recargado) { recargado = true; location.reload(); } });
    }

    const instalada = matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone;
    const descartado = Number(localStorage.getItem(CLAVE) || 0) > Date.now() - 7 * 864e5;
    if (instalada || descartado) return;

    const esIos = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    let t: ReturnType<typeof setTimeout>;
    if (esIos) { setIos(true); t = setTimeout(() => setVisible(true), 6000); }

    const antes = (e: Event) => { e.preventDefault(); setEvento(e as EventoInstalar); t = setTimeout(() => setVisible(true), 4000); };
    const hecha = () => { setVisible(false); setEvento(null); };
    window.addEventListener('beforeinstallprompt', antes);
    window.addEventListener('appinstalled', hecha);
    return () => { clearTimeout(t); window.removeEventListener('beforeinstallprompt', antes); window.removeEventListener('appinstalled', hecha); };
  }, []);

  const cerrar = () => { localStorage.setItem(CLAVE, String(Date.now())); setVisible(false); };
  const instalar = async () => {
    if (!evento) return;
    await evento.prompt();
    const { outcome } = await evento.userChoice;
    if (outcome === 'dismissed') cerrar(); else setVisible(false);
    setEvento(null);
  };

  return (
    <div className="pointer-events-none fixed inset-x-3 bottom-3 z-50 flex flex-col items-center gap-3 sm:inset-x-auto sm:right-5 sm:bottom-5 sm:items-end">
      <AnimatePresence>
        {nueva && (
          <motion.div key="nueva" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            className="card pointer-events-auto flex w-full max-w-sm items-center gap-3 p-3 pl-4">
            <RefreshCw size={18} className="shrink-0 text-brand-500" />
            <p className="flex-1 text-sm">Hay una versión nueva disponible.</p>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => nueva.postMessage('SKIP_WAITING')}>Actualizar</button>
          </motion.div>
        )}
        {visible && (evento || ios) && (
          <motion.div key="instalar" role="dialog" aria-labelledby="pwa-t"
            initial={{ opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="card pointer-events-auto relative w-full max-w-sm overflow-hidden p-5">
            <div className="animate-aurora pointer-events-none absolute -top-12 -right-12 size-40 rounded-full bg-coral-500/20 blur-2xl" />
            <button type="button" aria-label="Cerrar" onClick={cerrar} className="absolute top-3 right-3 grid size-8 cursor-pointer place-items-center rounded-lg text-muted hover:bg-bg-soft"><X size={16} /></button>
            <div className="relative flex items-start gap-4 pr-6">
              <Logo className="size-12 rounded-xl shadow-lg" />
              <div>
                <p id="pwa-t" className="font-display font-bold">Instala Empleos Jalpan</p>
                <p className="mt-0.5 text-sm text-muted">Ábrela desde tu pantalla de inicio, como una app, y consúltala aunque tengas poca señal.</p>
              </div>
            </div>
            {evento ? (
              <button type="button" onClick={instalar} className="btn btn-primary relative mt-4 w-full"><Download size={17} />Instalar app</button>
            ) : (
              <p className="relative mt-4 flex flex-wrap items-center gap-1.5 rounded-xl bg-bg-soft p-3 text-sm">
                Toca <Share size={15} className="text-brand-500" aria-label="Compartir" /> <b>Compartir</b> y luego <Plus size={15} className="text-brand-500" aria-hidden="true" /> <b>Agregar a inicio</b>.
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
