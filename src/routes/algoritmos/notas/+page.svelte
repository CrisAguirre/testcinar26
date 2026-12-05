<script lang="ts">
  import { isAuthenticated, isAdmin } from '$lib/stores/auth';
  import { gradesApi, enrollmentApi } from '$lib/api';
  import { goto } from '$app/navigation';
  import { onMount } from 'svelte';
  import { TALLER1_META, getTaller1Rows, getTaller1Avg, getTaller1DfdStats } from '$lib/data/taller1_notas';
  import {
    buildRoster,
    lastAttemptsByEmail,
    examRow,
    scale5,
    pctClass,
    scaleClass,
    defClass,
    isP2Pending
  } from '$lib/data/notasCurso';
  import {
    PROYECTO_PERSONAL_META,
    getProjectGrade
  } from '$lib/data/proyectoPersonalAlgoritmos';

  const P1_SUBJECT = 'Algoritmos - Parcial 1';
  const P2_SUBJECT = 'Algoritmos - Parcial 2';

  let taller1 = $derived(getTaller1Rows());
  let taller1Avg = $derived(getTaller1Avg());
  let dfdStats = $derived(getTaller1DfdStats());

  $effect(() => {
    if (!$isAuthenticated) goto('/login');
  });

  interface ExamRow {
    email: string;
    name: string;
    score: number | null;
    max: number | null;
    pct: number | null;
    scale5: number | null;
    pending?: boolean;
  }

  interface TotalRow {
    email: string;
    name: string;
    p1: number | null;
    p2: number | null;
    project: number | null;
    definitiva: number | null;
    missing: string;
  }

  interface ProjectRow {
    email: string;
    name: string;
    grade: number;
  }

  let p1Rows = $state<ExamRow[]>([]);
  let p2Rows = $state<ExamRow[]>([]);
  let totalRows = $state<TotalRow[]>([]);
  let projectRows = $state<ProjectRow[]>([]);
  let loading = $state(true);
  let error = $state('');

  async function loadGrades() {
    loading = true;
    error = '';
    try {
      let all: any[] = [];
      try {
        all = await gradesApi.getAll({});
      } catch {
        all = await gradesApi.getMine();
      }

      let enrollments: any[] = [];
      if ($isAdmin) {
        try {
          enrollments = await enrollmentApi.getCourseEnrollments('algoritmos');
        } catch {
          enrollments = [];
        }
      }

      const courseGrades = (all || []).filter(
        (g: any) => g.subject === P1_SUBJECT || g.subject === P2_SUBJECT
      );
      const roster = buildRoster(enrollments, courseGrades);
      const p1Map = lastAttemptsByEmail(courseGrades, P1_SUBJECT);
      const p2Map = lastAttemptsByEmail(courseGrades, P2_SUBJECT);

      p1Rows = roster
        .map((s) => examRow(s, p1Map.get(s.email)))
        .sort((a, b) => (b.pct ?? -1) - (a.pct ?? -1));

      p2Rows = roster
        .map((s) => {
          const pending = isP2Pending(s.email);
          return { ...examRow(s, pending ? null : p2Map.get(s.email)), pending };
        })
        .sort((a, b) => (b.pct ?? -1) - (a.pct ?? -1));

      projectRows = roster
        .filter((s) => getProjectGrade(s.email) !== null)
        .map((s) => ({ email: s.email, name: s.name, grade: getProjectGrade(s.email) as number }))
        .sort((a, b) => b.grade - a.grade);

      totalRows = roster
        .map((s) => {
          const p1 = scale5(p1Map.get(s.email));
          const pendingP2 = isP2Pending(s.email);
          const p2 = pendingP2 ? null : scale5(p2Map.get(s.email));
          const project = getProjectGrade(s.email);
          let definitiva: number | null = null;
          if (p1 !== null && p2 !== null) {
            definitiva =
              project !== null
                ? 0.3 * p1 + 0.3 * p2 + 0.4 * project
                : 0.4 * p1 + 0.6 * p2;
          }
          const missing = p1 === null
            ? 'Sin P1'
            : pendingP2
              ? 'Algoritmo pendiente (chat)'
              : p2 === null
                ? 'Sin P2'
                : '—';
          return { email: s.email, name: s.name, p1, p2, project, definitiva, missing };
        })
        .sort((a, b) => {
          if (a.definitiva === null && b.definitiva === null) return a.name.localeCompare(b.name, 'es');
          if (a.definitiva === null) return 1;
          if (b.definitiva === null) return -1;
          return b.definitiva - a.definitiva;
        });
    } catch (err) {
      error = err instanceof Error ? err.message : 'Error al cargar datos';
    } finally {
      loading = false;
    }
  }

  onMount(loadGrades);

  function dfdClass(val: number | null): string {
    if (val === null) return '';
    if (val >= 4.5) return 'scale-high';
    if (val >= 3) return 'scale-mid';
    return 'scale-low';
  }

  let p1Presented = $derived(p1Rows.filter((s) => s.score !== null).length);
  let p2Graded = $derived(p2Rows.filter((s) => s.score !== null));
  let p2Presented = $derived(p2Graded.length);
  let p2Pending = $derived(p2Rows.filter((s) => s.pending).length);
  let p1AvgPct = $derived(p1Rows.length > 0 ? p1Rows.reduce((s, r) => s + (r.pct ?? 0), 0) / p1Rows.length : 0);
  let p1AvgScale = $derived(p1Rows.length > 0 ? p1Rows.reduce((s, r) => s + (r.scale5 ?? 0), 0) / p1Rows.length : 0);
  let p2AvgPct = $derived(p2Graded.length > 0 ? p2Graded.reduce((s, r) => s + (r.pct ?? 0), 0) / p2Graded.length : 0);
  let p2AvgScale = $derived(p2Graded.length > 0 ? p2Graded.reduce((s, r) => s + (r.scale5 ?? 0), 0) / p2Graded.length : 0);
  let projectAvg = $derived(projectRows.length > 0 ? projectRows.reduce((s, r) => s + r.grade, 0) / projectRows.length : 0);
  let totalAprobados = $derived(totalRows.filter((r) => r.definitiva !== null && r.definitiva >= 3).length);
  let totalReprobados = $derived(totalRows.filter((r) => r.definitiva !== null && r.definitiva < 3).length);
  let totalPendientes = $derived(totalRows.filter((r) => r.definitiva === null).length);
  let totalAvg = $derived.by(() => {
    const valid = totalRows.filter((r) => r.definitiva !== null);
    return valid.length > 0 ? valid.reduce((s, r) => s + (r.definitiva ?? 0), 0) / valid.length : 0;
  });
