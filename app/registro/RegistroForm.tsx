'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { Aviso, Campo, enfocarError, type Mensaje } from '@/components/Campo';
import { LOCALIDADES, PUESTOS, TEMPORADAS } from '@/lib/catalogos';
import { db } from '@/lib/db';
import { errorTexto, telValido } from '@/lib/util';

const inicial = { nombre: '', telefono: '', edad: '', localidad: '', experiencia: '', acepta: false, puestos: [] as string[], disponibilidad: [] as string[] };

function Chips({ id, legend, opciones, valor, onChange, error }: { id: string; legend: string; opciones: string[]; valor: string[]; onChange: (v: string[]) => void; error?: string }) {
  return (
    <fieldset aria-describedby={error ? id + '-err' : undefined}>
      <legend className="lbl">{legend}</legend>
      <div className="chips">
        {opciones.map((o, i) => (
          <label className="chip" key={o}>
            <input id={i === 0 ? id : undefined} type="checkbox" checked={valor.includes(o)} onChange={e => onChange(e.target.checked ? [...valor, o] : valor.filter(x => x !== o))} />
            <span>{o}</span>
          </label>
        ))}
      </div>
      {error && <p className="err" id={id + '-err'}>{error}</p>}
    </fieldset>
  );
}

export default function RegistroForm() {
  const [f, setF] = useState(inicial);
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState<Mensaje>(null);
  const [enviando, setEnviando] = useState(false);
  const set = <K extends keyof typeof inicial>(k: K, v: (typeof inicial)[K]) => setF(prev => ({ ...prev, [k]: v }));

  async function enviar(e: FormEvent) {
    e.preventDefault();
    const edad = f.edad ? parseInt(f.edad) : null;
    const err: Record<string, string> = {};
    if (f.nombre.trim().length < 2) err.cn = 'Escribe tu nombre.';
    if (!telValido(f.telefono)) err.ct = 'Escribe un WhatsApp de 10 dígitos.';
    if (edad !== null && !(edad >= 16 && edad <= 80)) err.ce = 'La edad debe estar entre 16 y 80 años.';
    if (!f.puestos.length) err.cp = 'Elige al menos un puesto.';
    if (!f.disponibilidad.length) err.cd = 'Elige al menos una temporada.';
    if (!f.acepta) err.ok = 'Para registrarte debes aceptar el aviso de privacidad.';
    setErrores(err);
    if (Object.keys(err).length) return enfocarError(err);

    setEnviando(true);
    try {
      await db.registrarCandidato({
        nombre: f.nombre.trim(), telefono: f.telefono.trim(), edad, localidad: f.localidad.trim() || null,
        puestos: f.puestos, disponibilidad: f.disponibilidad, experiencia: f.experiencia.trim() || null, acepta_privacidad: true
      });
      const nombre = f.nombre.trim().split(' ')[0];
      setF(inicial);
      setMsg({ tipo: 'ok', texto: `¡Gracias, ${nombre}! Quedaste registrado(a). Te escribiremos por WhatsApp para confirmar tus datos y avisarte del próximo curso.` });
    } catch (ex) {
      setMsg({ tipo: 'bad', texto: `No pudimos completar tu registro: ${errorTexto(ex)}. Intenta de nuevo.` });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form className="panel" noValidate onSubmit={enviar}>
      <h2 className="h2sm">Registro</h2>
      <Campo id="cn" label="Nombre completo" error={errores.cn}>
        <input autoComplete="name" maxLength={120} value={f.nombre} onChange={e => set('nombre', e.target.value)} />
      </Campo>
      <div className="inline">
        <Campo id="ct" label="WhatsApp" error={errores.ct}>
          <input type="tel" inputMode="tel" autoComplete="tel" placeholder="441 123 4567" maxLength={20} value={f.telefono} onChange={e => set('telefono', e.target.value)} />
        </Campo>
        <Campo id="ce" label="Edad" error={errores.ce}>
          <input type="number" min={16} max={80} inputMode="numeric" value={f.edad} onChange={e => set('edad', e.target.value)} />
        </Campo>
      </div>
      <Campo id="cl" label="Localidad">
        <input list="locs" placeholder="Ej. Jalpan de Serra" maxLength={80} value={f.localidad} onChange={e => set('localidad', e.target.value)} />
      </Campo>
      <datalist id="locs">{LOCALIDADES.map(l => <option key={l} value={l} />)}</datalist>
      <Chips id="cp" legend="Puestos que te interesan" opciones={PUESTOS} valor={f.puestos} onChange={v => set('puestos', v)} error={errores.cp} />
      <Chips id="cd" legend="¿Cuándo puedes trabajar?" opciones={TEMPORADAS} valor={f.disponibilidad} onChange={v => set('disponibilidad', v)} error={errores.cd} />
      <Campo id="cx" label="Experiencia" hint="opcional: dónde has trabajado y cuánto tiempo">
        <textarea maxLength={1000} placeholder="Ej. 2 temporadas como mesera en un restaurante del centro" value={f.experiencia} onChange={e => set('experiencia', e.target.value)} />
      </Campo>
      <label className="check-row">
        <input id="ok" type="checkbox" checked={f.acepta} onChange={e => set('acepta', e.target.checked)} aria-invalid={errores.ok ? true : undefined} aria-describedby={errores.ok ? 'ok-err' : undefined} />
        <span>Acepto el <Link href="/privacidad" target="_blank">aviso de privacidad</Link> y que me contacten por WhatsApp.</span>
      </label>
      {errores.ok && <p className="err" id="ok-err">{errores.ok}</p>}
      <div className="btns">
        <button className="btn coral" type="submit" disabled={enviando}>{enviando ? 'Enviando…' : 'Registrarme'}</button>
      </div>
      <Aviso msg={msg} />
    </form>
  );
}
