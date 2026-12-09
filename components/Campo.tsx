'use client';

import clsx from 'clsx';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react';

type Props = { id: string; label: ReactNode; hint?: string; error?: string; className?: string; children: ReactElement<Record<string, unknown>> };

// Campo con etiqueta y mensaje de error accesible (aria-invalid + aria-describedby).
export function Campo({ id, label, hint, error, className, children }: Props) {
  const control = isValidElement(children)
    ? cloneElement(children, {
        id,
        className: clsx('field', children.props.className as string | undefined),
        'aria-invalid': error ? true : undefined,
        'aria-describedby': error ? id + '-err' : undefined
      })
    : children;
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">{label}{hint && <span className="font-normal text-muted"> · {hint}</span>}</label>
      {control}
      <ErrorCampo id={id} error={error} />
    </div>
  );
}

export function ErrorCampo({ id, error }: { id: string; error?: string }) {
  return (
    <AnimatePresence>
      {error && (
        <motion.p id={id + '-err'} className="field-error flex items-center gap-1.5" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0, x: [0, -4, 4, -2, 0] }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
          <AlertCircle size={14} />{error}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export type Mensaje = { texto: string; tipo?: 'ok' | 'bad' } | null;

export function Aviso({ msg }: { msg: Mensaje }) {
  return (
    <div aria-live="polite">
      <AnimatePresence mode="wait">
        {msg && (
          <motion.div key={msg.texto} initial={{ opacity: 0, y: 8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }}
            className={clsx('mt-5 flex gap-3 rounded-xl border p-4 text-[15px]',
              msg.tipo === 'ok' ? 'border-mint-500/40 bg-mint-500/10' : msg.tipo === 'bad' ? 'border-coral-500/40 bg-coral-500/10' : 'border-brand-500/30 bg-brand-500/10')}>
            {msg.tipo === 'bad' ? <AlertCircle size={20} className="shrink-0 text-coral-500" /> : <CheckCircle2 size={20} className="shrink-0 text-mint-500" />}
            <span>{msg.texto}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Casilla de aceptación con estilo propio. */
export function Acepto({ checked, onChange, error, children }: { checked: boolean; onChange: (v: boolean) => void; error?: string; children: ReactNode }) {
  return (
    <div className="mt-6">
      <label className="flex cursor-pointer items-start gap-3 text-sm">
        <input id="ok" type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)}
          aria-invalid={error ? true : undefined} aria-describedby={error ? 'ok-err' : undefined}
          className="mt-0.5 size-5 shrink-0 cursor-pointer rounded accent-brand-600" />
        <span className="text-muted">{children}</span>
      </label>
      <ErrorCampo id="ok" error={error} />
    </div>
  );
}

/** Grupo de opciones tipo "chip" (selección múltiple). */
export function Chips({ id, legend, opciones, valor, onChange, error }: { id: string; legend: string; opciones: string[]; valor: string[]; onChange: (v: string[]) => void; error?: string }) {
  return (
    <fieldset aria-describedby={error ? id + '-err' : undefined}>
      <legend className="field-label">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {opciones.map((o, i) => {
          const on = valor.includes(o);
          return (
            <label key={o} className="relative">
              <input id={i === 0 ? id : undefined} type="checkbox" className="peer sr-only" checked={on} onChange={e => onChange(e.target.checked ? [...valor, o] : valor.filter(x => x !== o))} />
              <motion.span whileTap={{ scale: 0.94 }} layout
                className={clsx('inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors peer-focus-visible:ring-4 peer-focus-visible:ring-coral-500/30',
                  on ? 'border-brand-600 bg-brand-600 text-white shadow-md shadow-brand-600/25' : 'border-border bg-bg hover:border-brand-400')}>
                <AnimatePresence initial={false}>
                  {on && <motion.span initial={{ width: 0, opacity: 0 }} animate={{ width: 'auto', opacity: 1 }} exit={{ width: 0, opacity: 0 }} className="overflow-hidden">✓</motion.span>}
                </AnimatePresence>
                {o}
              </motion.span>
            </label>
          );
        })}
      </div>
      <ErrorCampo id={id} error={error} />
    </fieldset>
  );
}

// Enfoca el primer campo con error después de validar.
export function enfocarError(errores: Record<string, string>) {
  const id = Object.keys(errores)[0];
  if (id) requestAnimationFrame(() => document.getElementById(id)?.focus());
}
