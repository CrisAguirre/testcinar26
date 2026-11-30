<script lang="ts">
  import { goto } from '$app/navigation';
  import { fade, slide } from 'svelte/transition';
  import { TRUEX_RF, TRUEX_RNF } from '$lib/data/truex_reqs';

  let activeWeek = $state<number | null>(1);
  let activeRole = $state(0);

  const roleWeeks = [
    'Transversal · semanas 1–6',
    'Fuerte en semana 1, luego integración',
    'En paralelo · semanas 2–3',
    'En paralelo · semanas 2–4',
    'Transversal desde semana 1',
    'Semanas 2–6'
  ];

  const schedule = [
    {
      week: 1,
      title: 'Semana 1: Tareas semanales iniciales',
      tasks: [
        'Frontend: proponer logos, logotipos, paleta de colores e interfaz de dashboard.',
        'Backend: proponer plan de trabajo de acuerdo a lista consolidada de requerimientos.',
        'Testing: investigar librerías para auditoría frontend y backend.',
        'Requerimientos: consolidar lista de requerimientos funcionales y no funcionales.'
      ]
    },
    {
      week: 2,
      title: 'Semanas 2–3: Núcleo en paralelo',
      tasks: [
        'Registro, login y perfiles.',
        'Publicación de objetos con fotos, descripción, categoría y "qué busco a cambio".',
        'Búsqueda, filtros y favoritos.',
        'Maquetación del diseño general y de las pantallas principales.'
      ]
    },
    {
      week: 4,
      title: 'Semana 4: Flujo de intercambio',
      tasks: [
        'Solicitudes de intercambio (enviar, aceptar, rechazar).',
        'Calificaciones tras un intercambio completado.',
        'Panel admin básico: gestionar usuarios y publicaciones.',
        'Al final de la semana, primera integración de todos los módulos.'
      ]
    },
    {
      week: 5,
      title: 'Semana 5: Extras y estabilización',
      tasks: [
        'Coincidencias automáticas en versión simple: cruzar lo que ofrece cada usuario con lo que busca otro por categoría y etiquetas.',
        'Chat, solo si el núcleo ya funciona. Una alternativa más ligera son mensajes dentro de cada solicitud, sin tiempo real.',
        'Pruebas, corrección de errores y despliegue.'
      ]
    },
    {
      week: 6,
      title: 'Semana 6: Cierre',
      tasks: [
        'Congelar el código (solo se corrigen errores).',
        'Preparar los datos de demostración y el guion de la demo.',
        'Ensayos de la presentación y documentación final.'
      ]
    }
  ];

  function toggleWeek(week: number) {
    activeWeek = activeWeek === week ? null : week;
  }

  const roles = [
    {
      icon: '🧭',
      title: 'Project Manager',
      who: 'Docente (tú)',
      count: '1 persona',
      focus: 'Backlog, cronograma 6 semanas, desbloqueo e integración semanal.',
      tasks: ['Prioriza el backlog y define qué se recorta', 'Valida la integración de cada semana', 'Coordina la demo final y la documentación']
    },
    {
      icon: '📐',
      title: 'Analista de Requerimientos / Tech Lead',
      who: 'Jeison Stiven Martinez Zambra',
      count: 'Semana 1 fuerte, luego integración',
      focus: 'Define y normaliza requerimientos técnicos: modelo Mongo, contrato API y wireframes.',
      tasks: ['Modelo de datos y endpoints (contrato API)', 'Wireframes de pantallas clave y convenciones', 'TAREA SEMANA: definir los requerimientos de la app de manera general — entrega miércoles 30 de septiembre', 'Desde semana 2 apoya integración y panel admin']
    },
    {
      icon: '🎨',
      title: 'Frontend Dev',
      who: 'David Alejandro Garcia Enriquez + Jairo Daniel Zambrano Valleid',
      count: '2 estudiantes · En paralelo semanas 2–3',
      focus: 'React: maquetación, búsqueda, filtros, favoritos, perfiles y solicitudes.',
      tasks: ['Pantallas principales y diseño general en React', 'Búsqueda, filtros, favoritos y perfiles', 'Consumo de la API según contrato']
    },
    {
      icon: '🔧',
      title: 'Backend Dev',
      who: 'Andres Felipe Meza Leon',
      count: 'En paralelo semanas 2–4',
      focus: 'Node + Express + MongoDB: auth, publicaciones, solicitudes, calificaciones.',
      tasks: ['Registro, login y perfiles (API)', 'Publicaciones, solicitudes y calificaciones', 'Panel admin API y coincidencias simples']
    },
    {
      icon: '🧪',
      title: 'QA / DevOps (Testing y Despliegues)',
      who: 'Diego Sebastian Azain Moran + Harold Esteban Quiroz Alvarez',
      count: '2 estudiantes · Transversal desde semana 1',
      focus: 'Plan de pruebas, integración continua y despliegues Vercel + Render + Atlas.',
      tasks: ['Pruebas y corrección desde la semana 2', 'Despliegues y datos de demostración', 'Guion de demo y estabilización semana 5']
    },
    {
      icon: '📣',
      title: 'Mercadeo y Lanzamiento',
      who: 'Danilo Andrés Lopez Peñafiel',
      count: '1 estudiante · Desde semana 2',
      focus: 'Difusión, marca y demo: que TrueX Trade se entienda, se vea bien y llegue a usuarios.',
      tasks: ['Estrategia de difusión y piezas promocionales (posts, marca)', 'Video pitch y apoyo en el guion de la demo final', 'Presentación de lanzamiento del proyecto', 'Métricas simples de la demo (visitas, registros)']
    }
  ];
