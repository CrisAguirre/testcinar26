/**
 * DFD SVG Renderer – v2
 * Produces a clean, vertically-centred flowchart with proper branching.
 *
 * The algorithm works in two passes:
 *   1. **Measure** – walk the AST and compute the width/height each sub-tree
 *      will require.  Decisions propagate the max width of their two branches.
 *   2. **Place** – assign absolute (x, y) positions top-down, centring each
 *      block within its allocated column.
 */

const NODE_H = 48;
const EMPTY_BODY_H = NODE_H + 12;
const DECISION_H = 56;
const V_GAP = 36;
const H_GAP = 40;
const MIN_NODE_W = 140;
const MAX_NODE_W = 280;
const CHAR_W = 7.2;          // approx px per character for label sizing
const PADDING_X = 24;        // horizontal text padding inside a shape

// ── helpers ──────────────────────────────────────────────────────────────────

function labelFor(node) {
  if (node.type === 'output')     return node.text || '';
  if (node.type === 'input')      return node.variables.join(', ');
  if (node.type === 'assignment') return node.assignments.map(a => `${a.variable} ← ${a.expression}`).join('\n');
  if (node.type === 'decision')   return node.condition || '';
  if (node.type === 'while')      return node.condition || '';
  if (node.type === 'call')       return `${node.funcName}(${node.params})`;
  if (node.type === 'newline')    return '⏎ Salto de línea';
  return '';
}

function nodeWidth(label) {
  const lines = label.split('\n');
  const longest = Math.max(...lines.map(l => l.length));
  return Math.min(MAX_NODE_W, Math.max(MIN_NODE_W, longest * CHAR_W + PADDING_X * 2));
}

// ── Pass 1: measure sub-tree widths ─────────────────────────────────────────

function measureNodes(nodes) {
  let maxW = 0;
  let totalH = 0;

  for (const node of nodes) {
    if (node.type === 'end' || node.type === 'return') break;

    const label = labelFor(node);
    const w = nodeWidth(label);
    const h = node.type === 'decision' ? DECISION_H : NODE_H;

    if (node.type === 'decision') {
      const mTrue  = measureNodes(node.trueBranch  || []);
      const mFalse = measureNodes(node.falseBranch || []);
      const branchW = Math.max(w, mTrue.width + H_GAP + mFalse.width);
      maxW = Math.max(maxW, branchW);
      const branchH = Math.max(mTrue.height, mFalse.height);
      totalH += h + V_GAP + (branchH > 0 ? branchH + V_GAP : 0);
    } else if (node.type === 'while') {
      const mBody = measureNodes(node.body || []);
      const isBodyEmpty = !(node.body && node.body.length > 0 && node.body[0].type !== 'end');
      const bodyH = isBodyEmpty ? EMPTY_BODY_H : mBody.height;
      const bodyW = isBodyEmpty ? MIN_NODE_W : mBody.width;
      const loopW = Math.max(w, bodyW) + 60; // extra for loop-back arrow
      maxW = Math.max(maxW, loopW);
      totalH += h + V_GAP + bodyH + V_GAP;
    } else {
      maxW = Math.max(maxW, w);
      totalH += h + V_GAP;
    }
  }
  return { width: maxW, height: totalH };
}

// ── Pass 2: place shapes ────────────────────────────────────────────────────

let _id = 0;

