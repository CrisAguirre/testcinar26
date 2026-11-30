<script lang="ts">
  import { isAuthenticated, currentUser } from '$lib/stores/auth';
  import { goto } from '$app/navigation';

  $effect(() => {
    if (!$isAuthenticated) { goto('/login'); return; }
    const role = $currentUser?.role;
    if (role !== 'admin' && role !== 'coordinator' && role !== 'teacher') goto('/');
  });

  let activeTab = $state('estado');

  const normas = [
    { nombre: 'Ley 115 de 1994', descripcion: 'Ley General de Educación', entidad: 'Ministerio de Educación', estado: 'Vigente' },
    { nombre: 'Decreto 1075 de 2015', descripcion: 'Decreto Único Reglamentario del Sector Educación', entidad: 'Ministerio de Educación', estado: 'Vigente' },
    { nombre: 'Resolución 001 de 2026', descripcion: 'Actualización lineamientos TIC', entidad: 'Secretaría de Educación', estado: 'En revisión' }
  ];

  const cumplimiento = [
    { programa: 'Técnico en Sistemas', norma: 'Ley 115 de 1994', estado: 'Cumple 100%', accion: 'Ninguna' },
    { programa: 'Técnico en Sistemas', norma: 'Resolución 001 de 2026', estado: 'Cumple 80%', accion: 'Actualizar sílabos de programación' },
    { programa: 'Técnico en Diseño Gráfico', norma: 'Decreto 1075 de 2015', estado: 'Cumple 100%', accion: 'Ninguna' }
  ];

  const tabs = [
    { id: 'estado', icon: '📜', label: 'Estado de Normas' },
    { id: 'descargas', icon: '📥', label: 'Descargas' },
    { id: 'instituto', icon: '🏫', label: 'Estado del Instituto' }
  ];
</script>

<svelte:head>
  <title>Normativa Vigente — Cinar Sistemas</title>
</svelte:head>

<div class="banner">
  <div class="banner-bg"></div>
  <div class="banner-inner">
    <nav class="admin-top-nav">
      <button class="nav-btn" onclick={() => goto('/admin')}><span>🏠</span> Panel</button>
      <button class="nav-btn" onclick={() => goto('/admin/planeacion')}><span>📅</span> Planeación</button>
      <button class="nav-btn" onclick={() => goto('/admin/registro-academico')}><span>📝</span> Registro</button>
      <button class="nav-btn" onclick={() => goto('/admin/capacitaciones')}><span>🎓</span> Capacitaciones</button>
      <button class="nav-btn" onclick={() => goto('/admin/normativa')}><span>📜</span> Normativa</button>
      <button class="nav-btn" onclick={() => goto('/admin/soporte')}><span>🛟</span> Soporte</button>
    </nav>
    <div class="banner-content">
      <img class="banner-logo" src="/logo.png" alt="Cinar Sistemas" />
      <div class="banner-text">
        <span class="banner-icon">📜</span>
        <h1>Normativa Vigente</h1>
        <p class="banner-desc">Leyes y directrices del MEN y Secretaría de Educación</p>
      </div>
    </div>
    <div class="banner-decor">
      <span class="code-sym sym-1">📜</span>
      <span class="code-sym sym-2">🏛️</span>
      <span class="code-sym sym-3">⚖️</span>
      <span class="code-sym sym-4">✓</span>
      <span class="code-sym sym-5">📖</span>
      <span class="code-sym sym-6">🏫</span>
      <span class="code-sym sym-7">📋</span>
      <span class="code-sym sym-8">📥</span>
    </div>
  </div>
</div>

