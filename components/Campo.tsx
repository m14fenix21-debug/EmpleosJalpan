import { cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react';

type Props = { id: string; label: ReactNode; hint?: string; error?: string; children: ReactElement<Record<string, unknown>> };

// Campo con etiqueta y mensaje de error accesible (aria-invalid + aria-describedby).
export function Campo({ id, label, hint, error, children }: Props) {
  const control = isValidElement(children)
    ? cloneElement(children, { id, 'aria-invalid': error ? true : undefined, 'aria-describedby': error ? id + '-err' : undefined })
    : children;
  return (
    <div>
      <label htmlFor={id}>{label}{hint && <span className="hint"> ({hint})</span>}</label>
      {control}
      {error && <p className="err" id={id + '-err'}>{error}</p>}
    </div>
  );
}

export type Mensaje = { texto: string; tipo?: 'ok' | 'bad' } | null;

export function Aviso({ msg }: { msg: Mensaje }) {
  return (
    <div aria-live="polite">
      {msg && <div className={'msgbox' + (msg.tipo ? ' ' + msg.tipo : '')}>{msg.texto}</div>}
    </div>
  );
}

// Enfoca el primer campo con error después de validar.
export function enfocarError(errores: Record<string, string>) {
  const id = Object.keys(errores)[0];
  if (id) requestAnimationFrame(() => document.getElementById(id)?.focus());
}
