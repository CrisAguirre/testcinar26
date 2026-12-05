/**
 * Bloqueo temporal de parciales y talleres.
 * 
 * EXAM_LOCK_ACTIVE controla el bloqueo GLOBAL de todos los parciales/talleres.
 * TALLER_ALGO_UNLOCK controla la habilitación específica del Taller 1 de Algoritmos.
 * 
 * Mientras EXAM_LOCK_ACTIVE sea true, solo el usuario con role 'admin'
 * puede entrar a parciales y talleres de los 3 cursos,
 * EXCEPTO el taller de algoritmos y el parcial 1 de algoritmos que tienen
 * su propia fecha de apertura.
 */

// Taller 1 Algoritmos: apertura 6 Oct 2026 + horario extra 7 Oct hasta medianoche (hora Colombia)
// Ventana: 06/10 14:00 hasta 07/10 23:59:59. No borrar historial de intentos.
export const TALLER_ALGO_OPEN = new Date('2026-10-06T14:00:00-05:00');
export const TALLER_ALGO_CLOSE = new Date('2026-10-07T23:59:59-05:00');

// Parcial 1 Algoritmos: lunes 19 al miércoles 28 de octubre de 2026, hasta medianoche (hora Colombia).
// 2 intentos (Preparación + Evaluación). Banco: 51 teóricas + 20 prácticas DFD.
// Ampliación 21/10: cierre pasa del 20/10 al domingo 25/10 23:59:59.
// Ampliación 24/10: cierre pasa del 25/10 al miércoles 28/10 23:59:59.
export const ALGO_P1_OPEN = new Date('2026-10-19T00:00:00-05:00');
export const ALGO_P1_CLOSE = new Date('2026-10-28T23:59:59-05:00');

// Extensiones por estudiante (email -> config).
// Andrés Ojeda (Algoritmos Parcial 1): del sábado 14 al domingo 22 de noviembre de 2026 a medianoche (hora Colombia).
// Harold Quiroz (Desarrollo Web 2 Parcial 1): del sábado 14 al domingo 22 de noviembre de 2026 a medianoche (hora Colombia).
export const STUDENT_EXAM_OVERRIDES = {
  'd.azain@cinar.edu.co': {
    dw2P2BothOpen: new Date('2026-12-02T00:00:00-05:00'),
    dw2P2BothClose: new Date('2026-12-03T23:59:59-05:00')
  },
  'g.ojeda@cinar.edu.co': {
    algoP1Open: new Date('2026-11-14T00:00:00-05:00'),
    algoP1Close: new Date('2026-11-22T23:59:59-05:00'),
    algoP1MaxAttempts: 2,
    algoP2EvalStart: new Date('2026-12-01T18:30:00-05:00'),
    algoP2EvalEnd: new Date('2026-12-02T23:59:59-05:00')
  },
  'h.quiroz@cinar.edu.co': {
    // DW2 P1: un intento adicional solo hasta el 04/12/2026 a medianoche.
    dw2P1Open: new Date('2026-12-03T00:00:00-05:00'),
    dw2P1Close: new Date('2026-12-04T23:59:59-05:00'),
    dw2P1MaxAttempts: 1,
    dw2P2BothOpen: new Date('2026-12-02T00:00:00-05:00'),
    dw2P2BothClose: new Date('2026-12-03T23:59:59-05:00')
  },
  // Algoritmos P2 habilitado hasta el domingo 06/12/2026 a medianoche (hora Colombia):
  // Verónica (sin intentos), Iván (2 intentos) y Julián (2 intentos).
  'algo3@cinar.edu.co': {
    algoP2BothOpen: new Date('2026-12-03T00:00:00-05:00'),
    algoP2BothClose: new Date('2026-12-06T23:59:59-05:00'),
    algoP2MaxAttempts: 3
  },
  'algo1@cinar.edu.co': {
    algoP2BothOpen: new Date('2026-12-03T00:00:00-05:00'),
    algoP2BothClose: new Date('2026-12-06T23:59:59-05:00'),
    algoP2MaxAttempts: 1
  },
  'jd.reina@cinar.edu.co': {
    algoP2BothOpen: new Date('2026-12-05T00:00:00-05:00'),
    algoP2BothClose: new Date('2026-12-06T23:59:59-05:00'),
    algoP2MaxAttempts: 3
  },
  // Simulacro anticipado del Parcial 2 de Algoritmos (desde 29/11/2026).
  'algo5@cinar.edu.co': { algoP2PrepOpen: new Date('2026-11-29T00:00:00-05:00') },
  'algo10@cinar.edu.co': { algoP2PrepOpen: new Date('2026-11-29T00:00:00-05:00') },
  // David Santiago Erazo: simulacro y evaluación habilitados hasta el 01/12/2026 a medianoche.
  'algo11@cinar.edu.co': {
    algoP2BothOpen: new Date('2026-11-30T00:00:00-05:00'),
    algoP2BothClose: new Date('2026-12-01T23:59:59-05:00')
  },
  // DEMO 2: simulacro y evaluación de DW2 P2 hasta el 01/12/2026 a medianoche.
  'demo2@cinar.edu.co': {
    dw2P2BothOpen: new Date('2026-11-30T00:00:00-05:00'),
    dw2P2BothClose: new Date('2026-12-01T23:59:59-05:00')
  }
};

