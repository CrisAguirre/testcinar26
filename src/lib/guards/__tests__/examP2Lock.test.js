// Guardas de fecha del Parcial 2 (frontend). Espejo de schedule.js en el backend.
import { describe, it, expect, vi, afterEach } from 'vitest';
import {
  ALGO_P2_PREP_OPEN,
  ALGO_P2_PREP_CLOSE,
  ALGO_P2_EVAL_START,
  ALGO_P2_EVAL_END,
  DW2P2_PREP_OPEN,
  DW2P2_PREP_CLOSE,
  DW2P2_EVAL_START,
  DW2P2_EVAL_END,
  getP2Window,
  isP2LockedFor
} from '../examLock.js';

const setTime = (iso) => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(iso));
};

afterEach(() => vi.useRealTimers());

const ESTUDIANTE = { role: 'student', email: 'algo2@cinar.edu.co' };
const ADMIN = { role: 'admin' };
const JAIRON = { role: 'student', email: 'algo5@cinar.edu.co' };
const DAVID = { role: 'student', email: 'algo10@cinar.edu.co' };
const DAVID_SANTIAGO = { role: 'student', email: 'algo11@cinar.edu.co' };
const DEMO2 = { role: 'student', email: 'demo2@cinar.edu.co' };
const ANDRES_OJEDA = { role: 'student', email: 'g.ojeda@cinar.edu.co' };
const DIEGO_AZAIN = { role: 'student', email: 'd.azain@cinar.edu.co' };
const HAROLD = { role: 'student', email: 'h.quiroz@cinar.edu.co' };
const VERONICA = { role: 'student', email: 'algo1@cinar.edu.co' };
const IVAN = { role: 'student', email: 'algo3@cinar.edu.co' };
const JULIAN = { role: 'student', email: 'jd.reina@cinar.edu.co' };

describe('constantes del Parcial 2 (hora Colombia, UTC-5)', () => {
  it('Algoritmos: simulacro 30/11 08:00 → 01/12 18:30 y evaluación 01/12 18:30 → medianoche', () => {
    expect(ALGO_P2_PREP_OPEN.toISOString()).toBe('2026-11-30T13:00:00.000Z');
    expect(ALGO_P2_PREP_CLOSE.toISOString()).toBe('2026-12-01T23:30:00.000Z');
    expect(ALGO_P2_EVAL_START.toISOString()).toBe('2026-12-01T23:30:00.000Z');
    expect(ALGO_P2_EVAL_END.toISOString()).toBe('2026-12-02T04:59:59.000Z');
  });

  it('DW2: simulacro 01/12 08:00 → 18:30 y evaluación 02/12 18:30-20:30', () => {
    expect(DW2P2_PREP_OPEN.toISOString()).toBe('2026-12-01T13:00:00.000Z');
    expect(DW2P2_PREP_CLOSE.toISOString()).toBe('2026-12-02T23:30:00.000Z');
    expect(DW2P2_EVAL_START.toISOString()).toBe('2026-12-02T23:30:00.000Z');
    expect(DW2P2_EVAL_END.toISOString()).toBe('2026-12-03T01:30:00.000Z');
  });
});

