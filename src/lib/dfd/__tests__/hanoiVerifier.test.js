import { describe, it, expect } from 'vitest';
import { simulateHanoi, verifyHanoiDfd, expectedMoveCount, formatMove } from '../hanoiVerifier.js';

describe('simulación de Torres de Hanoi', () => {
  it('genera 2ⁿ-1 movimientos y respeta la recursión', () => {
    for (const n of [1, 2, 3, 4]) {
      const moves = simulateHanoi(n);
      expect(moves).toHaveLength(expectedMoveCount(n));
      expect(moves[0]).toMatchObject({ paso: 1, desde: 'O', disco: 1 });
    }
  });

  it('para 3 discos la secuencia clásica termina en el poste destino', () => {
    const moves = simulateHanoi(3);
    expect(moves.map((m) => `${m.desde}->${m.hasta}`)).toEqual([
      'O->D', 'O->A', 'D->A', 'O->D', 'A->O', 'A->D', 'O->D'
    ]);
    expect(formatMove(moves[0])).toContain('Mover disco 1 de O hasta D');
  });
});

describe('verificación estructural del .dfd', () => {
  it('acepta un código con MoverTorre recursivo', () => {
    const text = `
      MoverTorre 1,3,2,Cuántos
      MoverTorre O, D, A, n
      n > 0
      MoverTorre O, A, D, n-1
      'Mover disco de ', O, ' hasta ', D
      MoverTorre A, D, O, n-1
    `;
    const result = verifyHanoiDfd(text);
    expect(result.ok).toBe(true);
    expect(result.checks.every((c) => c.ok)).toBe(true);
  });

  it('rechaza un código sin recursión', () => {
    const result = verifyHanoiDfd("Leer n\nEscribir 'hola'");
    expect(result.ok).toBe(false);
    expect(result.callCount).toBe(0);
  });
});