/**
 * Obtiene la configuración de excepción para un estudiante si existe.
 * @param {{ email?: string; username?: string } | null | undefined} user
 */
export function getStudentOverride(user) {
  if (!user) return null;
  const email = (user.email || '').toLowerCase();
  const username = (user.username || '').toLowerCase();
  if (email === 'g.ojeda@cinar.edu.co' || username === 'ao15@lgc26') {
    return STUDENT_EXAM_OVERRIDES['g.ojeda@cinar.edu.co'];
  }
  if (email === 'h.quiroz@cinar.edu.co' || username === 'h.quiroz') {
    return STUDENT_EXAM_OVERRIDES['h.quiroz@cinar.edu.co'];
  }
  return STUDENT_EXAM_OVERRIDES[email] || null;
}

/**
 * Verifica si el Parcial 1 de Algoritmos está habilitado por fecha.
 * Soporta excepciones por estudiante (ej. Andrés Ojeda).
 * @param {{ email?: string; username?: string } | null | undefined} [user]
 * @param {Date} [now]
 */
export function isAlgoP1Open(user = null, now = new Date()) {
  const override = getStudentOverride(user);
  if (override?.algoP1Open && override?.algoP1Close) {
    return now >= override.algoP1Open && now <= override.algoP1Close;
  }
  return now >= ALGO_P1_OPEN && now <= ALGO_P1_CLOSE;
}

/** @param {{ role?: string; email?: string; username?: string } | null | undefined} user */
export function isAlgoP1LockedFor(user) {
  if (isStrictAdmin(user)) return false;
  return !isAlgoP1Open(user);
}

// Parcial 1 DW2: preparación (histórica) hasta el 13/10 23:59 + evaluación habilitada
// desde el lunes 19/10 hasta el miércoles 21/10 a medianoche. Esquema 2+2 sin cambios.
// 20 preguntas (10 Arquitectura TrueX + 10 Svelte) del banco de 50.
export const DW2P1_PREP_OPEN = new Date('2026-10-08T00:00:00-05:00');
export const DW2P1_PREP_CLOSE = new Date('2026-10-13T23:59:59-05:00');
export const DW2P1_OPEN = new Date('2026-10-19T00:00:00-05:00');
export const DW2P1_CLOSE = new Date('2026-10-21T23:59:59-05:00');

/**
 * Verifica si el Parcial 1 de DW2 está habilitado por fecha (preparación o evaluación).
 * Soporta excepciones por estudiante (ej. Harold Quiroz).
 * @param {{ email?: string; username?: string } | null | undefined} [user]
 * @param {Date} [now]
 */
export function isDW2P1Open(user = null, now = new Date()) {
  const override = getStudentOverride(user);
  if (override?.dw2P1Open && override?.dw2P1Close) {
    return now >= override.dw2P1Open && now <= override.dw2P1Close;
  }
  return now >= DW2P1_PREP_OPEN && now <= DW2P1_CLOSE;
}

/** @param {{ role?: string; email?: string; username?: string } | null | undefined} user */
export function isDW2P1LockedFor(user) {
  if (isStrictAdmin(user)) return false;
  return !isDW2P1Open(user);
}

// Parcial 2 — Algoritmos: simulacro 30/11 08:00 → 01/12 18:30; evaluación 01/12 desde 18:30 hasta medianoche.
export const ALGO_P2_PREP_OPEN = new Date('2026-11-30T08:00:00-05:00');
export const ALGO_P2_PREP_CLOSE = new Date('2026-12-01T18:30:00-05:00');
export const ALGO_P2_EVAL_START = new Date('2026-12-01T18:30:00-05:00');
export const ALGO_P2_EVAL_END = new Date('2026-12-01T23:59:59-05:00');

