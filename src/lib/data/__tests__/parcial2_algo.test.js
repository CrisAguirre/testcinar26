import { describe, it, expect } from 'vitest';
import { questionBank, examConfig, selectRandomQuestions, getBankStats, getDfdVariant } from '../parcial2_algo.js';

describe('banco parcial 2 Algoritmos', () => {
  it('tiene 60 teóricas + 2 ejercicios DFD, ids únicos', () => {
    const ids = questionBank.map((q) => q.id).sort((a, b) => a - b);
    expect(questionBank.length).toBe(62);
    expect(ids.filter((id) => id <= 60)).toEqual(Array.from({ length: 60 }, (_, i) => i + 1));
    expect(ids.filter((id) => id > 60)).toEqual([101, 102]);
  });

  it('distribución: 19 mc, 16 múltiple, 13 abiertas, 12 asociación, 2 DFD', () => {
    const stats = getBankStats();
    expect(stats.byType).toEqual({ mc: 19, multiple: 16, open: 13, association: 12, dfd: 2 });
    expect(stats.total).toBe(62);
  });

  it('cubre los temas 3 a 6 (ciclos, funciones, arreglos, matrices)', () => {
    const temas = new Set(questionBank.filter((q) => q.tema !== undefined && q.id <= 60).map((q) => q.tema));
    expect([...temas].sort((a, b) => a - b)).toEqual([3, 4, 5, 6]);
  });

  it('esquemas válidos: MC, múltiple, abierta y asociación 5×5', () => {
    for (const q of questionBank.filter((x) => x.type === 'mc')) {
      expect(q.options.length).toBe(4);
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(4);
      expect(q.explanation).toBeTruthy();
    }
    for (const q of questionBank.filter((x) => x.type === 'multiple')) {
      expect(Array.isArray(q.answer)).toBe(true);
      expect(q.answer.length).toBeGreaterThanOrEqual(2);
      for (const i of q.answer) expect(i).toBeLessThan(q.options.length);
    }
    for (const q of questionBank.filter((x) => x.type === 'open')) expect(q.rubric).toBeTruthy();
    for (const q of questionBank.filter((x) => x.type === 'association')) {
      expect(q.left.length).toBe(5);
      expect(q.right.length).toBe(5);
      expect([...q.answer].sort((a, b) => a - b)).toEqual([0, 1, 2, 3, 4]);
    }
  });

  it('examConfig: 19 teóricas + 1 DFD, 120 min, banco de 60', () => {
    expect(examConfig.totalQuestions).toBe(20);
    expect(examConfig.duration).toBe(120 * 60);
    expect(examConfig.theoryQuestions).toBe(19);
    expect(examConfig.bankSize).toBe(60);
    expect(examConfig.dfdCount).toBe(1);
    expect(examConfig.distribution).toEqual({ mc: 6, multiple: 5, open: 4, association: 4 });
  });

  it('los dos ejercicios DFD son Número mágico y Torres de Hanoi', () => {
    const dfd = questionBank.filter((q) => q.type === 'dfd');
    expect(dfd.map((q) => q.variant).sort()).toEqual(['numero-magico', 'torres-hanoi']);
    for (const q of dfd) expect(q.instructions).toBeTruthy();
  });
});

describe('selectRandomQuestions Algoritmos Parcial 2', () => {
  it('devuelve 19 teóricas + un DFD sorteado, sin ids repetidos', () => {
    const seen = new Set();
    for (let i = 0; i < 40; i++) {
      const qs = selectRandomQuestions();
      expect(qs.length).toBe(20);
      expect(qs[19].type).toBe('dfd');
      expect(new Set(qs.map((q) => q.id)).size).toBe(20);
      expect(qs.slice(0, 6).every((q) => q.type === 'mc')).toBe(true);
      expect(qs.slice(6, 11).every((q) => q.type === 'multiple')).toBe(true);
      expect(qs.slice(11, 15).every((q) => q.type === 'open')).toBe(true);
      expect(qs.slice(15, 19).every((q) => q.type === 'association')).toBe(true);
      seen.add(qs[19].variant);
    }
    expect(seen).toEqual(new Set(['numero-magico', 'torres-hanoi']));
  });

  it('getDfdVariant sortea 50/50 en cada llamada', () => {
    const variants = Array.from({ length: 200 }, () => getDfdVariant('algo5@cinar.edu.co'));
    expect(new Set(variants)).toEqual(new Set(['numero-magico', 'torres-hanoi']));
    expect(variants.filter((v) => v === 'numero-magico').length).toBeGreaterThan(60);
    expect(variants.filter((v) => v === 'numero-magico').length).toBeLessThan(140);
  });
});
