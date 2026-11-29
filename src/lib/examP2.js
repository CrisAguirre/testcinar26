/**
 * Configuración y utilidades compartidas de los Parciales 2 (Algoritmos y DW2).
 * Centraliza claves de almacenamiento, ventanas, puntajes y tipos de pregunta
 * para que el backend y el frontend no se desincronicen.
 */

export const P2_SUBJECTS = {
  algo: 'Algoritmos - Parcial 2',
  dw2: 'Desarrollo Web 2 - Parcial 2'
};

export const P2_CONFIG = {
  algo: {
    subject: P2_SUBJECTS.algo,
    totalQuestions: 20,
    theoryQuestions: 19,
    maxScore: 20,
    duration: 120 * 60,
    hasDfd: true,
    storageKey: 'algo_p2_attempts',
    detailKey: 'algo_p2_details',
    syncQueueKey: 'algo_p2_sync_queue',
    savedAnswersKey: 'algo_p2_saved_answers',
    healthCheckKey: 'algo_p2_health_check'
  },
  dw2: {
    subject: P2_SUBJECTS.dw2,
    totalQuestions: 30,
    theoryQuestions: 30,
    maxScore: 30,
    duration: 90 * 60,
    hasDfd: false,
    storageKey: 'dw2_p2_attempts',
    detailKey: 'dw2_p2_details',
    syncQueueKey: 'dw2_p2_sync_queue',
    savedAnswersKey: 'dw2_p2_saved_answers',
    healthCheckKey: 'dw2_p2_health_check'
  }
};

export function getAttemptTypeP2(n) {
  return n <= 1 ? 'Simulacro' : 'Evaluación';
}

export function getAttemptLabelP2(n) {
  return `Intento ${n} (${getAttemptTypeP2(n)})`;
}

export function formatTimeP2(seconds) {
  if (!seconds && seconds !== 0) return '—';
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export function isAnsweredP2(q, answer) {
  if (answer === undefined || answer === null || answer === '') return false;
  if (q?.type === 'multiple') return Array.isArray(answer) && answer.length > 0;
  if (q?.type === 'association') {
    return Array.isArray(answer) && answer.length === (q.right?.length || 0) && answer.every(v => v !== undefined && v !== null);
  }
  return true;
}

/**
 * Puntaje de una pregunta (0..1). Abiertas y DFD se dejan en 0: revisión docente.
 * - mc: acierto exacto.
 * - multiple: aciertos menos errores sobre el total de respuestas correctas.
 * - association: pares correctos sobre 5.
 */
export function scoreQuestionP2(q, answer) {
  if (!q || answer === undefined || answer === null || answer === '') return 0;
  if (q.type === 'mc') return answer === q.answer ? 1 : 0;
  if (q.type === 'multiple') {
    const correct = Array.isArray(q.answer) ? q.answer : [];
    const chosen = Array.isArray(answer) ? answer : [];
    if (!correct.length) return 0;
    const hits = chosen.filter(i => correct.includes(i)).length;
    const wrongs = chosen.length - hits;
    return Math.max(0, (hits - wrongs) / correct.length);
  }
  if (q.type === 'association') {
    const correct = Array.isArray(q.answer) ? q.answer : [];
    const given = Array.isArray(answer) ? answer : [];
    if (!correct.length) return 0;
    const hits = correct.filter((v, i) => given[i] === v).length;
    return hits / correct.length;
  }
  return 0; // open / dfd: corrección manual
}

/** Resultados globales del examen: puntaje automático y conteo por tipo. */
export function scoreExamP2(questions, answers) {
  const counts = { mc: 0, multiple: 0, open: 0, association: 0, dfd: 0 };
  const details = {};
  let autoScore = 0;
  let maxAutoScore = 0;

  for (const q of questions) {
    const type = q.type === 'mc' ? 'mc' : q.type;
    if (Object.prototype.hasOwnProperty.call(counts, type)) counts[type]++;
    if (type === 'open' || type === 'dfd') continue;
    maxAutoScore++;
    const points = scoreQuestionP2(q, answers?.[q.id]);
    autoScore += points;
    details[q.id] = {
      points,
      correct: type === 'association' ? points === 1 : points > 0,
      userAnswer: answers?.[q.id],
      correctAnswer: q.answer
    };
  }

  const rounded = Math.round(autoScore * 10) / 10;
  return {
    score: rounded,
    maxScore: maxAutoScore,
    autoScore: rounded,
    counts,
    details,
    manualCount: counts.open + counts.dfd
  };
}

/** Serialización de respuestas para guardar en `examData`. */
export function buildP2ExamData(questions, answers, meta = {}) {
  return questions.map(q => ({
    id: q.id,
    tema: q.tema,
    type: q.type,
    question: q.question,
    options: q.type === 'mc' || q.type === 'multiple' ? q.options : undefined,
    left: q.type === 'association' ? q.left : undefined,
    right: q.type === 'association' ? q.right : undefined,
    correctAnswer: q.answer,
    studentAnswer: answers?.[q.id],
    points: scoreQuestionP2(q, answers?.[q.id]),
    maxPoints: q.type === 'open' || q.type === 'dfd' ? 5 : 1,
    openScore: null,
    openMaxScore: q.type === 'open' || q.type === 'dfd' ? 5 : undefined,
    rubric: q.rubric
  }));
}

/* ---------- Persistencia local (claves propias por curso) ---------- */

export function getLocalAttemptsP2(storageKey) {
  try {
    const raw = localStorage.getItem(storageKey);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function getSyncQueueP2(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addToSyncQueueP2(key, entry) {
  const queue = getSyncQueueP2(key);
  queue.push({ ...entry, createdAt: entry.createdAt || Date.now() });
  localStorage.setItem(key, JSON.stringify(queue));
  return queue.length;
}

export function removeFromSyncQueueP2(key, createdAt) {
  const queue = getSyncQueueP2(key).filter(e => e.createdAt !== createdAt);
  localStorage.setItem(key, JSON.stringify(queue));
  return queue.length;
}

export function saveAnswersSnapshotP2(cfg, questions, answers, timeLeft, currentIndex, tabSwitchCount, extra = {}) {
  try {
    localStorage.setItem(cfg.savedAnswersKey, JSON.stringify({
      questions,
      answers,
      timeLeft,
      currentIndex,
      tabSwitchCount,
      ...extra,
      savedAt: Date.now()
    }));
  } catch {}
}

export function getSavedAnswersP2(cfg) {
  try {
    const raw = localStorage.getItem(cfg.savedAnswersKey);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearSavedAnswersP2(cfg) {
  try {
    localStorage.removeItem(cfg.savedAnswersKey);
  } catch {}
}

export function setHealthCheckOkP2(cfg) {
  try {
    localStorage.setItem(cfg.healthCheckKey, String(Date.now()));
  } catch {}
}

export function isHealthCheckRecentP2(cfg, maxAgeMs = 60_000) {
  try {
    const raw = localStorage.getItem(cfg.healthCheckKey);
    if (!raw) return false;
    return Date.now() - Number(raw) < maxAgeMs;
  } catch {
    return false;
  }
}
