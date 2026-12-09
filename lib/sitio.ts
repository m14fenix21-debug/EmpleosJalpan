// Datos generales del sitio y de contacto.
export const SITIO = {
  nombre: 'Empleos Jalpan',
  nombreLargo: 'Empleos Jalpan · Personal Listo de Temporada',
  url: 'https://empleos-jalpan.vercel.app',
  whatsapp: '524411155049', // formato internacional para wa.me
  whatsappVisible: '441 115 5049',
  correo: 'm14fenix21@gmail.com',
  ubicacion: 'Jalpan de Serra, Querétaro'
};

export const waLink = (texto?: string) => `https://wa.me/${SITIO.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;

// Menú principal y secundario
export const MENU = [
  ['/negocios', 'Negocios'],
  ['/candidatos', 'Candidatos'],
  ['/como-funciona', 'Cómo funciona'],
  ['/vacantes', 'Vacantes'],
  ['/nosotros', 'Nosotros']
] as const;

export const MENU_EXTRA = [
  ['/preguntas', 'Preguntas frecuentes'],
  ['/contacto', 'Contacto']
] as const;
