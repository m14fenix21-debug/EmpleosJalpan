import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Empleos Jalpan · Personal Listo de Temporada',
    short_name: 'Empleos Jalpan',
    description: 'Personal capacitado para la temporada alta en Jalpan de Serra. Pagas solo si la persona cumple su primera semana.',
    lang: 'es-MX',
    dir: 'ltr',
    start_url: '/?source=pwa',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#070d1f',
    theme_color: '#2f5597',
    categories: ['business', 'productivity'],
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      { src: '/icons/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }
    ],
    shortcuts: [
      { name: 'Solicitar personal', short_name: 'Solicitar', url: '/solicitar', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
      { name: 'Busco trabajo', short_name: 'Registro', url: '/registro', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
      { name: 'Administración', short_name: 'Admin', url: '/admin', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] }
    ]
  };
}
