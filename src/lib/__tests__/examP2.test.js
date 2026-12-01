import { describe, it, expect } from 'vitest';
import {
  P2_CONFIG,
  P2_SUBJECTS,
  getAttemptLabelP2,
  isAnsweredP2,
  scoreQuestionP2,
  scoreExamP2,
  buildP2ExamData
} from '../examP2.js';

describe('configuración de los Parciales 2', () => {
  it('materias, preguntas, duración y claves propias por curso', () => {
    expect(P2_SUBJECTS.algo).toBe('Algoritmos - Parcial 2');
    expect(P2_SUBJECTS.dw2).toBe('Desarrollo Web 2 - Parcial 2');
    expect(P2_CONFIG.algo.totalQuestions).toBe(21);
    expect(P2_CONFIG.algo.duration).toBe(120 * 60);
    expect(P2_CONFIG.algo.maxScore).toBe(35);
    expect(P2_CONFIG.algo.hasDfd).toBe(true);
    expect(P2_CONFIG.algo.hasBonusDfd).toBe(true);
    expect(P2_CONFIG.dw2.totalQuestions).toBe(30);
    expect(P2_CONFIG.dw2.duration).toBe(90 * 60);
    expect(P2_CONFIG.dw2.hasDfd).toBe(false);
    expect(P2_CONFIG.algo.storageKey).not.toBe(P2_CONFIG.dw2.storageKey);
  });

  it('dos intentos: simulacro y evaluación', () => {
    expect(getAttemptLabelP2(1)).toContain('Simulacro');
    expect(getAttemptLabelP2(2)).toContain('Evaluación');
  });
});

describe('respuestas y puntajes', () => {
  const mc = { id: 1, type: 'mc', answer: 2 };
  const multiple = { id: 2, type: 'multiple', answer: [0, 2] };
  const association = { id: 3, type: 'association', answer: [1, 0, 3, 2, 4], right: ['a', 'b', 'c', 'd', 'e'] };
  const open = { id: 4, type: 'open', question: 'Explica...', rubric: 'Rúbrica' };
  const dfd = { id: 5, type: 'dfd', question: 'Sube tu .dfd' };

  it('isAnsweredP2 respeta arrays vacíos y asociaciones incompletas', () => {
    expect(isAnsweredP2(mc, 0)).toBe(true);
    expect(isAnsweredP2(multiple, [])).toBe(false);
    expect(isAnsweredP2(multiple, [0])).toBe(true);
    expect(isAnsweredP2(association, [1, 0])).toBe(false);
    expect(isAnsweredP2(association, [1, 0, 3, 2, 4])).toBe(true);
  });

  it('puntaje por tipo: exacto, parcial por aciertos-menos-errores, pares de asociación', () => {
    expect(scoreQuestionP2(mc, 2)).toBe(1);
    expect(scoreQuestionP2(mc, 1)).toBe(0);
    expect(scoreQuestionP2(multiple, [0, 2])).toBe(1);
    expect(scoreQuestionP2(multiple, [0])).toBe(0.5);
    expect(scoreQuestionP2(multiple, [0, 1])).toBe(0);
    expect(scoreQuestionP2(association, [1, 0, 3, 2, 4])).toBe(1);
    expect(scoreQuestionP2(association, [1, 0, 3, 2, 0])).toBe(0.8);
    expect(scoreQuestionP2(open, 'texto')).toBe(0);
    expect(scoreQuestionP2(dfd, 'file-selected')).toBe(0);
  });

  it('scoreExamP2 separa corrección automática de revisión manual', () => {
    const questions = [mc, multiple, association, open, dfd];
    const answers = { 1: 2, 2: [0, 2], 3: [1, 0, 3, 2, 4], 4: 'respuesta', 5: 'file-selected' };
    const result = scoreExamP2(questions, answers);
    expect(result.score).toBe(3);
    expect(result.maxScore).toBe(3);
    expect(result.manualCount).toBe(2);
    expect(result.counts).toEqual({ mc: 1, multiple: 1, open: 1, association: 1, dfd: 1 });
  });

  it('pesos de Algoritmos: teóricas 10/19, mágico 10 y Hanoi 15', () => {
    const theory = Array.from({ length: 19 }, (_, i) => ({ id: i + 1, type: 'mc', answer: 0 }));
    const magic = { id: 20, type: 'dfd', variant: 'numero-magico' };
    const hanoi = { id: 21, type: 'dfd', variant: 'torres-hanoi' };
    const answers = {};
    for (let i = 1; i <= 19; i++) answers[i] = 0;

    const result = scoreExamP2([...theory, magic, hanoi], answers, P2_CONFIG.algo);
    expect(result.score).toBe(10);
    expect(result.maxScore).toBe(10);
    expect(result.manualMax).toBe(25);
    expect(result.totalMax).toBe(35);
    expect(result.manualCount).toBe(2); // los dos DFD (en el examen real hay además 4 abiertas)

    const data = buildP2ExamData([...theory, magic, hanoi], answers, P2_CONFIG.algo);
    expect(data[19].maxPoints).toBe(10);
    expect(data[20]).toMatchObject({ maxPoints: 15, optional: true });
  });

  it('buildP2ExamData guarda opciones, columnas y puntaje por pregunta', () => {
    const questions = [mc, multiple, association, open];
    const answers = { 1: 2, 2: [0, 2], 3: [1, 0, 3, 2, 4], 4: 'texto' };
    const data = buildP2ExamData(questions, answers);
    expect(data).toHaveLength(4);
    expect(data[0]).toMatchObject({ id: 1, type: 'mc', studentAnswer: 2, points: 1, isCorrect: true });
    expect(data[1]).toMatchObject({ id: 2, type: 'multiple', points: 1, isCorrect: true });
    expect(data[2]).toMatchObject({ id: 3, type: 'association', points: 1, isCorrect: true });
    expect(data[1].options).toEqual(undefined);
    expect(data[2]).toMatchObject({ left: undefined, right: ['a', 'b', 'c', 'd', 'e'], points: 1 });
    expect(data[3]).toMatchObject({ openScore: null, openMaxScore: 5, points: 0 });
  });
});
