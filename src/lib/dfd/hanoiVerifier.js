/**
 * Verificador independiente de Torres de Hanoi.
 * No modifica el parser ni el ejecutor general del editor: comprueba que el
 * código .dfd cargado tenga la estructura recursiva de Hanoi y simula la pila
 * de llamadas para mostrar la secuencia de movimientos esperada.
 */

/** Simula MoverTorre(O, D, A, n) y devuelve los movimientos en orden. */
export function simulateHanoi(n, origen = 'O', destino = 'D', auxiliar = 'A') {
  const total = Math.max(0, Math.min(12, Math.floor(Number(n) || 0)));
  const moves = [];

  function mover(desde, hasta, disco) {
    moves.push({ paso: moves.length + 1, disco, desde, hasta });
  }

  function recursivo(k, o, d, a) {
    if (k <= 0) return;
    recursivo(k - 1, o, a, d);
    mover(o, d, k);
    recursivo(k - 1, a, d, o);
  }

  recursivo(total, origen, destino, auxiliar);
  return moves;
}

/**
 * Comprueba la estructura del archivo .dfd.
 * Se basa en patrones del texto (incluido el código FreeDFD crudo), porque el
 * parser del editor no conserva la definición de funciones (código 10).
 */
export function verifyHanoiDfd(text = '') {
  const value = String(text || '');
  const normalized = value.toLowerCase();
  const callCount = (normalized.match(/movertorre/g) || []).length;
  const decrementCount = (normalized.match(/n\s*-\s*1/g) || []).length;
  const hasGuard = /(n\s*>\s*0|n\s*<>\s*0|si\s+n|n\s*=\s*0)/.test(normalized);
  const hasOutput = normalized.includes('mover disco de') && normalized.includes('hasta');

  const checks = [
    { label: 'Función/lamadas MoverTorre presentes (≥ 3)', ok: callCount >= 3 },
    { label: 'Llamadas recursivas con n-1 (≥ 2)', ok: decrementCount >= 2 },
    { label: 'Condición de parada sobre n', ok: hasGuard },
    { label: 'Salida «Mover disco de … hasta …»', ok: hasOutput }
  ];

  return {
    ok: checks.every((check) => check.ok),
    checks,
    callCount,
    decrementCount
  };
}

export function expectedMoveCount(n) {
  const total = Math.max(0, Math.min(12, Math.floor(Number(n) || 0)));
  return Math.pow(2, total) - 1;
}

export function formatMove(move) {
  return `${String(move.paso).padStart(2, '0')}. Mover disco ${move.disco} de ${move.desde} hasta ${move.hasta}`;
}
