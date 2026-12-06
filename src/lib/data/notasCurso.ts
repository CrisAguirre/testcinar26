/**
 * Utilidades compartidas para consolidar las notas de los cursos.
 *
 * Regla de negocio: un estudiante = una nota por parcial = su último intento
 * disponible (mayor attemptNumber; si hay empate, el más reciente).
 */

export interface GradeStudent {
  _id?: string;
  email?: string;
  full_name?: string;
  username?: string;
}

export interface GradeLike {
  subject?: string;
  score?: number | string;
  max_score?: number | string;
  examData?: string | Record<string, unknown> | null;
  student?: GradeStudent | string | null;
  created_at?: string;
  createdAt?: string;
}

export interface RosterStudent {
  email: string;
  name: string;
}

export interface ExamRow {
  email: string;
  name: string;
  score: number | null;
  max: number | null;
  pct: number | null;
  scale5: number | null;
}

type EnrollmentLike = { user?: GradeStudent } & GradeStudent;

// Estudiantes retirados de Algoritmos: no deben aparecer en las tablas.
export const RETIRED_EMAILS = new Set([
  'algo9@cinar.edu.co',
  'jefferinxx@gmail.com',
  'algo4@cinar.edu.co',
  'da.lopez@cinar.edu.co'
]);

/** Descarta cuentas de prueba/demo y estudiantes retirados. */
export function isRealStudent(person: GradeStudent | null | undefined): boolean {
  const email = String(person?.email || '').trim().toLowerCase();
  const name = String(person?.full_name || person?.username || '').trim().toLowerCase();
  if (!email) return false;
  if (RETIRED_EMAILS.has(email)) return false;
  if (email.endsWith('@test.com')) return false;
  if (/^(demo|test|other|admin)/.test(email)) return false;
  if (/^(test|other|demo|administrador)/.test(name)) return false;
  return true;
}

// Algoritmos P2: no hay estudiantes pendientes por chat. El 06/12/2026 se
// recalificaron las 19 preguntas teóricas (sin DFD) de Julián, Liseth,
// Andrés e Iván.
export const PENDING_P2_EMAILS = new Set<string>([]);

export function isP2Pending(email: string | null | undefined): boolean {
  return PENDING_P2_EMAILS.has(String(email || '').trim().toLowerCase());
}

export function parseExamData(grade: GradeLike | null | undefined): Record<string, unknown> {
  try {
    const raw = grade?.examData;
    if (!raw) return {};
    return typeof raw === 'string' ? JSON.parse(raw) : raw;
  } catch {
    return {};
  }
}

export function studentEmail(grade: GradeLike | null | undefined): string {
  const student = grade?.student;
  if (!student || typeof student === 'string') return '';
  return String(student.email || '').trim().toLowerCase();
}

export function studentName(grade: GradeLike | null | undefined): string {
  const student = grade?.student;
  if (!student || typeof student === 'string') return 'Estudiante';
  return student.full_name || student.username || 'Estudiante';
}

/**
 * Devuelve un Map<email, grade> con el último intento de cada estudiante
 * para la materia indicada.
 */
export function lastAttemptsByEmail(
  grades: GradeLike[] | null | undefined,
  subject: string
): Map<string, GradeLike> {
  const latest = new Map<string, { grade: GradeLike; attempt: number; time: number }>();
  for (const grade of grades || []) {
    if (grade.subject !== subject) continue;
    const email = studentEmail(grade);
    if (!email) continue;
    const attempt = Number(parseExamData(grade).attemptNumber) || 1;
    const time = new Date(grade.created_at || grade.createdAt || 0).getTime();
    const current = latest.get(email);
    if (
      !current ||
      attempt > current.attempt ||
      (attempt === current.attempt && time >= current.time)
    ) {
      latest.set(email, { grade, attempt, time });
    }
  }
  const out = new Map<string, GradeLike>();
  for (const [email, value] of latest) out.set(email, value.grade);
  return out;
}

/** Convierte una nota a escala 0–5. */
export function scale5(grade: GradeLike | null | undefined): number | null {
  if (!grade) return null;
  const score = Number(grade.score);
  const max = Number(grade.max_score);
  if (!Number.isFinite(score) || !Number.isFinite(max) || max <= 0) return null;
  return (score / max) * 5;
}

export interface FinalAdjustment {
  points: number;
  reason: string;
}

/**
 * Ajustes manuales que se suman (positivo) o restan (negativo) a la definitiva,
 * sin tocar P1/P2. La definitiva final se limita al rango 0–5.
 */
export const FINAL_ADJUSTMENTS: Record<string, FinalAdjustment> = {
  'jeison.martinez@cinar.edu.co': { points: 0.1, reason: 'Asistencia a evento' },
  'h.quiroz@cinar.edu.co': { points: -0.3, reason: 'Ajuste del docente' },
  'jd.reina@cinar.edu.co': { points: 0.1, reason: 'Ayudas en clase' },
  'algo1@cinar.edu.co': { points: 0.1, reason: 'Compañerismo' }
};

export function getFinalAdjustment(email: string | null | undefined): FinalAdjustment | null {
  const key = String(email || '').trim().toLowerCase();
  return FINAL_ADJUSTMENTS[key] ?? null;
}

/**
 * Construye el listado real de estudiantes del curso combinando matrículas
 * (si están disponibles) y estudiantes con alguna nota registrada.
 */
export function buildRoster(
  enrollments: EnrollmentLike[] | null | undefined,
  grades: GradeLike[] | null | undefined
): RosterStudent[] {
  const map = new Map<string, RosterStudent>();

  for (const enrollment of enrollments || []) {
    const user = enrollment?.user || enrollment;
    if (!isRealStudent(user)) continue;
    const email = String(user.email).trim().toLowerCase();
    map.set(email, {
      email,
      name: user.full_name || user.username || 'Estudiante'
    });
  }

  for (const grade of grades || []) {
    const student = grade?.student;
    if (!student || typeof student === 'string' || !isRealStudent(student)) continue;
    const email = studentEmail(grade);
    if (!email || map.has(email)) continue;
    map.set(email, { email, name: studentName(grade) });
  }

  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name, 'es'));
}

/** Fila de una tabla de parcial (puntaje, porcentaje y escala 0–5). */
export function examRow(student: RosterStudent, grade: GradeLike | null | undefined): ExamRow {
  const score = grade && grade.score !== undefined && grade.score !== null ? Number(grade.score) : null;
  const max = grade && grade.max_score !== undefined && grade.max_score !== null ? Number(grade.max_score) : null;
  const pct = score !== null && max !== null && max > 0 ? (score / max) * 100 : null;
  const s5 = score !== null && max !== null && max > 0 ? (score / max) * 5 : null;
  return {
    email: student.email,
    name: student.name,
    score,
    max,
    pct,
    scale5: s5
  };
}

export function pctClass(pct: number | null | undefined): string {
  if (pct === null || pct === undefined) return '';
  if (pct >= 90) return 'pct-high';
  if (pct >= 70) return 'pct-mid';
  return 'pct-low';
}

export function scaleClass(val: number | null | undefined): string {
  if (val === null || val === undefined) return '';
  if (val >= 4.5) return 'scale-high';
  if (val >= 3.5) return 'scale-mid';
  return 'scale-low';
}

export function defClass(val: number | null | undefined): string {
  if (val === null || val === undefined) return 'scale-low';
  if (val >= 4.0) return 'scale-high';
  if (val >= 3.0) return 'scale-mid';
  return 'scale-low';
}