function placeNodes(nodes, cx, startY, shapes, links, dropZones, parentId, basePath = []) {
  let y = startY;
  let prevId = parentId;
  // Primer shape real colocado en ESTE nivel (no búsqueda por texto).
  // Antes se buscaba por texto y no contemplaba Asignación/call,
  // por eso el link Sí/No apuntaba a (0,0) = esquina del plano.
  let firstPlacedId = null;

  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    const nodePath = [...basePath, i];
    
    // Create a drop zone immediately before this node
    dropZones.push({ targetList: nodes, index: i, cx, cy: y - V_GAP / 2 });

    if (node.type === 'end' || node.type === 'return') break;

    const id = `n${_id++}`;
    if (firstPlacedId === null) firstPlacedId = id;
    const label = labelFor(node);
    const w = nodeWidth(label);

    // ── Decision ────────────────────────────────────────────────────────
    if (node.type === 'decision') {
      const h = DECISION_H;
      shapes.push({ id, type: 'decision', text: label, x: cx, y, width: w, height: h, path: nodePath });
      if (prevId) links.push(makeLink(prevId, id, shapes));

      // Garantizar arrays para que las ramas vacías también acepten drops
      if (!Array.isArray(node.trueBranch)) node.trueBranch = [];
      if (!Array.isArray(node.falseBranch)) node.falseBranch = [];

      const mTrue  = measureNodes(node.trueBranch  || []);
      const mFalse = measureNodes(node.falseBranch || []);

      const leftW  = Math.max(MIN_NODE_W, mTrue.width);
      const rightW = Math.max(MIN_NODE_W, mFalse.width);

      const branchY = y + h + V_GAP;

      // TRUE branch (left side)
      const trueCx = cx - leftW / 2 - H_GAP / 2;
      let trueLastId = null;
      let trueEndY = branchY;
      if (node.trueBranch && node.trueBranch.length > 0 && node.trueBranch[0].type !== 'end') {
        const res = placeNodes(node.trueBranch, trueCx, branchY, shapes, links, dropZones, null, [...nodePath, 'true']);
        trueLastId = res.lastId;
        trueEndY = res.endY;
        // link decision → first true node
        links.push(makeSideLink(id, res.firstId, shapes, 'Sí', 'left'));
      } else {
        trueLastId = id;
        links.push(makeLabelledVertLink(id, null, shapes, 'Sí', 'left', cx, y + h, trueCx, branchY));
      }

      // FALSE branch (right side)
      const falseCx = cx + rightW / 2 + H_GAP / 2;
      let falseLastId = null;
      let falseEndY = branchY;
      if (node.falseBranch && node.falseBranch.length > 0 && node.falseBranch[0].type !== 'end') {
        const res = placeNodes(node.falseBranch, falseCx, branchY, shapes, links, dropZones, null, [...nodePath, 'false']);
        falseLastId = res.lastId;
        falseEndY = res.endY;
        links.push(makeSideLink(id, res.firstId, shapes, 'No', 'right'));
      } else {
        falseLastId = id;
        links.push(makeLabelledVertLink(id, null, shapes, 'No', 'right', cx, y + h, falseCx, branchY));
      }

      // Merge point
      const mergeY = Math.max(trueEndY, falseEndY) + V_GAP;
      const mergeId = `merge_${id}`;
      // invisible merge point
      shapes.push({ id: mergeId, type: 'merge', text: '', x: cx, y: mergeY, width: 0, height: 0 });

      if (trueLastId && trueLastId !== id) {
        links.push(makeMergeLink(trueLastId, mergeId, shapes, cx));
      } else if (trueLastId === id) {
        // empty true branch – draw line from branch entry down to merge
        links.push({ sourceX: trueCx, sourceY: branchY, targetX: cx, targetY: mergeY });
      }

      if (falseLastId && falseLastId !== id) {
        links.push(makeMergeLink(falseLastId, mergeId, shapes, cx));
      } else if (falseLastId === id) {
        links.push({ sourceX: falseCx, sourceY: branchY, targetX: cx, targetY: mergeY });
      }

      // Ramas vacías: crear zona de soltado visible en el punto medio
      // para permitir arrastrar Lectura/Salida/Asignación dentro del Sí/No.
      // Sin esto, una Decisión recién creada era imposible de llenar con drag&drop.
      const isTrueEmpty = !(node.trueBranch.length > 0 && node.trueBranch[0].type !== 'end');
      const isFalseEmpty = !(node.falseBranch.length > 0 && node.falseBranch[0].type !== 'end');
      if (isTrueEmpty) {
        dropZones.push({ targetList: node.trueBranch, index: 0, cx: trueCx, cy: (branchY + mergeY) / 2 });
      }
      if (isFalseEmpty) {
        dropZones.push({ targetList: node.falseBranch, index: 0, cx: falseCx, cy: (branchY + mergeY) / 2 });
      }

      y = mergeY;
      prevId = mergeId;

    // ── While loop ──────────────────────────────────────────────────────
    } else if (node.type === 'while') {
      const h = DECISION_H;
      shapes.push({ id, type: 'while', text: label, x: cx, y, width: w, height: h, path: nodePath });
      if (prevId) links.push(makeLink(prevId, id, shapes));

      if (!Array.isArray(node.body)) node.body = [];
      const isBodyEmpty = !(node.body.length > 0 && node.body[0].type !== 'end');
      const bodyY = y + h + V_GAP;
      if (!isBodyEmpty) {
        const res = placeNodes(node.body, cx, bodyY, shapes, links, dropZones, null, [...nodePath, 'body']);
        // Link from while down to first body node with label 'Sí'
        if (res.firstId) {
          links.push({ ...makeLink(id, res.firstId, shapes), label: 'Sí' });
        }
        // loop-back arrow from last body node back to while
        if (res.lastId) {
          links.push(makeLoopBack(res.lastId, id, shapes, cx, w));
        }
        y = res.endY + V_GAP;
      } else {
        // Cuerpo vacío: zona dedicada visible y holgada para arrastrar componentes dentro del Mientras
        const emptyH = EMPTY_BODY_H;
        const dropY = bodyY + emptyH / 2;
        // Flecha "Sí" desde el Mientras hacia el interior del cuerpo
        links.push({
          sourceX: cx,
          sourceY: y + h,
          targetX: cx,
          targetY: bodyY,
          label: 'Sí'
        });
        dropZones.push({ targetList: node.body, index: 0, cx, cy: dropY });
        y = bodyY + emptyH + V_GAP;
      }

      const exitId = `exit_${id}`;
      shapes.push({ id: exitId, type: 'merge', text: '', x: cx, y, width: 0, height: 0 });
      links.push(makeExitWhile(id, exitId, shapes, cx, w, y));
      prevId = exitId;

    // ── Standard blocks ─────────────────────────────────────────────────
    } else {
      let shapeType = 'process';
      if (node.type === 'output')     shapeType = 'output';
      if (node.type === 'input')      shapeType = 'input';
      if (node.type === 'call')       shapeType = 'call';
      if (node.type === 'newline')    shapeType = 'newline';

      shapes.push({ id, type: shapeType, text: label, x: cx, y, width: w, height: NODE_H, path: nodePath });
      if (prevId) links.push(makeLink(prevId, id, shapes));

      y += NODE_H + V_GAP;
      prevId = id;
    }
  }

  // If the branch doesn't end with a terminal, add a drop zone at the very end of the list
  if (nodes.length === 0 || (nodes[nodes.length - 1].type !== 'end' && nodes[nodes.length - 1].type !== 'return')) {
    dropZones.push({ targetList: nodes, index: nodes.length, cx, cy: y - V_GAP / 2 });
  }

  return { lastId: prevId, endY: y, firstId: firstPlacedId };
}

