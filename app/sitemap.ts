import type { MetadataRoute } from 'next';
import { SITIO } from '@/lib/sitio';

const RUTAS: [string, number, MetadataRoute.Sitemap[number]['changeFrequency']][] = [
  ['/', 1, 'weekly'],
  ['/negocios', 0.9, 'monthly'],
  ['/candidatos', 0.9, 'monthly'],
  ['/solicitar', 0.9, 'monthly'],
  ['/registro', 0.9, 'monthly'],
  ['/vacantes', 0.8, 'daily'],
  ['/como-funciona', 0.7, 'monthly'],
  ['/nosotros', 0.6, 'monthly'],
  ['/preguntas', 0.6, 'monthly'],
  ['/contacto', 0.6, 'yearly'],
  ['/privacidad', 0.3, 'yearly']
];

export default function sitemap(): MetadataRoute.Sitemap {
  return RUTAS.map(([ruta, priority, changeFrequency]) => ({ url: SITIO.url + ruta, lastModified: new Date(), changeFrequency, priority }));
}
