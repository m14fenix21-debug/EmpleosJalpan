'use client';

import { MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';

// Respeta "reducir movimiento" del sistema operativo en todas las animaciones.
export default function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
