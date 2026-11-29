import { describe, it, expect } from 'vitest';
import { questionBank, examConfig, selectRandomQuestions, getBankStats } from '../parcial2_algo.js';

describe('banco parcial 2 Algoritmos', () => {
  it('tiene 101 preguntas con ids únicos 1-101', () => {
    expect(questionBank.length).toBe(101);
    const ids = questionBank.map((q) => q.id).sort((a, b) => a - b);
    expect(ids).toEqual(Array.from({ length: 101 }, (_, i) => i + 1));
  });

  it('distribución por tipo: 40 mc, 25 múltiple, 20 abiertas, 15 asociación, 1 DFD', () => {
    const stats = getBankStats();
    expect(stats.byType).toEqual({ mc: 40, multiple: 25, open: 20, association: 15, dfd: 1 });
    expect(stats.total).toBe(101);
  });

  it(' cubre los temas 3 a 6 (ciclos, funciones, arreglos, matrices)', () => {
    const temas = new Set(questionBank.map((q) => q.tema));
    expect([...temas].sort((a, b) => a - b)).toEqual([3, 4, 5, 6]);
  });

  it('MC y múltiple tienen respuestas válidas; asociación es permutación 0..4', () => {
    for (const q of questionBank.filter((x) => x.type === 'mc')) {
      expect(q.options.length).toBe(4);
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(4);
    }
    for (const q of questionBank.filter((x) => x.type === 'multiple')) {
      expect(Array.isArray(q.answer)).toBe(true);
      expect(q.answer.length).toBeGreaterThanOrEqual(2);
      for (const i of q.answer) expect(i).toBeLessThan(q.options.length);
    }
    for (const q of questionBank.filter((x) => x.type === 'association')) {
      expect(q.left.length).toBe(5);
      expect(q.right.length).toBe(5);
      expect([...q.answer].sort((a, b) => a - b)).toEqual([0, 1, 2, 3, 4]);
    }
  });

  it('examConfig: 20 preguntas, 120 minutos y 19 teóricas + 1 DFD', () => {
    expect(examConfig.totalQuestions).toBe(20);
    expect(examConfig.duration).toBe(120 * 60);
    expect(examConfig.theoryQuestions).toBe(19);
    expect(examConfig.dfdCount).toBe(1);
    expect(examConfig.distribution).toEqual({ mc: 6, multiple: 5, open: 4, association: 4 });
  });
});

describe('selectRandomQuestions Algoritmos Parcial 2', () => {
  it('devuelve 19 teóricas + DFD al final, sin ids repetidos', () => {
    for (let i = 0; i < 10; i++) {
      const qs = selectRandomQuestions();
      expect(qs.length).toBe(20);
      expect(qs[19].type).toBe('dfd');
      expect(new Set(qs.map((q) => q.id)).size).toBe(20);
      expect(qs.slice(0, 6).every((q) => q.type === 'mc')).toBe(true);
      expect(qs.slice(6, 11).every((q) => q.type === 'multiple')).toBe(true);
      expect(qs.slice(11, 15).every((q) => q.type === 'open')).toBe(true);
      expect(qs.slice(15, 19).every((q) => q.type === 'association')).toBe(true);
    }
  });
});
