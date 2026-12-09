import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Providers from '@/components/Providers';
import Pwa from '@/components/Pwa';
import { SITIO } from '@/lib/sitio';
import './globals.css';

const title = Space_Grotesk({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-title', display: 'swap' });
const body = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITIO.url),
  title: { default: 'Empleos Jalpan · Personal Listo de Temporada', template: '%s · Empleos Jalpan' },
  description: 'Personal de la región, capacitado antes de la temporada alta en Jalpan de Serra. Pagas solo si la persona cumple su primera semana.',
  applicationName: 'Empleos Jalpan',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icons/favicon-32.png', sizes: '32x32', type: 'image/png' }
    ],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180' }]
  },
  appleWebApp: { capable: true, title: 'Empleos Jalpan', statusBarStyle: 'black-translucent' },
  formatDetection: { telephone: false },
  openGraph: {
    title: 'Empleos Jalpan · Personal Listo de Temporada',
    description: 'Personal capacitado para la temporada alta en Jalpan de Serra. Pagas solo si funciona.',
    locale: 'es_MX',
    type: 'website'
  }
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8f9fc' },
    { media: '(prefers-color-scheme: dark)', color: '#070d1f' }
  ]
};

// Fija el tema (guardado o del sistema) antes de pintar, para evitar parpadeo.
const temaInicial = `try{var t=localStorage.getItem('ej_tema');if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${title.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: temaInicial }} />
      </head>
      <body className="flex flex-col">
        <Providers>
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
          <Pwa />
        </Providers>
      </body>
    </html>
  );
}