// ── Link builders ───────────────────────────────────────────────────────────

function getCenter(id, shapes) {
  const s = shapes.find(sh => sh.id === id);
  if (!s) return { cx: 0, top: 0, bottom: 0, left: 0, right: 0 };
  return {
    cx: s.x,
    top: s.y,
    bottom: s.y + s.height,
    left: s.x - s.width / 2,
    right: s.x + s.width / 2
  };
}

function makeLink(fromId, toId, shapes) {
  const from = getCenter(fromId, shapes);
  const to = getCenter(toId, shapes);
  return { sourceX: from.cx, sourceY: from.bottom, targetX: to.cx, targetY: to.top };
}

function makeSideLink(fromId, toId, shapes, label, side) {
  const from = getCenter(fromId, shapes);
  const to = getCenter(toId, shapes);
  const sx = side === 'left' ? from.left : from.right;
  return { sourceX: sx, sourceY: from.top + (from.bottom - from.top) / 2, targetX: to.cx, targetY: to.top, label };
}

function makeLabelledVertLink(fromId, toId, shapes, label, side, cx, sy, tx, ty) {
  const from = getCenter(fromId, shapes);
  const sx = side === 'left' ? from.left : from.right;
  return { sourceX: sx, sourceY: from.top + (from.bottom - from.top) / 2, targetX: tx, targetY: ty, label };
}

