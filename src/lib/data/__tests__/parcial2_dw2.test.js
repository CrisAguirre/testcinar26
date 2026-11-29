import { describe, it, expect } from 'vitest';
import { questionBank, examConfig, selectRandomQuestions, getBucketCounts } from '../parcial2_dw2.js';

describe('banco parcial 2 DW2', () => {
  it('tiene 85 preguntas con ids únicos 1-85', () => {
    expect(questionBank.length).toBe(85);
    const ids = questionBank.map((q) => q.id).sort((a, b) => a - b);
    expect(ids).toEqual(Array.from({ length: 85 }, (_, i) => i + 1));
  });

  it('25 MC + 25 abiertas + 20 múltiple + 15 asociación', () => {
    const byType = (t) => questionBank.filter((q) => q.type === t).length;
    expect(byType('mc')).toBe(25);
    expect(byType('open')).toBe(25);
    expect(byType('multiple')).toBe(20);
    expect(byType('association')).toBe(15);
  });

  it('los 8 buckets temática×tipo tienen suficientes preguntas', () => {
    for (const area of ['arq', 'svelte']) {
      for (const type of ['mc', 'open', 'multiple', 'association']) {
        expect(questionBank.filter((q) => q.area === area && q.type === type).length).toBeGreaterThanOrEqual(6);
      }
    }
  });

  it('toda MC tiene 4 opciones, respuesta válida y explicación', () => {
    for (const q of questionBank.filter((q) => q.type === 'mc')) {
      expect(q.options.length).toBe(4);
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(4);
      expect(q.explanation).toBeTruthy();
    }
  });

  it('toda múltiple tiene 2 o 3 respuestas válidas dentro de las opciones', () => {
    for (const q of questionBank.filter((q) => q.type === 'multiple')) {
      expect(q.options.length).toBeGreaterThanOrEqual(4);
      expect(Array.isArray(q.answer)).toBe(true);
      expect(q.answer.length).toBeGreaterThanOrEqual(2);
      expect(q.answer.length).toBeLessThanOrEqual(3);
      for (const i of q.answer) {
        expect(i).toBeGreaterThanOrEqual(0);
        expect(i).toBeLessThan(q.options.length);
      }
    }
  });

  it('toda asociación tiene 5×5 y respuesta es permutación de 0..4', () => {
    for (const q of questionBank.filter((q) => q.type === 'association')) {
      expect(q.left.length).toBe(5);
      expect(q.right.length).toBe(5);
      expect([...q.answer].sort((a, b) => a - b)).toEqual([0, 1, 2, 3, 4]);
    }
  });

  it('toda abierta trae rúbrica de calificación', () => {
    for (const q of questionBank.filter((q) => q.type === 'open')) {
      expect(q.rubric).toBeTruthy();
    }
  });

  it('svelte cubre las Clases 6-10 del Segundo Parcial', () => {
    const clases = new Set(questionBank.filter((q) => q.area === 'svelte').map((q) => q.clase));
    expect([...clases].sort((a, b) => a - b)).toEqual([6, 7, 8, 9, 10]);
  });

  it('examConfig refleja 30 preguntas y 120 minutos', () => {
    expect(examConfig.totalQuestions).toBe(30);
    expect(examConfig.duration).toBe(120 * 60);
    expect(examConfig.maxScore).toBe(30);
    expect(examConfig.distribution).toEqual({ mc: 10, multiple: 8, open: 6, association: 6 });
  });
});

describe('selectRandomQuestions DW2 Parcial 2 (examen de 30)', () => {
  it('devuelve 10 MC + 8 múltiple + 6 abiertas + 6 asociación equilibradas por área', () => {
    for (let i = 0; i < 10; i++) {
      const qs = selectRandomQuestions();
      expect(qs.length).toBe(30);
      expect(getBucketCounts(qs)).toEqual({
        'arq-mc': 5, 'svelte-mc': 5,
        'arq-multiple': 4, 'svelte-multiple': 4,
        'arq-open': 3, 'svelte-open': 3,
        'arq-association': 3, 'svelte-association': 3
      });
    }
  });

  it('orden por tipo (MC, múltiple, abiertas, asociación) sin ids repetidos', () => {
    const qs = selectRandomQuestions();
    expect(qs.slice(0, 10).every((q) => q.type === 'mc')).toBe(true);
    expect(qs.slice(10, 18).every((q) => q.type === 'multiple')).toBe(true);
    expect(qs.slice(18, 24).every((q) => q.type === 'open')).toBe(true);
    expect(qs.slice(24).every((q) => q.type === 'association')).toBe(true);
    expect(new Set(qs.map((q) => q.id)).size).toBe(30);
  });
});
