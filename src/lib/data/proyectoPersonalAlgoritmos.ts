/**
 * Notas del proyecto personal de Algoritmos (escala 0–5).
 * Fuente: registro del docente (imagen de notas del proyecto personal).
 * Solo estos estudiantes tienen nota de proyecto; el resto se calcula
 * únicamente con P1 y P2 (40% + 60%).
 */
export interface ProjectEntry {
  name: string;
  grade: number;
}

export const PROYECTO_PERSONAL_ALGORITMOS: Record<string, ProjectEntry> = {
  'algo6@cinar.edu.co': { name: 'Oscar Alexander Rodríguez Insuasti', grade: 4.7 },
  'algo3@cinar.edu.co': { name: 'Iván Felipe Guancha Galindres', grade: 4.6 },
  'algo11@cinar.edu.co': { name: 'David Santiago Erazo Moncayo', grade: 4.5 },
  'algo7@cinar.edu.co': { name: 'Juan Carlos Bastidas Montilla', grade: 4.4 },
  'algo10@cinar.edu.co': { name: 'David Felipe Narváez', grade: 4.6 },
  'jd.reina@cinar.edu.co': { name: 'Julián David Reina Cabrera', grade: 4.4 },
  'algo5@cinar.edu.co': { name: 'Jairo Granja Bravo', grade: 4.7 }
};

export const PROYECTO_PERSONAL_META = {
  max: 5,
  weight: 0.4,
  title: 'Proyecto personal — Algoritmos',
  note: 'Nota registrada por el docente. Quienes no tienen proyecto personal se calculan con 40% P1 + 60% P2.'
};

export function getProjectGrade(email: string | null | undefined): number | null {
  const entry = PROYECTO_PERSONAL_ALGORITMOS[String(email || '').toLowerCase()];
  return entry ? entry.grade : null;
}
