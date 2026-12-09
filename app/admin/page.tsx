import type { Metadata } from 'next';
import Panel from './Panel';

export const metadata: Metadata = { title: 'Administración', robots: { index: false, follow: false } };

export default function Admin() {
  return (
    <section className="container-x pt-32 pb-24">
      <Panel />
    </section>
  );
}
