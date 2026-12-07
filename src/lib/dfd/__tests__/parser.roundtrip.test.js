import { describe, it, expect } from 'vitest';
import { parseDfd, serializeDfd } from '../parser.js';

/**
 * El formato .dfd usa el código 6 tanto para el bloque de variables como para
 * los nodos de Asignación. Estos tests fijan el comportamiento para que una
 * Asignación que sea el primer paso del algoritmo no se confunda con una
 * declaración de variables (era el bug que hacía desaparecer la Asignación).
 */
describe('DFD: Asignación como primer paso (roundtrip)', () => {
  it('sin variables: la asignación inicial se conserva', () => {
    const ast = {
      variables: [],
      nodes: [
        { type: 'assignment', assignments: [{ variable: 'x', expression: '0' }] },
        { type: 'end' }
      ]
    };

    const back = parseDfd(serializeDfd(ast));

    expect(back.variables).toEqual([]);
    expect(back.nodes).toEqual(ast.nodes);
  });

  it('con variables: la asignación inicial no se absorbe como variable', () => {
    const ast = {
      variables: [{ name: 'n1', initValue: 0 }],
      nodes: [
        { type: 'assignment', assignments: [{ variable: 'n1', expression: '5' }] },
        { type: 'end' }
      ]
    };

    const back = parseDfd(serializeDfd(ast));

    expect(back.variables).toEqual([{ name: 'n1', initValue: 0 }]);
    expect(back.nodes).toEqual(ast.nodes);
  });

  it('varias asignaciones seguidas se conservan en orden', () => {
    const ast = {
      variables: [{ name: 'i', initValue: 0 }],
      nodes: [
        { type: 'assignment', assignments: [{ variable: 'i', expression: '0' }] },
        { type: 'assignment', assignments: [{ variable: 'i', expression: 'i + 1' }] },
        { type: 'end' }
      ]
    };

    const back = parseDfd(serializeDfd(ast));

    expect(back.nodes).toEqual(ast.nodes);
  });

  it('siempre serializa el bloque de variables, aunque esté vacío', () => {
    const text = serializeDfd({ variables: [], nodes: [{ type: 'end' }] });
    const lines = text.split(/\r?\n/).filter(Boolean);

    // Header (6 líneas) + bloque '6' con 0 variables + 'end'.
    expect(lines[6]).toBe('6');
    expect(lines[7]).toBe('0');
    expect(lines[8]).toBe('1');
  });

  it('un bloque de variables vacío se parsea sin variables', () => {
    const back = parseDfd(serializeDfd({ variables: [], nodes: [{ type: 'end' }] }));

    expect(back.variables).toEqual([]);
    expect(back.nodes).toEqual([{ type: 'end' }]);
  });

  it('lectura + asignación + salida se conservan', () => {
    const ast = {
      variables: [
        { name: 'n1', initValue: 0 },
        { name: 'n2', initValue: 0 }
      ],
      nodes: [
        { type: 'input', variables: ['n1', 'n2'] },
        { type: 'assignment', assignments: [{ variable: 'suma', expression: 'n1+n2' }] },
        { type: 'output', text: 'suma' },
        { type: 'end' }
      ]
    };

    const back = parseDfd(serializeDfd(ast));

    expect(back.variables).toEqual(ast.variables);
    expect(back.nodes).toEqual(ast.nodes);
  });
});