// Parcial 2 — DW2: simulacro 01/12 08:00 → 02/12 18:30; evaluación 02/12 18:30-20:30.
export const DW2P2_PREP_OPEN = new Date('2026-12-01T08:00:00-05:00');
export const DW2P2_PREP_CLOSE = new Date('2026-12-02T18:30:00-05:00');
export const DW2P2_EVAL_START = new Date('2026-12-02T18:30:00-05:00');
export const DW2P2_EVAL_END = new Date('2026-12-02T20:30:00-05:00');

/**
 * @param {'algo'|'dw2'} course
 * @param {{ email?: string; username?: string } | null | undefined} [user]
 * @param {Date} [now]
 */
export function getP2Window(course, user = null, now = new Date()) {
  const override = getStudentOverride(user);
  const isAlgo = course === 'algo';
  const ms = now.getTime();

  // Ventana especial que habilita simulacro y evaluación al mismo tiempo.
  const bothOpen = isAlgo ? override?.algoP2BothOpen : override?.dw2P2BothOpen;
  const bothClose = isAlgo ? override?.algoP2BothClose : override?.dw2P2BothClose;
  if (bothOpen && bothClose) {
    if (ms < bothOpen.getTime()) {
      return { kind: 'closed', label: 'Fuera de la ventana de examen' };
    }
    if (ms <= bothClose.getTime()) {
      return { kind: 'habilitado', label: 'Simulacro y evaluación habilitados' };
    }
    return { kind: 'closed', label: 'Fuera de la ventana de examen' };
  }

  const prepOpen = isAlgo
    ? (override?.algoP2PrepOpen ?? ALGO_P2_PREP_OPEN)
    : (override?.dw2P2PrepOpen ?? DW2P2_PREP_OPEN);
  const prepClose = isAlgo
    ? (override?.algoP2PrepClose ?? ALGO_P2_PREP_CLOSE)
    : DW2P2_PREP_CLOSE;
  const evalStart = isAlgo
    ? (override?.algoP2EvalStart ?? ALGO_P2_EVAL_START)
    : DW2P2_EVAL_START;
  const evalEnd = isAlgo
    ? (override?.algoP2EvalEnd ?? ALGO_P2_EVAL_END)
    : DW2P2_EVAL_END;

  if (ms >= prepOpen.getTime() && ms < prepClose.getTime()) {
    return { kind: 'preparacion', label: 'Simulacro' };
  }
  if (ms >= evalStart.getTime() && ms <= evalEnd.getTime()) {
    return { kind: 'evaluacion', label: 'Evaluación (18:30 - 20:30)' };
  }
  return { kind: 'closed', label: 'Fuera de la ventana de examen' };
}

/** @param {'algo'|'dw2'} course @param {{ role?: string; email?: string; username?: string } | null | undefined} user */
export function isP2LockedFor(course, user) {
  if (isStrictAdmin(user)) return false;
  return getP2Window(course, user).kind === 'closed';
}

export const EXAM_LOCK_ACTIVE = true;

/** @param {{ role?: string } | null | undefined} user */
export function isStrictAdmin(user) {
  return !!user && user.role === 'admin';
}

/** Verifica si el Taller de Algoritmos está habilitado por fecha */
export function isTallerAlgoOpen() {
  const now = new Date();
  return now >= TALLER_ALGO_OPEN && now <= TALLER_ALGO_CLOSE;
}

/** @param {{ role?: string } | null | undefined} user */
export function isExamLockedFor(user) {
  if (!EXAM_LOCK_ACTIVE) return false;
  return !isStrictAdmin(user);
}

/**
 * Verifica si el taller de algoritmos está bloqueado para un usuario.
 * Admin siempre puede acceder. Estudiantes 6-7 octubre (incluye extra hasta medianoche del 7).
 * @param {{ role?: string } | null | undefined} user
 */
export function isTallerAlgoLockedFor(user) {
  if (isStrictAdmin(user)) return false;
  return !isTallerAlgoOpen();
}

export const EXAM_LOCK_MESSAGE =
  'Parciales y taller bloqueados: todavía no son las fechas. Solo el administrador puede acceder.';
