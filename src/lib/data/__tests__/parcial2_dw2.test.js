import { describe, it, expect } from 'vitest';
import { questionBank, examConfig, selectRandomQuestions, getBucketCounts, getBankStats } from '../parcial2_dw2.js';

describe('banco parcial 2 DW2 (80 preguntas Svelte, clases 1-10)', () => {
  it('tiene 80 preguntas con ids únicos 1-80', () => {
    expect(questionBank.length).toBe(80);
    const ids = questionBank.map((q) => q.id).sort((a, b) => a - b);
    expect(ids).toEqual(Array.from({ length: 80 }, (_, i) => i + 1));
  });

  it('todas son de Svelte y cubren las clases 1 a 10', () => {
    expect(questionBank.every((q) => q.tema === 'Svelte')).toBe(true);
    const clases = new Set(questionBank.map((q) => q.clase));
    expect([...clases].sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  it('27 MC + 21 múltiple + 16 abiertas + 16 asociación', () => {
    const stats = getBankStats();
    expect(stats.byType).toEqual({ mc: 27, multiple: 21, open: 16, association: 16 });
    expect(stats.total).toBe(80);
  });

  it('esquemas válidos y rúbricas en abiertas', () => {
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

  it('examConfig: 30 preguntas, 90 min, banco de 80', () => {
    expect(examConfig.totalQuestions).toBe(30);
    expect(examConfig.duration).toBe(90 * 60);
    expect(examConfig.bankSize).toBe(80);
    expect(examConfig.maxScore).toBe(30);
    expect(examConfig.distribution).toEqual({ mc: 10, multiple: 8, open: 6, association: 6 });
  });
});

describe('selectRandomQuestions DW2 Parcial 2 (examen de 30)', () => {
  it('devuelve 10 MC + 8 múltiple + 6 abiertas + 6 asociación, sin repetidos', () => {
    for (let i = 0; i < 20; i++) {
      const qs = selectRandomQuestions();
      expect(qs.length).toBe(30);
      expect(getBucketCounts(qs)).toEqual({ mc: 10, multiple: 8, open: 6, association: 6 });
      expect(new Set(qs.map((q) => q.id)).size).toBe(30);
    }
  });

  it('orden por tipo (MC, múltiple, abiertas, asociación)', () => {
    const qs = selectRandomQuestions();
    expect(qs.slice(0, 10).every((q) => q.type === 'mc')).toBe(true);
    expect(qs.slice(10, 18).every((q) => q.type === 'multiple')).toBe(true);
    expect(qs.slice(18, 24).every((q) => q.type === 'open')).toBe(true);
    expect(qs.slice(24).every((q) => q.type === 'association')).toBe(true);
  });
});
