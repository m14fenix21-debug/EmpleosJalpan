import Cifras from '@/components/Cifras';
import Hero from '@/components/home/Hero';
import { Caminos, Cinta, ComoFunciona, Comparativa, Equipo, LlamadoFinal, Preguntas, Problema, Proyecto, Ventajas } from '@/components/home/Sections';

export default function Inicio() {
  return (
    <>
      <Hero />
      <Cinta />
      <Cifras />
      <Problema />
      <ComoFunciona />
      <Caminos />
      <Ventajas />
      <Comparativa />
      <Proyecto />
      <Preguntas />
      <Equipo />
      <LlamadoFinal />
    </>
  );
}
