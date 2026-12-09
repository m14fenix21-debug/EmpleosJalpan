export const fmt = (v: number) => '$' + Math.round(v).toLocaleString('es-MX');

export const fecha = (iso: string | null | undefined) =>
  iso ? new Date(iso).toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';

export const soloDigitos = (s: string) => String(s || '').replace(/\D/g, '');

export const telValido = (s: string) => {
  const d = soloDigitos(s);
  return d.length === 10 || (d.length === 12 && d.startsWith('52'));
};

export const whatsapp = (tel: string) => {
  let d = soloDigitos(tel);
  if (d.length === 10) d = '52' + d;
  return `https://wa.me/${d}`;
};

export const errorTexto = (e: unknown) => (e instanceof Error ? e.message : String(e));
