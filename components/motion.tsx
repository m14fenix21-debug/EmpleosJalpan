'use client';

import { animate, motion, useInView, useMotionValue, useTransform, type HTMLMotionProps, type Variants } from 'motion/react';
import { useEffect, useRef, type ReactNode } from 'react';

const ease = [0.22, 1, 0.36, 1] as const;

/** Aparece suavemente al entrar en pantalla. */
export function Reveal({ children, delay = 0, y = 24, className, ...rest }: { children: ReactNode; delay?: number; y?: number } & HTMLMotionProps<'div'>) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

const contenedor: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const hijo: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease } }
};

/** Contenedor que anima a sus hijos uno tras otro. */
export function Stagger({ children, className, as = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'ul' | 'ol' }) {
  const Comp = motion[as];
  return (
    <Comp variants={contenedor} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} className={className}>
      {children}
    </Comp>
  );
}

export function StaggerItem({ children, className, as = 'div', ...rest }: { children: ReactNode; className?: string; as?: 'div' | 'li' | 'article' } & HTMLMotionProps<'div'>) {
  const Comp = motion[as] as typeof motion.div;
  return <Comp variants={hijo} className={className} {...rest}>{children}</Comp>;
}

/** Número que cuenta hasta su valor al aparecer. */
export function Counter({ to, prefix = '', suffix = '', duration = 1.6, className }: { to: number; prefix?: string; suffix?: string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visto = useInView(ref, { once: true, margin: '-40px' });
  const v = useMotionValue(0);
  const texto = useTransform(v, x => prefix + Math.round(x).toLocaleString('es-MX') + suffix);
  useEffect(() => {
    if (!visto) return;
    const c = animate(v, to, { duration, ease });
    return () => c.stop();
  }, [visto, to, duration, v]);
  return <motion.span ref={ref} className={className}>{texto}</motion.span>;
}

/** Número que se desliza suavemente a cada nuevo valor (p. ej. precios). */
export function NumeroAnimado({ value, format, className }: { value: number; format: (n: number) => string; className?: string }) {
  const v = useMotionValue(value);
  const texto = useTransform(v, format);
  useEffect(() => {
    const c = animate(v, value, { duration: 0.6, ease });
    return () => c.stop();
  }, [value, v]);
  return <motion.span className={className}>{texto}</motion.span>;
}

/** Barra horizontal que crece al aparecer. */
export function Bar({ value, max = 10, hot, delay = 0 }: { value: number; max?: number; hot?: boolean; delay?: number }) {
  return (
    <div className="h-2.5 overflow-hidden rounded-full bg-border/70">
      <motion.div
        className={hot ? 'h-full rounded-full bg-gradient-to-r from-coral-500 to-coral-400' : 'h-full rounded-full bg-gradient-to-r from-brand-600 to-brand-400'}
        initial={{ width: 0 }}
        whileInView={{ width: `${(value / max) * 100}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, delay, ease }}
      />
    </div>
  );
}

export { ease };
