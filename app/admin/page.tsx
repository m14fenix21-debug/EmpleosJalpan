import type { Metadata } from 'next';
import Panel from './Panel';

export const metadata: Metadata = { title: 'Administración', robots: { index: false, follow: false } };

export default function Admin() {
  return (
    <section className="band">
      <div className="wrap"><Panel /></div>
    </section>
  );
}
