import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parseDfd } from '../parser.js';
import { buildRenderData } from '../renderer.js';

function bounds(render) {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const s of render.shapes) {
    minX = Math.min(minX, s.x - s.width / 2);
    maxX = Math.max(maxX, s.x + s.width / 2);
    minY = Math.min(minY, s.y);
    maxY = Math.max(maxY, s.y + s.height);
  }
  return { minX, maxX, minY, maxY };
}

describe('renderer: todo el diagrama cabe en el viewBox', () => {
  for (const level of ['nivel6', 'nivel7']) {
    const dir = `static/dfd/${level}`;
    const files = readdirSync(dir).filter((f) => f.endsWith('.dfd'));
    it(`${level} (${files.length} archivos)`, () => {
      for (const file of files) {
        const ast = parseDfd(readFileSync(join(dir, file), 'utf8'));
        const render = buildRenderData(ast);
        const b = bounds(render);
        expect(b.minX, `${file}: borde izquierdo`).toBeGreaterThanOrEqual(0);
        expect(b.minY, `${file}: borde superior`).toBeGreaterThanOrEqual(0);
        expect(b.maxX, `${file}: borde derecho`).toBeLessThanOrEqual(render.width);
        expect(b.maxY, `${file}: borde inferior`).toBeLessThanOrEqual(render.height);
      }
    });
  }
});
