'use client';

import { ArrowRight, Check, GraduationCap, HeartHandshake, Loader2, Lock, PhoneCall, Store, UserPlus } from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { useEffect, useState, type FormEvent } from 'react';
import { Acepto, Aviso, Campo, Chips, enfocarError, type Mensaje } from '@/components/Campo';
import { Stagger, StaggerItem, ease } from '@/components/motion';
import PageHeader from '@/components/PageHeader';
import { LOCALIDADES, PUESTOS, TEMPORADAS } from '@/lib/catalogos';
import { db } from '@/lib/db';
import { errorTexto, telValido } from '@/lib/util';

const inicial = { nombre: '', telefono: '', edad: '', localidad: '', experiencia: '', acepta: false, puestos: [] as string[], disponibilidad: [] as string[] };

const PASOS = [
  [UserPlus, 'Te registras', 'Llenas este formulario en dos minutos.'],
  [PhoneCall, 'Te llamamos', 'Confirmamos tus datos, disponibilidad y referencias.'],
  [GraduationCap, 'Tomas el curso', 'Atención al cliente, higiene y servicio, antes de la temporada.'],
  [Store, 'Te recomendamos', 'Los negocios eligen tu ficha y te contactan para entrevista.']
] as const;

const BENEFICIOS = [
  [HeartHandshake, 'Gratis para ti', 'Registro, curso y vinculación sin costo.'],
  [Store, 'Contrato directo', 'El negocio te contrata con sus obligaciones laborales.'],
  [Lock, 'Datos protegidos', 'Los negocios solo ven una ficha anónima.']
] as const;

