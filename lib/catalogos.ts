export const SM = 315.04; // salario mínimo diario 2026 (zona general)

export const PUESTOS = ['Mesero(a)', 'Recamarista', 'Cajero(a)', 'Ayudante de cocina', 'Recepcionista', 'Guía turístico(a)'];
export const TEMPORADAS = ['Semana Santa', 'Verano', 'Puentes y fines de semana largos', 'Diciembre y fin de año', 'Todo el año'];
export const GIROS = ['Restaurante o cafetería', 'Hotel u hospedaje', 'Comercio o tienda', 'Turismo y recorridos', 'Otro'];
export const LOCALIDADES = ['Jalpan de Serra', 'Landa de Matamoros', 'Arroyo Seco', 'Pinal de Amoles', 'Tancoyol', 'Valle Verde'];

export const ESTADOS_SOL = { nueva: 'Nueva', en_proceso: 'En proceso', cubierta: 'Cubierta', cancelada: 'Cancelada' } as const;
export const ESTADOS_CAND = { registrado: 'Registrado', en_curso: 'En curso', listo: 'Listo', colocado: 'Colocado', baja: 'Baja' } as const;
export const ESTADOS_COL = { propuesto: 'Propuesto', contratado: 'Contratado', primera_semana: 'Cumplió 1.ª semana', pagado: 'Pagado', reemplazo: 'Reemplazo' } as const;

export type EstadoSol = keyof typeof ESTADOS_SOL;
export type EstadoCand = keyof typeof ESTADOS_CAND;
export type EstadoCol = keyof typeof ESTADOS_COL;

export interface Solicitud {
  id: number;
  created_at: string;
  negocio: string;
  contacto: string;
  telefono: string;
  giro: string | null;
  puesto: string;
  temporada: string;
  personas: number;
  horario: string | null;
  fecha_inicio: string | null;
  notas: string | null;
  candidatos_elegidos: string[];
  estado: EstadoSol;
}

export interface Candidato {
  id: number;
  created_at: string;
  nombre: string;
  telefono: string;
  edad: number | null;
  localidad: string | null;
  puestos: string[];
  disponibilidad: string[];
  experiencia: string | null;
  acepta_privacidad: boolean;
  curso_completado: boolean;
  referencias_verificadas: number;
  estado: EstadoCand;
}

export interface Colocacion {
  id: number;
  created_at: string;
  solicitud_id: number;
  candidato_id: number;
  estado: EstadoCol;
}

export interface Ficha {
  ficha: string;
  puesto: string;
  disponibilidad: string[];
  experiencia: string;
  referencias: number;
}

export interface Vacante {
  id: number;
  publicada: string;
  puesto: string;
  temporada: string;
  personas: number;
  giro: string | null;
  horario: string | null;
  fecha_inicio: string | null;
}

export interface Resumen {
  candidatos: number;
  listos: number;
  solicitudes: number;
  colocados: number;
}

// Fichas de muestra para cuando aún no hay candidatos reales listos.
export const MUESTRA: Ficha[] = [
  { ficha: 'M-A', puesto: 'Mesero(a)', disponibilidad: ['Semana Santa', 'Puentes y fines de semana largos'], experiencia: '2 temporadas en restaurante', referencias: 2 },
  { ficha: 'M-B', puesto: 'Mesero(a)', disponibilidad: ['Semana Santa', 'Diciembre y fin de año', 'Puentes y fines de semana largos'], experiencia: '1 temporada en cafetería', referencias: 1 },
  { ficha: 'M-C', puesto: 'Mesero(a)', disponibilidad: ['Todo el año', 'Semana Santa', 'Diciembre y fin de año'], experiencia: 'Sin experiencia previa; curso completado', referencias: 2 },
  { ficha: 'M-D', puesto: 'Recamarista', disponibilidad: ['Semana Santa', 'Diciembre y fin de año', 'Todo el año'], experiencia: '3 temporadas en hotel', referencias: 2 },
  { ficha: 'M-E', puesto: 'Recamarista', disponibilidad: ['Puentes y fines de semana largos', 'Semana Santa', 'Verano'], experiencia: '1 temporada en hostal', referencias: 1 },
  { ficha: 'M-F', puesto: 'Cajero(a)', disponibilidad: ['Todo el año', 'Diciembre y fin de año', 'Semana Santa'], experiencia: '2 años en tienda de abarrotes', referencias: 2 },
  { ficha: 'M-G', puesto: 'Cajero(a)', disponibilidad: ['Semana Santa', 'Puentes y fines de semana largos'], experiencia: '1 temporada en farmacia', referencias: 1 },
  { ficha: 'M-H', puesto: 'Ayudante de cocina', disponibilidad: ['Semana Santa', 'Diciembre y fin de año', 'Puentes y fines de semana largos'], experiencia: '2 temporadas en cocina económica', referencias: 2 },
  { ficha: 'M-I', puesto: 'Ayudante de cocina', disponibilidad: ['Todo el año', 'Semana Santa', 'Verano'], experiencia: 'Sin experiencia previa; curso completado', referencias: 1 },
  { ficha: 'M-J', puesto: 'Recepcionista', disponibilidad: ['Semana Santa', 'Verano', 'Diciembre y fin de año'], experiencia: '1 temporada en hotel boutique; inglés básico', referencias: 2 },
  { ficha: 'M-K', puesto: 'Guía turístico(a)', disponibilidad: ['Semana Santa', 'Verano', 'Puentes y fines de semana largos'], experiencia: 'Conoce las misiones y la Sierra Gorda; 2 temporadas', referencias: 2 }
];