</script>

<svelte:head>
  <title>Notas - Algoritmos</title>
</svelte:head>

<div class="page">
  <button class="back-btn" onclick={() => goto('/algoritmos')}>
    <span>←</span> Volver a Algoritmos
  </button>

  <div class="eval-rules">
    <div class="eval-header">
      <span class="eval-icon">📋</span>
      <h2>Evaluación</h2>
    </div>
    <p class="eval-sub">Distribución porcentual de la nota definitiva del curso</p>
    <div class="eval-breakdown">
      <div class="eval-block eval-block-40">
        <div class="eval-block-inner">
          <div class="eval-block-badge">Parcial 1</div>
          <div class="eval-block-value">
            30<span class="eval-percent-sign">%</span>
          </div>
          <p class="eval-block-desc">Evaluación individual de fundamentos de algoritmos y estructuras de control.</p>
          <div class="eval-block-items">
            <div class="eval-item">
              <span class="eval-item-pct">30%</span>
              <span class="eval-item-label">Parcial 1</span>
              <span class="eval-item-sub">Evaluación individual</span>
            </div>
          </div>
        </div>
      </div>
      <div class="eval-block eval-block-60">
        <div class="eval-block-inner">
          <div class="eval-block-badge">Parcial 2</div>
          <div class="eval-block-value">
            30<span class="eval-percent-sign">%</span>
          </div>
          <p class="eval-block-desc">Evaluación individual de algoritmos, DFD y resolución de problemas.</p>
          <div class="eval-block-items">
            <div class="eval-item">
              <span class="eval-item-pct">30%</span>
              <span class="eval-item-label">Parcial 2</span>
              <span class="eval-item-sub">Evaluación individual</span>
            </div>
          </div>
        </div>
      </div>
      <div class="eval-block eval-block-proj">
        <div class="eval-block-inner">
          <div class="eval-block-badge">Proyecto</div>
          <div class="eval-block-value">
            40<span class="eval-percent-sign">%</span>
          </div>
          <p class="eval-block-desc">Proyecto personal de algoritmos: desarrollo completo y sustentación.</p>
          <div class="eval-block-items">
            <div class="eval-item">
              <span class="eval-item-pct">40%</span>
              <span class="eval-item-label">Proyecto final</span>
              <span class="eval-item-sub">Desarrollo completo</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="eval-footer">
      <span class="eval-footer-icon">💡</span>
      <span>Con proyecto: 30% Parcial 1 + 30% Parcial 2 + 40% proyecto. Sin proyecto personal: 40% Parcial 1 + 60% Parcial 2.</span>
    </div>
  </div>

  <div class="header">
    <span class="header-icon">📐</span>
    <h1>Notas — Taller 1 (06/10/2026)</h1>
    <p class="header-desc">P1–P5 selección múltiple · Ej. 6 y 7 DFD calificados sobre {TALLER1_META.dfdMax} (registro manual del docente)</p>
  </div>

  <div class="table-container">
    <table>
      <thead>
        <tr>
          <th class="col-num">#</th>
          <th class="col-name">Estudiante</th>
          <th class="col-score">P1–P5</th>
          <th class="col-pct">Ej. 6 · Monedas</th>
          <th class="col-scale">Ej. 7 · Zapatería</th>
        </tr>
      </thead>
      <tbody>
        {#each taller1 as s, i}
          <tr class="{i % 2 === 0 ? 'row-even' : 'row-odd'}">
            <td class="col-num">{i + 1}</td>
            <td class="col-name">{s.displayName}</td>
            <td class="col-score">
              <span class="score-value">{s.mc}</span>
              <span class="score-divider">/</span>
              <span class="score-max">{TALLER1_META.mcMax}</span>
            </td>
            <td class="col-pct">
              {#if s.dfd6 !== null}
                <span class="scale-badge {dfdClass(s.dfd6)}">{s.dfd6} / {TALLER1_META.dfdMax}</span>
              {:else}
                <span class="review-badge">🔍 En revisión</span>
              {/if}
            </td>
            <td class="col-scale">
              {#if s.dfd7 !== null}
                <span class="scale-badge {dfdClass(s.dfd7)}">{s.dfd7} / {TALLER1_META.dfdMax}</span>
              {:else}
                <span class="review-badge">🔍 En revisión</span>
              {/if}
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>

  <div class="summary-bar" style="margin-bottom: 2.5rem">
    <div class="summary-item">
      <span class="summary-label">Presentaron taller</span>
      <span class="summary-value">{taller1.length}</span>
    </div>
    <div class="summary-item">
      <span class="summary-label">Promedio P1–P5</span>
      <span class="summary-value highlight">{taller1Avg.toFixed(2)} / {TALLER1_META.mcMax}</span>
    </div>
    <div class="summary-item">
      <span class="summary-label">DFDs calificados</span>
      <span class="summary-value">{dfdStats.graded} / {dfdStats.total}</span>
    </div>
    <div class="summary-item">
      <span class="summary-label">DFD por calificar</span>
      <span class="summary-value">{dfdStats.pending}</span>
    </div>
  </div>

  {#if loading}
    <p class="loading-text">Cargando calificaciones...</p>
  {:else if error}
    <div class="error-msg">⚠ {error}</div>
  {:else}
    <div class="header">
      <span class="header-icon">📊</span>
      <h1>Notas — Parcial 1</h1>
      <p class="header-desc">Resultados finales del Parcial 1 de Algoritmos (último intento disponible)</p>
      {#if $isAdmin}
        <button onclick={loadGrades} class="refresh-btn" disabled={loading}>
          {loading ? 'Cargando...' : '🔄 Actualizar'}
        </button>
      {/if}
    </div>

    <div class="table-container">
      <table>
        <thead>
          <tr>
            <th class="col-num">#</th>
            <th class="col-name">Estudiante</th>
            <th class="col-score">Puntaje</th>
            <th class="col-pct">Porcentaje</th>
            <th class="col-scale">Escala 0-5</th>
          </tr>
        </thead>
        <tbody>
          {#each p1Rows as s, i}
            <tr class="{s.score === null ? 'row-missing' : ''} {i % 2 === 0 ? 'row-even' : 'row-odd'}">
              <td class="col-num">{i + 1}</td>
              <td class="col-name">{s.name}</td>
              <td class="col-score">
                {#if s.score !== null}
                  <span class="score-value">{s.score}</span>
                  <span class="score-divider">/</span>
                  <span class="score-max">{s.max}</span>
                {:else}
                  <span class="missing">—</span>
                {/if}
              </td>
              <td class="col-pct">
                {#if s.pct !== null}
                  <span class="pct-badge {pctClass(s.pct)}">{s.pct.toFixed(1)}%</span>
                {:else}
                  <span class="missing">No presentó</span>
                {/if}
              </td>
              <td class="col-scale">
                {#if s.scale5 !== null}
                  <span class="scale-badge {scaleClass(s.scale5)}">{s.scale5.toFixed(2)}</span>
                {:else}
                  <span class="missing">—</span>
                {/if}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>

    <div class="summary-bar">
      <div class="summary-item">
        <span class="summary-label">Presentaron</span>
        <span class="summary-value">{p1Presented}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">No presentaron</span>
        <span class="summary-value">{p1Rows.length - p1Presented}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Promedio grupo</span>
        <span class="summary-value highlight">{p1AvgPct.toFixed(1)}%</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Promedio escala</span>
        <span class="summary-value highlight">{p1AvgScale.toFixed(2)}</span>
      </div>
    </div>

    <div class="header section-gap">
      <span class="header-icon">📝</span>
      <h1>Notas — Parcial 2</h1>
      <p class="header-desc">Teoría, preguntas abiertas y DFD (Hanoi opcional). Último intento disponible.</p>
    </div>

    <div class="table-container">
      <table>
        <thead>
          <tr>
            <th class="col-num">#</th>
            <th class="col-name">Estudiante</th>
            <th class="col-score">Puntaje</th>
            <th class="col-pct">Porcentaje</th>
            <th class="col-scale">Escala 0-5</th>
          </tr>
        </thead>
        <tbody>
          {#each p2Rows as s, i}
            <tr class="{s.score === null ? 'row-missing' : ''} {i % 2 === 0 ? 'row-even' : 'row-odd'}">
              <td class="col-num">{i + 1}</td>
              <td class="col-name">{s.name}</td>
              <td class="col-score">
                {#if s.score !== null}
                  <span class="score-value">{s.score}</span>
                  <span class="score-divider">/</span>
                  <span class="score-max">{s.max}</span>
                {:else}
                  <span class="missing">—</span>
                {/if}
              </td>
              <td class="col-pct">
                {#if s.pending}
                  <span class="missing">Algoritmo pendiente (chat)</span>
                {:else if s.pct !== null}
                  <span class="pct-badge {pctClass(s.pct)}">{s.pct.toFixed(1)}%</span>
                {:else}
                  <span class="missing">No presentó</span>
                {/if}
              </td>
              <td class="col-scale">
                {#if s.scale5 !== null}
                  <span class="scale-badge {scaleClass(s.scale5)}">{s.scale5.toFixed(2)}</span>
                {:else}
                  <span class="missing">—</span>
                {/if}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>

    {#if p2Rows.some((s) => s.pending)}
      <p class="table-note">
        ⏳ Algoritmo pendiente de revisión por chat:
        {p2Rows.filter((s) => s.pending).map((s) => s.name).join(', ')}.
        La nota se registrará cuando el docente la revise.
      </p>
    {/if}

    <div class="summary-bar">
      <div class="summary-item">
        <span class="summary-label">Presentaron</span>
        <span class="summary-value">{p2Presented}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">No presentaron</span>
        <span class="summary-value">{p2Rows.length - p2Presented - p2Pending}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Promedio grupo</span>
        <span class="summary-value highlight">{p2AvgPct.toFixed(1)}%</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Promedio escala</span>
        <span class="summary-value highlight">{p2AvgScale.toFixed(2)}</span>
      </div>
    </div>

    <div class="header section-gap">
      <span class="header-icon">💻</span>
      <h1>Proyecto personal</h1>
      <p class="header-desc">{PROYECTO_PERSONAL_META.note}</p>
    </div>

    <div class="table-container">
      <table>
        <thead>
          <tr>
            <th class="col-num">#</th>
            <th class="col-name">Estudiante</th>
            <th class="col-scale">Nota / {PROYECTO_PERSONAL_META.max}</th>
          </tr>
        </thead>
        <tbody>
          {#each projectRows as s, i}
            <tr class="{i % 2 === 0 ? 'row-even' : 'row-odd'}">
              <td class="col-num">{i + 1}</td>
              <td class="col-name">{s.name}</td>
              <td class="col-scale">
                <span class="scale-badge {scaleClass(s.grade)}">{s.grade.toFixed(1)}</span>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>

    <div class="summary-bar">
      <div class="summary-item">
        <span class="summary-label">Con proyecto</span>
        <span class="summary-value">{projectRows.length}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Promedio proyecto</span>
        <span class="summary-value highlight">{projectAvg.toFixed(2)}</span>
      </div>
    </div>

    <div class="header section-gap">
      <span class="header-icon">🏁</span>
      <h1>Cuadro total — Definitiva</h1>
      <p class="header-desc">Con proyecto: 30% P1 + 30% P2 + 40% proyecto · Sin proyecto: 40% P1 + 60% P2. Cada parcial se lleva a escala 0–5.</p>
    </div>

    <div class="table-container">
      <table>
        <thead>
          <tr>
            <th class="col-num">#</th>
            <th class="col-name">Estudiante</th>
            <th class="col-score">P1 /5</th>
            <th class="col-score">P2 /5</th>
            <th class="col-score">Proyecto /5</th>
            <th class="col-scale">Definitiva</th>
            <th class="col-pct">Estado</th>
          </tr>
        </thead>
        <tbody>
          {#each totalRows as s, i}
            <tr class="{s.definitiva === null ? 'row-missing' : ''} {i % 2 === 0 ? 'row-even' : 'row-odd'}">
              <td class="col-num">{i + 1}</td>
              <td class="col-name">{s.name}</td>
              <td class="col-score">
                {#if s.p1 !== null}
                  <span class="scale-badge {scaleClass(s.p1)}">{s.p1.toFixed(2)}</span>
                {:else}
                  <span class="missing">—</span>
                {/if}
              </td>
              <td class="col-score">
                {#if s.p2 !== null}
                  <span class="scale-badge {scaleClass(s.p2)}">{s.p2.toFixed(2)}</span>
                {:else}
                  <span class="missing">—</span>
                {/if}
              </td>
              <td class="col-score">
                {#if s.project !== null}
                  <span class="scale-badge {scaleClass(s.project)}">{s.project.toFixed(1)}</span>
                {:else}
                  <span class="missing">—</span>
                {/if}
              </td>
              <td class="col-scale">
                {#if s.definitiva !== null}
                  <span class="def-badge {defClass(s.definitiva)}">{s.definitiva.toFixed(2)}</span>
                {:else}
                  <span class="pending-badge">⏳ Pendiente</span>
                {/if}
              </td>
              <td class="col-pct">
                {#if s.definitiva === null}
                  <span class="missing">{s.missing}</span>
                {:else if s.definitiva >= 3}
                  <span class="pct-badge pct-high">Aprobado</span>
                {:else}
                  <span class="pct-badge pct-low">Reprobado</span>
                {/if}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>

    <div class="summary-bar">
      <div class="summary-item">
        <span class="summary-label">Aprobados</span>
        <span class="summary-value">{totalAprobados}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Reprobados</span>
        <span class="summary-value">{totalReprobados}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Pendientes</span>
        <span class="summary-value">{totalPendientes}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Promedio definitiva</span>
        <span class="summary-value highlight">{totalAvg.toFixed(2)}</span>
      </div>
    </div>
  {/if}
</div>

<style>
  .page {
    max-width: 800px;
    margin: 0 auto;
    width: 100%;
  }

  .back-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    color: var(--color-text-secondary);
    padding: 0.4rem 1rem;
    border-radius: 20px;
    font-size: 0.82rem;
    cursor: pointer;
    margin-bottom: 1.5rem;
    transition: border-color 0.2s ease, transform 0.15s ease;
  }

  .back-btn:hover {
    color: var(--color-text-primary);
    border-color: var(--color-accent);
    transform: translateX(-3px);
  }

  .header {
    text-align: center;
    margin-bottom: 2rem;
    position: relative;
  }

  .section-gap {
    margin-top: 3rem;
  }

  .header-icon {
    font-size: 2.5rem;
    display: block;
    margin-bottom: 0.5rem;
  }

  h1 {
    font-size: 1.5rem;
    margin: 0 0 0.5rem;
    color: var(--color-text-primary);
  }

  .header-desc {
    font-size: 0.9rem;
    color: var(--color-text-secondary);
    margin: 0;
  }

  .refresh-btn {
    margin-top: 0.75rem;
    padding: 0.4rem 1rem;
    background: var(--color-accent, #ff3e00);
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 0.82rem;
    font-weight: 700;
    cursor: pointer;
    transition: opacity 0.2s;
  }

  .refresh-btn:hover { opacity: 0.9; }
  .refresh-btn:disabled { opacity: 0.5; cursor: not-allowed; }

  .loading-text, .error-msg {
    text-align: center;
    padding: 2rem;
    font-size: 0.95rem;
  }

  .error-msg {
    color: var(--color-error-text);
    background: var(--color-error-bg);
    border-radius: 8px;
  }

  .table-container {
    background: var(--color-surface);
    border-radius: 12px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
    overflow: hidden;
    margin-bottom: 1.5rem;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.9rem;
  }

  thead th {
    background: #1e3a5f;
    color: white;
    padding: 0.85rem 1rem;
    font-weight: 700;
    font-size: 0.82rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    text-align: left;
  }

  tbody td {
    padding: 0.75rem 1rem;
    border-bottom: 1px solid #f1f5f9;
  }

  tr:last-child td {
    border-bottom: none;
  }

  .row-even td { background: var(--color-surface-alt); }
  .row-odd td { background: var(--color-surface); }
  .row-missing td { opacity: 0.7; }

  .col-num { width: 40px; text-align: center; color: var(--color-text-secondary); font-weight: 600; }
  .col-name { font-weight: 600; color: var(--color-text-primary); }
  .col-score { text-align: center; }

  .score-value { font-weight: 800; font-size: 1.05rem; color: var(--color-info-text); }
  .score-divider { color: var(--color-text-secondary); margin: 0 2px; }
  .score-max { color: var(--color-text-secondary); font-weight: 600; }

  .col-pct { text-align: center; }

  .pct-badge {
    display: inline-block;
    padding: 0.2rem 0.7rem;
    border-radius: 20px;
    font-weight: 700;
    font-size: 0.85rem;
  }

  .pct-high { background: var(--color-success-bg); color: var(--color-success-text); }
  .pct-mid { background: var(--color-warning-bg); color: var(--color-warning-text); }
  .pct-low { background: var(--color-error-bg); color: var(--color-error-text); }

  .col-scale { text-align: center; }

  .scale-badge {
    display: inline-block;
    padding: 0.2rem 0.7rem;
    border-radius: 20px;
    font-weight: 700;
    font-size: 0.85rem;
  }

  .scale-high { background: var(--color-success-bg); color: var(--color-success-text); }
  .scale-mid { background: var(--color-warning-bg); color: var(--color-warning-text); }
  .scale-low { background: var(--color-error-bg); color: var(--color-error-text); }

  .def-badge {
    display: inline-block;
    padding: 0.3rem 0.95rem;
    border-radius: 20px;
    font-weight: 900;
    font-size: 1.02rem;
    letter-spacing: 0.01em;
  }

  .pending-badge {
    display: inline-block;
    padding: 0.2rem 0.7rem;
    border-radius: 20px;
    font-weight: 700;
    font-size: 0.8rem;
    background: var(--color-warning-bg);
    color: var(--color-warning-text);
    border: 1px dashed #f59e0b;
    white-space: nowrap;
  }

  .missing { color: var(--color-text-secondary); font-style: italic; font-size: 0.85rem; }

  .review-badge {
    display: inline-block;
    padding: 0.2rem 0.7rem;
    border-radius: 20px;
    font-weight: 700;
    font-size: 0.8rem;
    background: var(--color-warning-bg);
    color: var(--color-warning-text);
    border: 1px dashed #f59e0b;
    white-space: nowrap;
  }

  .summary-bar {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 0.75rem;
  }

  .summary-item {
    background: var(--color-surface);
    border-radius: 10px;
    padding: 1rem;
    text-align: center;
    box-shadow: 0 1px 6px rgba(0, 0, 0, 0.05);
  }

  .summary-label {
    display: block;
    font-size: 0.72rem;
    color: var(--color-text-secondary);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    margin-bottom: 0.3rem;
  }

  .summary-value {
    display: block;
    font-size: 1.3rem;
    font-weight: 800;
    color: var(--color-text-primary);
  }

  .summary-value.highlight { color: var(--color-info-text); }

  .eval-rules {
    background: linear-gradient(135deg, var(--color-info-bg), #dbeafe, var(--color-info-bg));
    border: 2px solid #93c5fd;
    border-radius: var(--radius-xl);
    padding: 1.75rem;
    margin-bottom: 2rem;
    box-shadow: 0 2px 20px rgba(59, 130, 246, 0.1);
    animation: evalFadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  }

  @keyframes evalFadeIn {
    from { opacity: 0; transform: translateY(16px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .eval-header {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin-bottom: 0.35rem;
  }

  .eval-icon {
    font-size: 1.6rem;
  }

  .eval-header h2 {
    font-size: 1.15rem;
    margin: 0;
    color: var(--color-info-text);
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .eval-sub {
    font-size: 0.85rem;
    color: var(--color-text-secondary);
    margin: 0 0 1.25rem 2.2rem;
  }

  .eval-breakdown {
    display: flex;
    gap: 1.5rem;
    justify-content: center;
    flex-wrap: wrap;
    margin-bottom: 1rem;
  }

  .eval-block {
    flex: 1;
    min-width: 240px;
    max-width: 340px;
    border-radius: var(--radius-lg);
    padding: 0;
    text-align: center;
    position: relative;
    overflow: hidden;
    transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
  }

  .eval-block:hover {
    transform: translateY(-4px);
  }

  .eval-block-40:hover {
    box-shadow: 0 8px 28px rgba(59, 130, 246, 0.35);
  }

  .eval-block-60:hover {
    box-shadow: 0 8px 28px rgba(139, 92, 246, 0.35);
  }

  .eval-block-inner {
    padding: 1.5rem 1.25rem 1.25rem;
    position: relative;
    z-index: 1;
  }

  .eval-block::before {
    content: '';
    position: absolute;
    inset: 0;
    opacity: 0.08;
    background: radial-gradient(ellipse at center, white 0%, transparent 70%);
    pointer-events: none;
  }

  .eval-block-40 {
    background: linear-gradient(135deg, #3b82f6, #1d4ed8);
    color: white;
    box-shadow: 0 4px 16px rgba(59, 130, 246, 0.25);
  }

  .eval-block-60 {
    background: linear-gradient(135deg, #8b5cf6, #6d28d9);
    color: white;
    box-shadow: 0 4px 16px rgba(139, 92, 246, 0.25);
  }

  .eval-block-proj {
    background: linear-gradient(135deg, #10b981, #047857);
    color: white;
    box-shadow: 0 4px 16px rgba(16, 185, 129, 0.25);
  }

  .eval-block-proj:hover {
    box-shadow: 0 8px 28px rgba(16, 185, 129, 0.35);
  }

  .eval-block-badge {
    display: inline-block;
    font-size: 0.65rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    background: var(--color-surface);
    padding: 0.2rem 0.8rem;
    border-radius: 999px;
    margin-bottom: 0.75rem;
    backdrop-filter: blur(4px);
  }

  .eval-block-value {
    font-size: 2.6rem;
    font-weight: 900;
    line-height: 1;
    margin-bottom: 0.5rem;
    text-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  }

  .eval-percent-sign {
    font-size: 1.4rem;
    font-weight: 600;
    opacity: 0.7;
    vertical-align: super;
    margin-left: 0.05rem;
  }

  .eval-block-desc {
    font-size: 0.78rem;
    line-height: 1.5;
    opacity: 0.85;
    margin: 0 0 1rem;
    max-width: 260px;
    margin-left: auto;
    margin-right: auto;
  }

  .eval-block-items {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    flex-wrap: wrap;
  }

  .eval-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.1rem;
  }

  .eval-item-pct {
    font-size: 1.1rem;
    font-weight: 800;
    background: var(--color-surface);
    padding: 0.15rem 0.7rem;
    border-radius: 999px;
    backdrop-filter: blur(4px);
  }

  .eval-item-label {
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    opacity: 0.95;
  }

  .eval-item-sub {
    font-size: 0.62rem;
    font-weight: 500;
    opacity: 0.6;
    text-transform: lowercase;
  }

  .eval-plus {
    font-size: 1.4rem;
    font-weight: 700;
    opacity: 0.7;
    padding: 0 0.2rem;
  }

  .eval-footer {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    justify-content: center;
    font-size: 0.82rem;
    color: var(--color-text-secondary);
    background: var(--color-surface);
    border-radius: var(--radius-md);
    padding: 0.6rem 1rem;
    backdrop-filter: blur(4px);
    border: 1px solid rgba(147, 197, 253, 0.3);
  }

  .eval-footer-icon {
    font-size: 1.1rem;
  }

  @media (max-width: 640px) {
    table { font-size: 0.78rem; }
    thead th, tbody td { padding: 0.5rem 0.6rem; }
    .summary-bar { grid-template-columns: repeat(2, 1fr); }
    .col-scale { display: none; }
  }
</style>