export default function RegistroForm() {
  const [f, setF] = useState(inicial);
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState<Mensaje>(null);
  const [enviando, setEnviando] = useState(false);
  const [listo, setListo] = useState<string | null>(null);
  const set = <K extends keyof typeof inicial>(k: K, v: (typeof inicial)[K]) => setF(prev => ({ ...prev, [k]: v }));

  // Al llegar desde una vacante (?puesto=…&temporada=…), preseleccionar esas opciones.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const p = q.get('puesto'), t = q.get('temporada');
    setF(prev => ({
      ...prev,
      puestos: p && PUESTOS.includes(p) ? [p] : prev.puestos,
      disponibilidad: t && TEMPORADAS.includes(t) ? [t] : prev.disponibilidad
    }));
  }, []);

  // Progreso del formulario (campos obligatorios completados)
  const progreso = [f.nombre.trim().length >= 2, telValido(f.telefono), f.puestos.length > 0, f.disponibilidad.length > 0, f.acepta].filter(Boolean).length / 5;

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
    setMsg(null);
    try {
      await db.registrarCandidato({
        nombre: f.nombre.trim(), telefono: f.telefono.trim(), edad, localidad: f.localidad.trim() || null,
        puestos: f.puestos, disponibilidad: f.disponibilidad, experiencia: f.experiencia.trim() || null, acepta_privacidad: true
      });
      setListo(f.nombre.trim().split(' ')[0]);
      setF(inicial);
    } catch (ex) {
      setMsg({ tipo: 'bad', texto: `No pudimos completar tu registro: ${errorTexto(ex)}. Intenta de nuevo.` });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <>
      <PageHeader tono="coral" ruta={[['/candidatos', 'Candidatos'], ['/registro', 'Registro']]} eyebrow="Para personas de la región" titulo={<>Trabajo de temporada, <span className="text-gradient">cerca de casa</span></>}
        lead="Regístrate, toma un curso corto de atención al cliente y te recomendamos con negocios de Jalpan en las fechas de más trabajo.">
        <Stagger className="mt-10 grid max-w-3xl gap-3 sm:grid-cols-3">
          {BENEFICIOS.map(([Icono, h, p]) => (
            <StaggerItem key={h} className="flex items-start gap-3 rounded-xl border border-border bg-card/70 p-4 backdrop-blur">
              <Icono size={20} className="mt-0.5 shrink-0 text-coral-500" />
              <div><p className="text-sm font-semibold">{h}</p><p className="text-xs text-muted">{p}</p></div>
            </StaggerItem>
          ))}
        </Stagger>
      </PageHeader>

      <section className="container-x grid items-start gap-10 pb-24 lg:grid-cols-[.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28">
          <h2 className="text-2xl font-bold">Cómo funciona</h2>
          <ol className="relative mt-8 space-y-8 pl-14">
            <span className="absolute top-2 bottom-2 left-[19px] w-0.5 bg-gradient-to-b from-coral-500 via-brand-500 to-brand-600/0" />
            {PASOS.map(([Icono, h, p], i) => (
              <motion.li key={h} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.1, duration: 0.5, ease }} className="relative">
                <span className="absolute top-0 -left-14 grid size-10 place-items-center rounded-xl border border-border bg-card text-coral-500 shadow-sm"><Icono size={18} /></span>
                <p className="text-xs font-semibold text-coral-500">Paso {i + 1}</p>
                <h3 className="font-bold">{h}</h3>
                <p className="mt-0.5 text-sm text-muted">{p}</p>
              </motion.li>
            ))}
          </ol>
        </div>

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15, ease }} className="card overflow-hidden">
          {listo ? (
            <div className="p-10 text-center sm:p-14">
              <svg viewBox="0 0 52 52" className="mx-auto size-24">
                <motion.circle cx="26" cy="26" r="24" fill="none" strokeWidth="3" className="stroke-mint-500" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
                <motion.path d="M15 27l7 7 15-16" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="stroke-mint-500" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.5 }} />
              </svg>
              <h2 className="mt-6 text-3xl font-bold">¡Gracias, {listo}!</h2>
              <p className="mt-3 text-muted">Quedaste registrado(a). Te escribiremos por WhatsApp para confirmar tus datos y avisarte del próximo curso.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <button type="button" className="btn btn-ghost" onClick={() => setListo(null)}>Registrar a otra persona</button>
                <Link href="/" className="btn btn-coral">Volver al inicio <ArrowRight size={16} /></Link>
              </div>
            </div>
          ) : (
            <form noValidate onSubmit={enviar}>
              <div className="h-1.5 bg-bg-soft">
                <motion.div className="h-full bg-gradient-to-r from-coral-500 to-brand-500" animate={{ width: `${progreso * 100}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} />
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-2xl font-bold">Registro</h2>
                  <span className="text-xs font-medium text-muted">{Math.round(progreso * 100)}% completo</span>
                </div>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <Campo id="cn" label="Nombre completo" error={errores.cn} className="sm:col-span-2">
                    <input autoComplete="name" maxLength={120} value={f.nombre} onChange={e => set('nombre', e.target.value)} />
                  </Campo>
                  <Campo id="ct" label="WhatsApp" error={errores.ct}>
                    <input type="tel" inputMode="tel" autoComplete="tel" placeholder="441 123 4567" maxLength={20} value={f.telefono} onChange={e => set('telefono', e.target.value)} />
                  </Campo>
                  <Campo id="ce" label="Edad" hint="opcional" error={errores.ce}>
                    <input type="number" min={16} max={80} inputMode="numeric" value={f.edad} onChange={e => set('edad', e.target.value)} />
                  </Campo>
                  <Campo id="cl" label="Localidad" className="sm:col-span-2">
                    <input list="locs" placeholder="Ej. Jalpan de Serra" maxLength={80} value={f.localidad} onChange={e => set('localidad', e.target.value)} />
                  </Campo>
                  <datalist id="locs">{LOCALIDADES.map(l => <option key={l} value={l} />)}</datalist>
                  <div className="sm:col-span-2"><Chips id="cp" legend="Puestos que te interesan" opciones={PUESTOS} valor={f.puestos} onChange={v => set('puestos', v)} error={errores.cp} /></div>
                  <div className="sm:col-span-2"><Chips id="cd" legend="¿Cuándo puedes trabajar?" opciones={TEMPORADAS} valor={f.disponibilidad} onChange={v => set('disponibilidad', v)} error={errores.cd} /></div>
                  <Campo id="cx" label="Experiencia" hint="opcional" className="sm:col-span-2">
                    <textarea maxLength={1000} placeholder="Ej. 2 temporadas como mesera en un restaurante del centro" value={f.experiencia} onChange={e => set('experiencia', e.target.value)} />
                  </Campo>
                </div>
                <Acepto checked={f.acepta} onChange={v => set('acepta', v)} error={errores.ok}>
                  Acepto el <Link href="/privacidad" target="_blank" className="font-medium text-coral-500 underline">aviso de privacidad</Link> y que me contacten por WhatsApp.
                </Acepto>
                <button className="btn btn-coral mt-7 w-full sm:w-auto" type="submit" disabled={enviando}>
                  {enviando ? <><Loader2 size={17} className="animate-spin" />Enviando…</> : <><Check size={17} />Registrarme</>}
                </button>
                <Aviso msg={msg} />
              </div>
            </form>
          )}
        </motion.div>
      </section>
    </>
  );
}
