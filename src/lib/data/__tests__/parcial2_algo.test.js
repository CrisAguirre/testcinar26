import { describe, it, expect } from 'vitest';
import { questionBank, examConfig, selectRandomQuestions, getBankStats, getDfdVariant } from '../parcial2_algo.js';

describe('banco parcial 2 Algoritmos', () => {
  it('tiene 102 preguntas con ids únicos 1-102', () => {
    expect(questionBank.length).toBe(102);
    const ids = questionBank.map((q) => q.id).sort((a, b) => a - b);
    expect(ids).toEqual(Array.from({ length: 102 }, (_, i) => i + 1));
  });

  it('distribución por tipo: 40 mc, 25 múltiple, 20 abiertas, 15 asociación, 2 DFD', () => {
    const stats = getBankStats();
    expect(stats.byType).toEqual({ mc: 40, multiple: 25, open: 20, association: 15, dfd: 2 });
    expect(stats.total).toBe(102);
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

  it('examConfig: 20 preguntas, 120 minutos y 19 teóricas + 1 DFD de dos variantes', () => {
    expect(examConfig.totalQuestions).toBe(20);
    expect(examConfig.duration).toBe(120 * 60);
    expect(examConfig.theoryQuestions).toBe(19);
    expect(examConfig.dfdCount).toBe(1);
    expect(examConfig.dfdVariants).toEqual(['numero-magico', 'torres-hanoi']);
    expect(examConfig.distribution).toEqual({ mc: 6, multiple: 5, open: 4, association: 4 });
  });

  it('los dos ejercicios DFD son Número mágico y Torres de Hanoi', () => {
    const dfd = questionBank.filter((q) => q.type === 'dfd');
    expect(dfd.map((q) => q.variant).sort()).toEqual(['numero-magico', 'torres-hanoi']);
    for (const q of dfd) expect(q.instructions).toBeTruthy();
  });
});

describe('reparto aleatorio del ejercicio práctico (pregunta 20)', () => {
  it('elige cada juego al azar, sin depender del estudiante', () => {
    const variants = Array.from({ length: 200 }, () => getDfdVariant('algo5@cinar.edu.co'));
    const magic = variants.filter((v) => v === 'numero-magico').length;
    expect(magic).toBeGreaterThan(60);
    expect(magic).toBeLessThan(140);
    expect(new Set(variants)).toEqual(new Set(['numero-magico', 'torres-hanoi']));
  });

  it('selectRandomQuestions sortea la variante en cada generación del examen', () => {
    const seen = new Set();
    for (let i = 0; i < 60; i++) {
      const qs = selectRandomQuestions(20, 'algo5@cinar.edu.co');
      expect(qs[19].type).toBe('dfd');
      expect(['numero-magico', 'torres-hanoi']).toContain(qs[19].variant);
      seen.add(qs[19].variant);
    }
    expect(seen).toEqual(new Set(['numero-magico', 'torres-hanoi']));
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