describe('getP2Window / isP2LockedFor', () => {
  it('Algoritmos abre el simulacro el 30/11 y la evaluación el 01/12 hasta medianoche', () => {
    setTime('2026-11-30T07:59:59-05:00');
    expect(getP2Window('algo', ESTUDIANTE).kind).toBe('closed');
    expect(isP2LockedFor('algo', ESTUDIANTE)).toBe(true);
    setTime('2026-11-30T08:00:00-05:00');
    expect(getP2Window('algo', ESTUDIANTE).kind).toBe('preparacion');
    expect(isP2LockedFor('algo', ESTUDIANTE)).toBe(false);
    setTime('2026-12-01T18:30:00-05:00');
    expect(getP2Window('algo', ESTUDIANTE).kind).toBe('evaluacion');
    setTime('2026-12-01T23:59:59-05:00');
    expect(getP2Window('algo', ESTUDIANTE).kind).toBe('evaluacion');
    setTime('2026-12-02T00:00:01-05:00');
    expect(getP2Window('algo', ESTUDIANTE).kind).toBe('closed');
  });

  it('DW2 abre el simulacro el 01/12 y la evaluación el 02/12', () => {
    setTime('2026-12-01T08:00:00-05:00');
    expect(getP2Window('dw2', ESTUDIANTE).kind).toBe('preparacion');
    setTime('2026-12-02T18:29:59-05:00');
    expect(getP2Window('dw2', ESTUDIANTE).kind).toBe('preparacion');
    setTime('2026-12-02T18:30:00-05:00');
    expect(getP2Window('dw2', ESTUDIANTE).kind).toBe('evaluacion');
    setTime('2026-12-02T20:30:01-05:00');
    expect(getP2Window('dw2', ESTUDIANTE).kind).toBe('closed');
  });

  it('Jairo y David tienen simulacro anticipado desde el 29/11 (solo ellos)', () => {
    setTime('2026-11-29T12:00:00-05:00');
    for (const user of [JAIRON, DAVID]) {
      expect(getP2Window('algo', user).kind).toBe('preparacion');
      expect(isP2LockedFor('algo', user)).toBe(false);
    }
    expect(getP2Window('algo', ESTUDIANTE).kind).toBe('closed');
  });

  it('David Santiago tiene simulacro y evaluación habilitados hasta el 01/12', () => {
    setTime('2026-11-30T08:00:00-05:00');
    expect(getP2Window('algo', DAVID_SANTIAGO).kind).toBe('habilitado');
    setTime('2026-12-01T23:59:59-05:00');
    expect(getP2Window('algo', DAVID_SANTIAGO).kind).toBe('habilitado');
    setTime('2026-12-02T00:00:01-05:00');
    expect(getP2Window('algo', DAVID_SANTIAGO).kind).toBe('closed');
  });

  it('Andrés Ojeda tiene la evaluación P2 extendida hasta el 02/12 a medianoche', () => {
    setTime('2026-12-01T19:00:00-05:00');
    expect(getP2Window('algo', ANDRES_OJEDA).kind).toBe('evaluacion');
    setTime('2026-12-02T23:00:00-05:00');
    expect(getP2Window('algo', ANDRES_OJEDA).kind).toBe('evaluacion');
    setTime('2026-12-03T00:00:01-05:00');
    expect(getP2Window('algo', ANDRES_OJEDA).kind).toBe('closed');
  });

  it('Diego Azain y Harold Quiroz tienen DW2 P2 hasta el 03/12 a medianoche', () => {
    for (const user of [DIEGO_AZAIN, HAROLD]) {
      setTime('2026-12-02T21:00:00-05:00');
      expect(getP2Window('dw2', user).kind).toBe('habilitado');
      setTime('2026-12-03T23:59:59-05:00');
      expect(getP2Window('dw2', user).kind).toBe('habilitado');
      setTime('2026-12-04T00:00:01-05:00');
      expect(getP2Window('dw2', user).kind).toBe('closed');
    }
  });

  it('Verónica tiene Algoritmos P2 hasta el 06/12; Iván y Julián no', () => {
    setTime('2026-12-06T23:59:59-05:00');
    expect(getP2Window('algo', VERONICA).kind).toBe('habilitado');
    expect(isP2LockedFor('algo', VERONICA)).toBe(false);
    setTime('2026-12-07T00:00:01-05:00');
    expect(getP2Window('algo', VERONICA).kind).toBe('closed');
    expect(isP2LockedFor('algo', VERONICA)).toBe(true);

    setTime('2026-12-06T10:00:00-05:00');
    for (const user of [IVAN, JULIAN]) {
      expect(getP2Window('algo', user).kind).toBe('closed');
      expect(isP2LockedFor('algo', user)).toBe(true);
    }
  });

  it('DEMO 2 tiene simulacro y evaluación de DW2 habilitados hasta el 01/12', () => {
    setTime('2026-11-30T08:00:00-05:00');
    expect(getP2Window('dw2', DEMO2).kind).toBe('habilitado');
    setTime('2026-12-01T23:59:59-05:00');
    expect(getP2Window('dw2', DEMO2).kind).toBe('habilitado');
    setTime('2026-12-02T00:00:01-05:00');
    expect(getP2Window('dw2', DEMO2).kind).toBe('closed');
  });

  it('el admin nunca está bloqueado', () => {
    setTime('2026-11-29T12:00:00-05:00');
    expect(isP2LockedFor('algo', ADMIN)).toBe(false);
    expect(isP2LockedFor('dw2', ADMIN)).toBe(false);
  });
});