<div class="page">
  <div class="tabs">
    {#each tabs as tab}
      <button class="tab" class:active={activeTab === tab.id} onclick={() => activeTab = tab.id}>
        <span class="tab-icon">{tab.icon}</span>
        {tab.label}
      </button>
    {/each}
  </div>

  {#if activeTab === 'estado'}
    <div class="card fade-in">
      <h2>📜 Estado Actual de Normativas</h2>
      <p class="card-text">Leyes y decretos vigentes que rigen los programas académicos.</p>
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Norma</th>
              <th>Descripción</th>
              <th>Entidad</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {#each normas as n}
              <tr>
                <td><strong>{n.nombre}</strong></td>
                <td>{n.descripcion}</td>
                <td>{n.entidad}</td>
                <td>
                  <span class="badge {n.estado === 'Vigente' ? 'badge-green' : 'badge-yellow'}">
                    {n.estado}
                  </span>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>
  {/if}

  {#if activeTab === 'descargas'}
    <div class="card fade-in">
      <h2>📥 Documentos Descargables</h2>
      <p class="card-text">Acceso rápido a normativas oficiales y formatos institucionales.</p>
      <ul class="doc-list">
        <li>
          <span class="doc-icon">📥</span>
          <div class="doc-info">
            <strong>Compendio de Leyes Educativas (PDF)</strong>
            <span>Versión 2026 actualizada con las últimas resoluciones.</span>
          </div>
          <button class="action-btn">Descargar</button>
        </li>
        <li>
          <span class="doc-icon">📥</span>
          <div class="doc-info">
            <strong>PEI - Proyecto Educativo Institucional</strong>
            <span>Documento maestro de Cinar Sistemas.</span>
          </div>
          <button class="action-btn">Descargar</button>
        </li>
      </ul>
    </div>
  {/if}

  {#if activeTab === 'instituto'}
    <div class="card fade-in">
      <h2>🏫 Estado de Cinar Sistemas frente a Normativas</h2>
      <p class="card-text">Seguimiento de cumplimiento por programa académico.</p>
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Programa Académico</th>
              <th>Norma Aplicada</th>
              <th>Nivel de Cumplimiento</th>
              <th>Plan de Acción</th>
            </tr>
          </thead>
          <tbody>
            {#each cumplimiento as c}
              <tr>
                <td><strong>{c.programa}</strong></td>
                <td>{c.norma}</td>
                <td>
                  <span class="badge {c.estado.includes('100%') ? 'badge-green' : 'badge-yellow'}">
                    {c.estado}
                  </span>
                </td>
                <td>{c.accion}</td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>
  {/if}
</div>

<style>
  /* ── Banner ── */
  .banner { position: relative; width: 100vw; margin-left: calc(-50vw + 50%); overflow: hidden; }
  .banner-bg {
    position: absolute; inset: 0;
    background: linear-gradient(135deg, #F59E0B, #D97706, #B45309, #D97706, #F59E0B);
    background-size: 400% 400%; animation: gradientShift 15s ease infinite; z-index: 0;
  }
  @keyframes gradientShift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
  .banner-inner { position: relative; z-index: 1; max-width: 720px; margin: 0 auto; padding: 1.5rem 1rem 2rem; }
  .banner-content { display: flex; align-items: center; justify-content: center; gap: 1.5rem; text-align: left; }
  .banner-logo { width: 72px; height: 72px; object-fit: contain; border-radius: 16px; filter: drop-shadow(0 0 8px rgba(255,255,255,0.15)); animation: logoFloat 4s ease-in-out infinite, logoGlow 3s ease-in-out infinite; }
  @keyframes logoFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
  @keyframes logoGlow { 0%, 100% { filter: drop-shadow(0 0 8px rgba(255,255,255,0.15)); } 50% { filter: drop-shadow(0 0 18px rgba(255,255,255,0.35)); } }
  .banner-text { flex: 1; color: white; }
  .banner-icon { font-size: 2rem; display: block; margin-bottom: 0.35rem; animation: bannerIconFloat 3s ease-in-out infinite; filter: drop-shadow(0 0 6px rgba(255,255,255,0.2)); }
  @keyframes bannerIconFloat { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-8px) scale(1.1); } }
  h1 {
    font-size: 1.55rem; margin: 0 0 0.35rem; font-weight: 700; letter-spacing: -0.02em;
    background: linear-gradient(135deg, var(--color-surface), var(--color-warning-bg), var(--color-surface-alt), var(--color-surface)); background-size: 300% 300%;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    color: transparent;
    animation: bannerTitleGrad 5s ease infinite; filter: drop-shadow(0 0 12px rgba(253,230,138,0.3));
  }
  @keyframes bannerTitleGrad { 0%, 100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
  .banner-desc { font-size: 0.85rem; color: var(--color-surface); margin: 0; animation: descFadeIn 1s 0.3s cubic-bezier(0.16,1,0.3,1) both; }
  @keyframes descFadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

  .admin-top-nav { display: flex; gap: 0.5rem; margin-bottom: 1.25rem; flex-wrap: wrap; }
  .nav-btn {
    display: inline-flex; align-items: center; gap: 0.35rem;
    background: var(--color-surface); border: 1px solid rgba(255,255,255,0.2);
    color: var(--color-surface); padding: 0.35rem 0.8rem; border-radius: 20px;
    font-size: 0.78rem; cursor: pointer; transition: all 0.2s; font-weight: 500;
  }
  .nav-btn:hover { background: var(--color-surface); color: white; transform: translateY(-2px); border-color: var(--color-surface); }

  .banner-decor { position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: 0; }
  .code-sym { position: absolute; font-size: 1.2rem; opacity: 0.1; }
  .sym-1 { top: 8%; left: 8%; animation: codeDrift 7s 0.5s ease-in-out infinite; }
  .sym-2 { bottom: 12%; left: 20%; animation: codeDrift 8s 1.2s ease-in-out infinite; }
  .sym-3 { top: 45%; left: 5%; animation: codeDrift 6s 2s ease-in-out infinite; }
  .sym-4 { bottom: 20%; right: 25%; animation: codeDrift 9s 0.8s ease-in-out infinite; }
  .sym-5 { top: 25%; right: 8%; animation: codeDrift 7.5s 1.8s ease-in-out infinite; }
  .sym-6 { bottom: 8%; right: 35%; animation: codeDrift 8.5s 3s ease-in-out infinite; }
  .sym-7 { top: 50%; left: 50%; animation: codeDrift 10s 0.3s ease-in-out infinite; }
  .sym-8 { top: 15%; right: 40%; animation: codeDrift 9s 1.5s ease-in-out infinite; }
  @keyframes codeDrift { 0%, 100% { transform: translateY(0) rotate(0deg); } 25% { transform: translateY(-12px) rotate(2deg); } 50% { transform: translateY(-6px) rotate(-1deg); } 75% { transform: translateY(-16px) rotate(1deg); } }

  /* ── Page ── */
  .page { max-width: 720px; margin: 0 auto; width: 100%; padding: 1.5rem 1rem 3rem; }

  /* ── Tabs (premium) ── */
  .tabs {
    display: flex; gap: 0.35rem; margin-bottom: 1.5rem; padding: 0.35rem;
    background: var(--color-surface-alt); border-radius: 12px; overflow-x: auto;
  }
  .tab {
    padding: 0.55rem 1rem; border: none; background: transparent;
    font-size: 0.82rem; font-weight: 500; color: var(--color-text-secondary);
    cursor: pointer; border-radius: 8px; transition: all 0.25s cubic-bezier(0.16,1,0.3,1);
    white-space: nowrap; display: flex; align-items: center; gap: 0.35rem;
  }
  .tab:hover { -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    color: transparent; background: var(--color-surface); }
  .tab.active {
    color: var(--color-warning-text); background: var(--color-surface); font-weight: 600;
    box-shadow: 0 2px 8px rgba(217,119,6,0.12), 0 1px 3px rgba(0,0,0,0.06);
  }
  .tab-icon { font-size: 0.95rem; }

  /* ── Card ── */
  .card {
    background: var(--color-surface); border-radius: 16px; padding: 2rem;
    box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -2px rgba(0,0,0,0.025);
    border: 1px solid rgba(0,0,0,0.04);
  }
  .fade-in { animation: fadeIn 0.4s cubic-bezier(0.16,1,0.3,1); }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }

  .card h2 { margin: 0 0 0.5rem; font-size: 1.15rem; -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    color: transparent; font-weight: 600; }
  .card-text { font-size: 0.9rem; color: var(--color-text-secondary); margin: 0 0 1.5rem; }

  /* ── Table ── */
  .table-wrapper { overflow-x: auto; border-radius: 10px; border: 1px solid #e2e8f0; }
  table { width: 100%; border-collapse: collapse; font-size: 0.85rem; }
  thead { background: linear-gradient(135deg, var(--color-surface-alt), var(--color-surface-alt)); }
  th { text-align: left; padding: 0.75rem 1rem; font-weight: 600; color: var(--color-text-secondary); border-bottom: 2px solid #e2e8f0; }
  td { padding: 0.75rem 1rem; border-bottom: 1px solid #f1f5f9; color: var(--color-text-primary); }
  tr { transition: background 0.15s; }
  tr:hover { background: var(--color-warning-bg); }

  .badge {
    display: inline-flex; align-items: center; gap: 0.25rem; padding: 0.25rem 0.65rem; border-radius: 999px;
    font-size: 0.75rem; font-weight: 600;
  }
  .badge-green { background: var(--color-success-bg); color: var(--color-success-text); }
  .badge-yellow { background: var(--color-warning-bg); color: var(--color-warning-text); }

  .action-btn {
    background: var(--color-surface-alt); color: var(--color-text-secondary); border: none; padding: 0.4rem 0.8rem;
    border-radius: 6px; font-size: 0.8rem; font-weight: 500; cursor: pointer; transition: all 0.2s;
  }
  .action-btn:hover { background: var(--color-surface-alt); -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    color: transparent; }

  .doc-list { list-style: none; padding: 0; margin: 0; }
  .doc-list li {
    display: flex; align-items: center; gap: 1rem; padding: 1rem 0;
    border-bottom: 1px solid #f1f5f9;
  }
  .doc-list li:last-child { border-bottom: none; }
  .doc-icon { font-size: 1.5rem; }
  .doc-info { flex: 1; display: flex; flex-direction: column; gap: 0.2rem; }
  .doc-info strong { -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    color: transparent; font-size: 0.95rem; }
  .doc-info span { color: var(--color-text-secondary); font-size: 0.85rem; }

  @media (max-width: 600px) {
    .card { padding: 1.5rem; }
    .tabs { gap: 0.2rem; padding: 0.25rem; }
    .tab { padding: 0.45rem 0.7rem; font-size: 0.78rem; }
    .banner-content { flex-direction: column; text-align: center; }
    h1 { font-size: 1.3rem; }
    .doc-list li { flex-wrap: wrap; }
  }
</style>
