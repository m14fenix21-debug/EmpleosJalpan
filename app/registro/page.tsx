import type { Metadata } from 'next';
import RegistroForm from './RegistroForm';

export const metadata: Metadata = {
  title: 'Busco trabajo de temporada',
  description: 'Regístrate gratis, toma un curso corto de atención al cliente y te recomendamos con negocios de Jalpan de Serra en temporada alta.'
};

export default function Registro() {
  return <RegistroForm />;
}