function makeMergeLink(fromId, mergeId, shapes, mergeCx) {
  const from = getCenter(fromId, shapes);
  return { sourceX: from.cx, sourceY: from.bottom, targetX: mergeCx, targetY: getCenter(mergeId, shapes).top };
}

function makeLoopBack(fromId, whileId, shapes, cx, w) {
  const from = getCenter(fromId, shapes);
  const to = getCenter(whileId, shapes);
  return {
    sourceX: from.cx, sourceY: from.bottom,
    targetX: to.cx, targetY: to.top,
    isLoop: true,
    loopOffsetX: w / 2 + 30
  };
}

function makeExitWhile(whileId, exitId, shapes, cx, w, exitY) {
  const from = getCenter(whileId, shapes);
  return {
    sourceX: from.right, sourceY: from.top + (from.bottom - from.top) / 2,
    targetX: cx, targetY: exitY,
    label: 'No'
  };
}

// ── Public entry point ──────────────────────────────────────────────────────

export function buildRenderData(ast) {
  _id = 0;
  const shapes = [];
  const links = [];
  const dropZones = [];

  // Measure total width
  const m = measureNodes(ast.nodes);
  const canvasW = Math.max(600, m.width + 200);
  const centerX = canvasW / 2;

  // Start terminal
  shapes.push({ id: 'start', type: 'terminal', text: 'Inicio', x: centerX, y: 30, width: MIN_NODE_W, height: NODE_H });

  const result = placeNodes(ast.nodes, centerX, 30 + NODE_H + V_GAP, shapes, links, dropZones, 'start');

  // End terminal
  const endY = result.endY + V_GAP / 2;
  shapes.push({ id: 'end', type: 'terminal', text: 'Fin', x: centerX, y: endY, width: MIN_NODE_W, height: NODE_H });
  if (result.lastId) {
    links.push(makeLink(result.lastId, 'end', shapes));
  }

  // Los diagramas con ramas laterales (Nivel 6/7) pueden exceder el ancho
  // estimado por measureNodes(). Recalculamos los límites REALES de figuras
  // y enlaces, centramos el contenido y añadimos padding al viewBox para que
  // nada quede recortado.
  const PAD = 40;
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  for (const s of shapes) {
    minX = Math.min(minX, s.x - s.width / 2);
    maxX = Math.max(maxX, s.x + s.width / 2);
    minY = Math.min(minY, s.y);
    maxY = Math.max(maxY, s.y + s.height);
  }
  for (const l of links) {
    for (const x of [l.sourceX, l.targetX]) {
      if (Number.isFinite(x)) { minX = Math.min(minX, x); maxX = Math.max(maxX, x); }
    }
    for (const y of [l.sourceY, l.targetY]) {
      if (Number.isFinite(y)) { minY = Math.min(minY, y); maxY = Math.max(maxY, y); }
    }
  }

  if (!Number.isFinite(minX)) { minX = 0; maxX = canvasW; }
  if (!Number.isFinite(minY)) { minY = 0; maxY = endY + NODE_H; }

  const dx = PAD - minX;
  const dy = PAD - minY;
  if (dx !== 0 || dy !== 0) {
    for (const s of shapes) { s.x += dx; s.y += dy; }
    for (const l of links) {
      l.sourceX += dx; l.sourceY += dy;
      l.targetX += dx; l.targetY += dy;
    }
    for (const z of dropZones) { z.cx += dx; z.cy += dy; }
  }

  const width = Math.max(600, maxX - minX + PAD * 2);
  const height = maxY - minY + PAD * 2;

  return { shapes, links, dropZones, width, height };
}