</script>

<svelte:head>
  <title>Proyecto Colaborativo - Desarrollo Web 2</title>
</svelte:head>

<div class="page" in:fade={{duration: 200}}>
  <button class="back-btn" onclick={() => goto('/desarrollo-web-2')}>
    <span>←</span> Volver a Desarrollo Web 2
  </button>

  <header class="hero">
    <span class="hero-badge">🤝 Proyecto colaborativo · DW2</span>
    <h1>TrueX Trade <span>Intercambios P2P</span></h1>
    <p>
      Plataforma para intercambiar objetos en desuso: búsqueda, filtros, favoritos, perfiles,
      solicitudes, calificaciones, coincidencias simples y panel admin. Chat en tiempo real solo como extra.
    </p>
    <div class="hero-meta">
      <span>📅 6 semanas</span>
      <span>👥 7 estudiantes + docente PM</span>
      <span>⚛️ React · Node · MongoDB</span>
    </div>
  </header>

  <section class="block">
    <span class="eyebrow">01 — Base técnica</span>
    <h2>Stack tecnológico</h2>
    <div class="stack-grid">
      <div class="stack-card svelte">
        <div class="stack-icon">⚛️</div>
        <h3>Frontend</h3>
        <p>React</p>
        <span class="stack-note">Búsqueda · Filtros · Perfiles</span>
      </div>
      <div class="stack-card node">
        <div class="stack-icon">🟢</div>
        <h3>Backend</h3>
        <p>Node + Express</p>
        <span class="stack-note">Auth · API · Solicitudes</span>
      </div>
      <div class="stack-card mongo">
        <div class="stack-icon">🍃</div>
        <h3>Base de datos</h3>
        <p>MongoDB</p>
        <span class="stack-note">Atlas · Modelo TrueX Trade</span>
      </div>
    </div>
    <div class="deploy-strip">
      <span>🚀 Despliegue:</span>
      <strong>Vercel</strong><span class="dot">·</span>
      <strong>Render</strong><span class="dot">·</span>
      <strong>MongoDB Atlas</strong>
    </div>
  </section>

  <section class="block">
    <span class="eyebrow">02 — Equipo</span>
    <h2>Roles (8 personas)</h2>
    <p class="roles-intro">
      Tú (docente) como Project Manager. El analista normaliza en semana 1 y luego se suma a integración;
      QA/DevOps es transversal desde el inicio para no acumular pruebas ni despliegue al final.
      Equipo TrueX Trade (7): Diego + Harold (QA), Jeison (analista), David + Jairo (frontend), Felipe (backend),
      Danilo (mercadeo y lanzamiento).
      William David Salas Lasso queda fuera del proyecto.
    </p>
    <div class="role-tabs" role="tablist" aria-label="Roles del proyecto">
      {#each roles as role, ri}
        <button
          role="tab"
          aria-selected={activeRole === ri}
          class="role-tab"
          class:active={activeRole === ri}
          onclick={() => activeRole = ri}
        >
          <span class="role-tab-icon">{role.icon}</span>
          <span class="role-tab-label">{role.title}</span>
        </button>
      {/each}
    </div>
    {#key activeRole}
      {@const role = roles[activeRole]}
      <div class="role-card role-panel" role="tabpanel" in:fade={{ duration: 180 }}>
        <div class="role-top">
          <span class="role-icon">{role.icon}</span>
          <div>
            <h3>{role.title}</h3>
            <span class="role-who">{role.who} · {role.count}</span>
          </div>
          <span class="role-weeks">{roleWeeks[activeRole]}</span>
        </div>
        <p class="role-focus">{role.focus}</p>
        <ul>
          {#each role.tasks as t}
            <li>{t}</li>
          {/each}
        </ul>
      </div>
    {/key}
  </section>

  <div class="main-content">
    <section class="block timeline-section">
      <span class="eyebrow">03 — Plan</span>
      <h2>Cronograma (6 semanas)</h2>
      <div class="timeline">
        {#each schedule as item}
          <!-- svelte-ignore a11y_click_events_have_key_events -->
          <!-- svelte-ignore a11y_no_static_element_interactions -->
          <div class="timeline-item" class:active={activeWeek === item.week} onclick={() => toggleWeek(item.week)}>
            <div class="timeline-marker"></div>
            <div class="timeline-content">
              <div class="timeline-header">
                <h3>{item.title}</h3>
                <span class="chevron" class:open={activeWeek === item.week}>▼</span>
              </div>
              {#if activeWeek === item.week}
                <div class="timeline-body" transition:slide={{duration: 250}}>
                  <ul>
                    {#each item.tasks as task}
                      <li>{task}</li>
                    {/each}
                  </ul>
                </div>
              {/if}
            </div>
          </div>
        {/each}
      </div>
    </section>

    <aside class="recommendations-sidebar">
      <div class="info-card work">
        <div class="card-header">
          <span class="card-icon">📌</span>
          <h3>Acuerdos de trabajo</h3>
        </div>
        <ul>
          <li><strong>Integración cada viernes:</strong> nada se queda en rama más de una semana.</li>
          <li><strong>Ramas por módulo</strong> + <code>main</code> protegida; PR con revisión de otro equipo.</li>
          <li><strong>Contrato API primero:</strong> si cambia un endpoint, se avisa en el grupo el mismo día.</li>
        </ul>
      </div>

      <div class="info-card warning">
        <div class="card-header">
          <span class="card-icon">✂️</span>
          <h3>¿Qué recortar?</h3>
        </div>
        <ul>
          <li><strong>Reportes avanzados</strong> del admin → opcional.</li>
          <li><strong>Chat realtime</strong> → extra; alternativa: mensajes por solicitud.</li>
          <li><strong>Matching</strong> → regla simple por categoría/etiquetas.</li>
        </ul>
      </div>

      <div class="info-card tips">
        <div class="card-header">
          <span class="card-icon">⏱️</span>
          <h3>Recomendaciones</h3>
        </div>
        <ul>
          <li>Integración semanal para no descubrir fallos en semana 5.</li>
          <li>Responsables de integración y despliegue desde el día 1.</li>
          <li>2 estudiantes por módulo (frontend/backend) + diseño y pruebas cubiertos.</li>
        </ul>
      </div>
    </aside>
  </div>

  <section class="block">
    <span class="eyebrow">04 — Requerimientos</span>
    <h2>Lista consolidada del analista</h2>
    <p class="roles-intro">
      Levantamiento de Jeison (semana 1): {TRUEX_RF.length} funcionales y {TRUEX_RNF.length} no funcionales.
      Se conservan los números originales del documento del equipo.
    </p>
    <div class="req-grid">
      <div class="req-col">
        <h3>⚙️ Funcionales ({TRUEX_RF.length})</h3>
        <ul class="req-list">
          {#each TRUEX_RF as r}
            <li><span class="req-id">RF-{String(r.id).padStart(2, '0')}</span> <strong>{r.title}:</strong> {r.detail}</li>
          {/each}
        </ul>
      </div>
      <div class="req-col">
        <h3>🧩 No funcionales ({TRUEX_RNF.length})</h3>
        <ul class="req-list">
          {#each TRUEX_RNF as r}
            <li><span class="req-id rnf">RNF-{String(r.id).padStart(2, '0')}</span> <strong>{r.title}:</strong> {r.detail}</li>
          {/each}
        </ul>
      </div>
    </div>
  </section>
</div>

<style>
  .page {
    max-width: 1000px;
    margin: 0 auto;
    padding: 2rem 1.5rem 5rem;
    width: 100%;
  }

  .back-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    background: transparent;
    border: none;
    color: var(--color-text-secondary);
    padding: 0;
    font-size: 0.85rem;
    font-weight: 500;
    cursor: pointer;
    margin-bottom: 2rem;
    transition: color 0.2s;
  }

  .back-btn:hover {
    color: var(--color-error-text);
  }

  .hero {
    text-align: center;
    margin-bottom: 2.5rem;
    background: linear-gradient(to bottom, var(--color-error-bg), transparent);
    border: 1px solid #fecaca;
    border-radius: 20px;
    padding: 2.5rem 1.5rem 2rem;
  }

  .hero-badge {
    display: inline-block;
    font-size: 0.78rem;
    font-weight: 700;
    color: var(--color-error-text);
    background: var(--color-surface);
    border: 1px solid #fecaca;
    padding: 0.3rem 0.9rem;
    border-radius: 999px;
    margin-bottom: 1rem;
  }

  .hero h1 {
    font-size: 2.5rem;
    color: var(--color-text-primary);
    margin: 0 0 0.75rem 0;
    letter-spacing: -0.03em;
  }

  .hero h1 span {
    color: var(--color-error-text);
    background: linear-gradient(135deg, #DC2626, #f87171);
    color: var(--color-text-primary);
  }

  .hero p {
    color: var(--color-text-secondary);
    font-size: 1.05rem;
    max-width: 720px;
    margin: 0 auto 1.25rem;
    line-height: 1.6;
  }

  .hero-meta {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.5rem;
  }

  .hero-meta span {
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--color-text-primary);
    background: var(--color-surface);
    border: 1px solid #e2e8f0;
    border-radius: 999px;
    padding: 0.35rem 0.85rem;
  }

  .block {
    margin-bottom: 2.5rem;
  }

  .block h2 {
    font-size: 1.4rem;
    color: var(--color-text-primary);
    margin: 0.35rem 0 1rem 0;
  }

  .eyebrow {
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--color-error-text);
  }

  .stack-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1.5rem;
  }

  .stack-card {
    background: var(--color-surface);
    border: 1px solid #e2e8f0;
    border-radius: 16px;
    padding: 1.5rem;
    text-align: center;
    transition: transform 0.2s, box-shadow 0.2s;
    box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
  }

  .stack-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);
  }

  .stack-icon {
    font-size: 2.5rem;
    margin-bottom: 1rem;
  }

  .stack-card h3 {
    margin: 0 0 0.5rem 0;
    color: var(--color-text-primary);
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .stack-card p {
    margin: 0;
    font-size: 1.25rem;
    font-weight: 600;
  }

  .svelte p { color: #ff3e00; }
  .node p { color: var(--color-success-text); }
  .mongo p { color: #0d9488; }

  .stack-note {
    display: block;
    margin-top: 0.5rem;
    font-size: 0.78rem;
    color: var(--color-text-secondary);
    font-weight: 500;
  }

  .deploy-strip {
    margin-top: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 0.5rem;
    background: #0f172a;
    color: var(--color-text-secondary);
    border-radius: 12px;
    padding: 0.8rem 1rem;
    font-size: 0.85rem;
  }

  .deploy-strip .dot {
    opacity: 0.4;
  }

  .main-content {
    display: grid;
    grid-template-columns: 3fr 2fr;
    gap: 2rem;
    align-items: start;
  }

  @media (max-width: 860px) {
    .main-content {
      grid-template-columns: 1fr;
    }
  }

  .timeline-section h2 {
    font-size: 1.4rem;
    color: var(--color-text-primary);
    margin: 0.35rem 0 1rem 0;
  }

  .roles-intro {
    color: var(--color-text-secondary);
    line-height: 1.6;
    margin: 0 0 1.5rem 0;
  }

  .roles-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }

  @media (max-width: 700px) {
    .roles-grid {
      grid-template-columns: 1fr;
    }
  }

  .role-card {
    background: var(--color-surface);
    border: 1px solid #e2e8f0;
    border-radius: 14px;
    padding: 1.1rem 1.2rem;
    box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
  }

  .role-card.lead {
    grid-column: 1 / -1;
    border-top: 2px solid var(--cat-color, #e2e8f0);
    background: linear-gradient(to right, var(--color-error-bg), var(--color-surface));
  }

  .role-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 1rem;
  }

  .role-tab {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.5rem 0.9rem;
    border-radius: 999px;
    border: 1px solid #e2e8f0;
    background: var(--color-surface);
    font-size: 0.82rem;
    font-weight: 700;
    color: var(--color-text-secondary);
    cursor: pointer;
    transition: all 0.2s;
  }

  .role-tab:hover {
    border-color: #fca5a5;
    color: var(--color-text-primary);
  }

  .role-tab.active {
    background: #0f172a;
    border-color: #0f172a;
    color: white;
  }

  .role-tab-icon {
    font-size: 1rem;
  }

  .role-panel {
    max-width: 720px;
  }

  .role-weeks {
    margin-left: auto;
    font-size: 0.72rem;
    font-weight: 700;
    color: var(--color-info-text);
    background: var(--color-info-bg);
    border: 1px solid #bfdbfe;
    padding: 0.2rem 0.65rem;
    border-radius: 999px;
    white-space: nowrap;
  }

  .role-top {
    display: flex;
    align-items: center;
    gap: 0.7rem;
    margin-bottom: 0.6rem;
  }

  .role-icon {
    font-size: 1.6rem;
  }

  .role-card h3 {
    margin: 0;
    font-size: 1rem;
    color: var(--color-text-primary);
  }

  .role-who {
    font-size: 0.78rem;
    color: var(--color-text-secondary);
    font-weight: 600;
  }

  .role-focus {
    font-size: 0.88rem;
    color: var(--color-text-primary);
    margin: 0 0 0.6rem 0;
    line-height: 1.5;
  }

  .role-card ul {
    margin: 0;
    padding-left: 1.1rem;
    color: var(--color-text-secondary);
    font-size: 0.85rem;
    line-height: 1.55;
  }

  .role-card li {
    margin-bottom: 0.3rem;
  }

  .timeline {
    position: relative;
    padding-left: 2rem;
  }

  .timeline::before {
    content: '';
    position: absolute;
    left: 7px;
    top: 0;
    bottom: 0;
    width: 2px;
    background: var(--color-surface-alt);
  }

  .timeline-item {
    position: relative;
    margin-bottom: 1.5rem;
    cursor: pointer;
  }

  .timeline-marker {
    position: absolute;
    left: -2rem;
    top: 0.25rem;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--color-surface);
    border: 3px solid #cbd5e1;
    transition: all 0.2s;
  }

  .timeline-item.active .timeline-marker {
    border-color: #DC2626;
    background: var(--color-error-bg);
    transform: scale(1.2);
  }

  .timeline-content {
    background: var(--color-surface);
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    overflow: hidden;
    transition: all 0.2s;
  }

  .timeline-item.active .timeline-content {
    border-color: #fca5a5;
    box-shadow: 0 4px 12px rgba(220, 38, 38, 0.05);
  }

  .timeline-header {
    padding: 1.25rem 1.5rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: var(--color-surface-alt);
  }

  .timeline-header h3 {
    margin: 0;
    font-size: 1.1rem;
    color: var(--color-text-primary);
  }

  .chevron {
    color: var(--color-text-secondary);
    font-size: 0.8rem;
    transition: transform 0.3s ease;
  }

  .chevron.open {
    transform: rotate(180deg);
  }

  .timeline-body {
    padding: 0 1.5rem 1.5rem 1.5rem;
    background: var(--color-surface);
  }

  .timeline-body ul {
    margin: 1rem 0 0 0;
    padding-left: 1.25rem;
    color: var(--color-text-secondary);
    line-height: 1.6;
  }

  .timeline-body li {
    margin-bottom: 0.5rem;
  }

  .timeline-body li:last-child {
    margin-bottom: 0;
  }

  .recommendations-sidebar {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .info-card {
    background: var(--color-surface);
    border-radius: 16px;
    padding: 1.5rem;
    border: 1px solid #e2e8f0;
    box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
  }

  .info-card.warning {
    border-top: 4px solid #f59e0b;
    background: linear-gradient(to bottom, var(--color-warning-bg), var(--color-surface));
  }

  .info-card.tips {
    border-top: 4px solid #3b82f6;
    background: linear-gradient(to bottom, var(--color-info-bg), var(--color-surface));
  }

  .info-card.work {
    border-top: 4px solid #16a34a;
    background: linear-gradient(to bottom, var(--color-success-bg), var(--color-surface));
  }

  .info-card code {
    background: var(--color-surface-alt);
    padding: 0.1rem 0.35rem;
    border-radius: 6px;
    font-size: 0.8rem;
  }

  .card-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 1rem;
  }

  .card-header h3 {
    margin: 0;
    font-size: 1.15rem;
    color: var(--color-text-primary);
  }

  .card-icon {
    font-size: 1.5rem;
  }

  .info-card ul {
    margin: 0;
    padding-left: 1.25rem;
    color: var(--color-text-secondary);
    line-height: 1.6;
    font-size: 0.95rem;
  }

  .info-card li {
    margin-bottom: 0.75rem;
  }

  .req-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
  }

  @media (max-width: 860px) {
    .req-grid {
      grid-template-columns: 1fr;
    }
  }

  .req-col {
    background: var(--color-surface);
    border: 1px solid #e2e8f0;
    border-radius: 16px;
    padding: 1.5rem;
    box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
  }

  .req-col h3 {
    margin: 0 0 1rem 0;
    font-size: 1.05rem;
    color: var(--color-text-primary);
  }

  .req-list {
    margin: 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.7rem;
  }

  .req-list li {
    font-size: 0.88rem;
    color: var(--color-text-secondary);
    line-height: 1.55;
  }

  .req-list li strong {
    color: var(--color-text-primary);
  }

  .req-id {
    display: inline-block;
    font-size: 0.7rem;
    font-weight: 800;
    color: var(--color-info-text);
    background: var(--color-info-bg);
    border: 1px solid #bfdbfe;
    padding: 0.1rem 0.5rem;
    border-radius: 999px;
    margin-right: 0.35rem;
    white-space: nowrap;
  }

  .req-id.rnf {
    color: var(--color-purple-text);
    background: var(--color-purple-bg);
    border-color: #ddd6fe;
  }
</style>
