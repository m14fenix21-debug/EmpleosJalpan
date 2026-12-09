import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import './globals.css';

const title = Space_Grotesk({ subsets: ['latin'], weight: ['500', '700'], variable: '--font-title', display: 'swap' });
const body = Inter({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-body', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'Empleos Jalpan · Personal Listo de Temporada', template: '%s · Empleos Jalpan' },
  description: 'Personal de la región, capacitado antes de la temporada alta en Jalpan de Serra. Pagas solo si la persona cumple su primera semana.',
  icons: { icon: '/favicon.svg' }
};

// Aplica el tema guardado antes de pintar, para evitar parpadeo.
const temaInicial = `try{var t=localStorage.getItem('ej_tema');if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${title.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: temaInicial }} />
      </head>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
