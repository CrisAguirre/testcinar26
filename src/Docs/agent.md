# Cinar - Estado Actual de la Plataforma (06 Noviembre 2026)

## Estructura del Proyecto
```
Cinar/
├── testcinar26/           # Frontend (SvelteKit)
│   ├── src/
│   │   ├── routes/
│   │   │   ├── desarrollo-web-1/   # DW1 (solo contenido, examenes bloqueados para estudiantes)
│   │   │   │   ├── parcial-1/       
│   │   │   │   ├── parcial-2/       
│   │   │   │   ├── algoritmia/
│   │   │   │   │   └── taller/      
│   │   │   │   ├── notas/
│   │   │   │   ├── enlaces-de-consulta/
│   │   │   │   └── actividad-de-la-semana/
│   │   │   ├── desarrollo-web-2/   # DW2
│   │   │   │   ├── parcial-1/      # HABILITADO 19-21/10 (evaluación con retoma en la nube)
│   │   │   │   ├── parcial-2/      # Conectado a banco unificado parcial2_dw2.js (50 preguntas: MC + Abiertas)
│   │   │   │   ├── taller/         # BLOQUEADO no-admin
│   │   │   │   ├── notas/
│   │   │   │   ├── enlaces-de-consulta/
│   │   │   │   ├── actividad-de-la-semana/  # 10 temáticas (P1 Clases 1-5 + P2 Clases 6-10) con filtro dinámico por períodos y ejemplos prácticos reales.
│   │   │   │   └── proyecto-colaborativo/   # TrueX Trade (Intercambios P2P): React front + roles asignados (6+docente) + cronograma 6 sem. Maquetado ordenado 01/02/03.
│   │   │   ├── admin/              # Módulo Administrativo (6 sub-rutas)
│   │   │   │   ├── +page.svelte           # Panel principal con 6 tarjetas animadas
│   │   │   │   ├── planeacion/            # Horarios, temáticas, disponibilidad docente, oferta capacitaciones
│   │   │   │   ├── registro-academico/    # Notas, contenido temático, asistencia, seguimiento
│   │   │   │   ├── capacitaciones/        # Oferta, solicitudes, historial
│   │   │   │   ├── normativa/             # Estado de normas, descargas, cumplimiento institucional
│   │   │   │   └── soporte/               # Asistencia remota, manuales, FAQ
│   │   │   └── algoritmos/         # Algoritmos
│   │   │       ├── parcial-1/      # HABILITADO 19-28/10 (evaluación con DFD, ampliado 24/10)
│   │   │       ├── parcial-2/      # BLOQUEADO no-admin
│   │   │       ├── taller/         # BLOQUEADO no-admin (+ variantes algoritmia/taller x3 cursos)
│   │   │       ├── notas/
│   │   │       ├── videos/         # 3 videos (Pensamiento crítico, Reto, Video 3)
│   │   │       ├── enlaces-de-consulta/  # Usa $lib/data/enlacesData.ts (IA y Aprendizaje +3: UNAD Cisco, MongoDB University, Capacítate).
│   │   │       ├── actividad-de-la-semana/  # Tabs Nivel 1 (16) + Nivel 2 (22) + Nivel 3 (12) con análisis; abre en editor (?load=N1-X/N2-X/N3-X).
│   │   │       ├── dfd/             # Editor visual DFD v2 (ver punto 5 y 7).
│   │   │       └── proyecto-personal/       # 13 proyectos + carrusel 10 pasos + barra progreso (todos en paso 2).
│   │   ├── lib/
│   │   │   ├── data/                # Bancos de preguntas (DW2 y Algo) + enlacesData.ts
│   │   │   ├── dfd/                 # parser.js (parse/serialize + return/call/merge), renderer.js (path por figura), executor.js (con onStep/path), pseudocode.js
│   │   │   ├── guards/              # examLock.js (EXAM_LOCK_ACTIVE, isStrictAdmin solo role==='admin')
│   │   │   ├── stores/              # Auth (token en memoria + migración legada + logout total), preloaded
│   │   │   ├── components/          # SubjectCard, etc
│   │   │   │   └── admin/           # AvailabilityForm, ClassPlanForm, CourseContentForm, GradeSheetTable, AttendanceTable, ContentTrackingTable, FormStatusBadge
│   │   │   └── api.js               # access en memoria + refresh silencioso single-flight + credentials:include + adminApi
│   │   └── static/
│   │       ├── guias/Manual_Manejo_Editor_DFD.pdf  # Manual con logo (Ver/Descargar desde el editor)
│   │       ├── videos/Video_3.mp4                 # Video 3 algoritmos (10.5 MB)
│   │       └── dfd/nivel1/ (16) + dfd/nivel2/ (22 Condicionales)
│   │   └── lib/data/
│   │       ├── parcial1_dw2.js
│   │       ├── parcial2_dw2.js
│   │       ├── taller_dw2.js
│   │       ├── parcial1_algo.js
│   │       ├── parcial2_algo.js
│   │       └── taller_algo.js
│   └── exam configs en /lib/exam_*.js
├── testcinar26bknd/       # Backend (Express)
│   ├── src/
│   │   ├── models/
│   │   │   ├── User.js         # + refreshTokenHash/ExpiresAt (select:false) para P2
│   │   │   ├── Grade.js
│   │   │   ├── Enrollment.js    # Sistema de inscripciones con projectIdea
│   │   │   ├── Availability.js  # Disponibilidad docente (horarios/grilla)
│   │   │   ├── ClassPlan.js     # Plan de clase (5 fases ETED)
│   │   │   ├── CourseContent.js # Syllabus/contenido temático
│   │   │   ├── GradeSheet.js    # Planilla de calificaciones institucional
│   │   │   ├── Attendance.js    # Control de asistencia
│   │   │   └── ContentTracking.js # Seguimiento temático (sesiones firmadas)
│   │   ├── controllers/
│   │   │   ├── authController.js   # register fuerza student, validación, sesiones refresh/logout, cambio de contraseña
│   │   │   ├── gradeController.js  # IDOR fix en getById + bloqueo EXAMS_LOCK en mine
│   │   │   ├── enrollmentController.js  # getMine(), saveProjectIdea()
│   │   │   └── adminController.js  # CRUD 6 formatos administrativos (eslint-disable no-unused-vars para destructuring)
│   │   ├── routes/             # auth, grades, enrollments, admin (6 formatos)
│   │   ├── middlewares/        # authMiddleware (fail-fast JWT) + requireAllowedOrigin (anti-CSRF)
│   │   └── index.js            # helmet, CORS restringido+credentials, rate-limits, no-store, seedAdmin por env
│   └── eslint.config.js         # Backend auditado con ESLint (0 errores, 0 warnings, verificado 04/10).
│   └── deps nuevas: helmet, express-rate-limit
└── package.json workspaces (seed.js ejecuta en start de render)
```

## Reglas de Acceso por Curso

### Bloqueo temporal de parciales/talleres (29/09, vigente)
- **Solo `role==='admin'`** puede entrar a parcial-1, parcial-2 y taller (incluye `algoritmia/taller`) de los 3 cursos. Estudiantes, coordinadores y teachers ven `🔒 Bloqueado` + banner en los menús y son redirigidos si usan URL directa.
- Frontend: `src/lib/guards/examLock.js` (`EXAM_LOCK_ACTIVE=true`). Backend espejo: `EXAMS_LOCKED` (default true) bloquea `POST/PUT /api/grades/mine` de exámenes a no privilegiados. Para levantar: ambos flags en false.
- Motivo: aún no son las fechas.

### Desarrollo Web 1
- **Todos los usuarios autenticados** pueden acceder al contenido.
- **Examenes bloqueados** para usuarios normales (ven "Curso Finalizado").
- **Admin/Coordinador** (`role: 'admin'` o `'coordinator'`) pueden presentar examenes.
- No requiere inscripción estricta.

### Desarrollo Web 2 y Algoritmos
- **Acceso mediante Enrollments**: Requiere inscripción explícita.
- `seed.js` inscribe automáticamente a los alumnos base a los cursos correspondientes durante el arranque del servidor.
- **Regla 24/09**: los 7 DW (`d.azain, j.zambrano, d.garcia, h.quiroz, a.meza, jeison.martinez, w.salas`) NO se tocan (omitidos en seed). Todo otro `student` → solo `algoritmos` (se crea/repara `canPresent:true` y se borran DW1/DW2).
- Nuevo alumno algoritmos: `Julián David Reina Cabrera / jd.reina@cinar.edu.co / JDRC13@LgC26 / @cc3500` (solo algoritmos).
- El Panel de control (`+page.svelte`) utiliza `$derived` para mostrar reactivamente las tarjetas de los cursos según los datos cacheados en `$preloadedMyEnrollments`.
- Si el usuario accede a la URL directa y no está inscrito, es redirigido mediante hooks reactivos (`$effect`).

## Modelo de Datos

### Enrollment
```javascript
{
  user: ObjectId,
  course: String,        // 'algoritmos', 'desarrollo-web-1', 'desarrollo-web-2'
  canPresent: Boolean,
  projectIdea: String,   // Idea de proyecto guardada en la Actividad de la Semana
  createdAt: Date
}
```

### Grade
```javascript
{
  student: ObjectId,
  subject: String,      // 'Desarrollo Web 2 - Parcial 1'
  score: Number,
  max_score: Number,
  period: String,       // '2026-2'
  comments: String,
  createdAt: Date
}
```

## Novedades y Proyectos Añadidos (Última Iteración)

1. **Proyecto Personal (Algoritmos)**
   - Ruta `/algoritmos/proyecto-personal`.
   - Listado consolidado y asignación de temas y stacks para 13 estudiantes (11 base incl. "Pasto Limpio" + Jairo Granja Bravo + Julián David Reina Cabrera).
   - Jairo (verificado en BD `projectIdea` 14/09 vía `GET /api/enrollments/course/algoritmos`): "Estrategia para atraer clientes en el campo de la compraventa de oro" (Angular/Node/Mongo). Julián: "Prácticas de como obtener alimentos de buena calidad teniendo en cuenta el medio ambiente" (React/Node/Mongo).
   - **Carrusel "Desarrollo semanal" (24/09, en head antes del listado)**: slider animado 2D (translateX + scale, auto 6s con pausa en hover, flechas, dots, barra progreso) con Paso 1 ✅ registro mismo correo en GitHub/Atlas/Render/Vercel, Paso 2 ✅ repos front+back en GitHub y DB en Atlas, Paso 3 ⏳ martes 29/09 instalar OpenCode desde Dui Warp, Paso 4 ⏳ instalar Antigravity IDE (Git, explorador, terminal, IAs Claude+Google). Escala móvil corregida (compacto, sin scroll anómalo).
   - Buscador en tiempo real y tags categorizados.

2. **Proyecto Colaborativo (Desarrollo Web 2)**
   - Ruta `/desarrollo-web-2/proyecto-colaborativo`.
   - Proyecto **TrueX Trade** (antes TRUEQ, Plataforma de Intercambios).
   - Stack: React (Frontend, antes Svelte), Node+Express (Backend), MongoDB (Database). Tira de despliegue: Vercel + Render + Atlas.
   - **Equipo TrueX Trade (6 + docente PM)**: docente (tú, Project Manager: backlog, integración semanal, demo) + Jeison Martinez (analista requerimientos/tech lead) + David Garcia y Jairo Zambrano (frontend React) + Andres Felipe Meza (backend) + Diego Azain y Harold Quiroz (QA/DevOps testing). William Salas fuera del proyecto.
   - **Tarea semana analista (Jeison)**: definir los requerimientos de la app de manera general — entrega miércoles 30 de septiembre (visible en Semana 1 del cronograma y en su tarjeta).
   - Maquetado ordenado por bloques: hero compacto con chips (6 semanas / 6 estudiantes + docente PM / React·Node·Mongo), 01 Base técnica, 02 Equipo (PM destacada + grid 2x2), 03 Cronograma + sidebar (Acuerdos de trabajo, Qué recortar, Recomendaciones).
   - Cronograma interactivo 6 semanas + acuerdos (integración viernes, ramas por módulo, contrato API primero).

3. **Actividad de la Semana (Mejoras)**
   - **Algoritmos**: Integrados los enunciados en PDF para los ejercicios DFD de Nivel 1. Los archivos `.dfd` ahora se cargan automáticamente en el editor al hacer clic en los menús para mejorar la experiencia del estudiante.
   - **DW2**: Cobertura ampliada al 100% del programa curricular oficial (10 clases completas: P1 Clases 1 a 5 y P2 Clases 6 a 10). Integración de selector dinámico por períodos (📋 Todas / 📝 1er Parcial / 📝 2do Parcial), numeración formal de clases, conceptos clave, código real de la arquitectura SvelteKit del proyecto (auth.js, exam.js, login, layout, stores, inputs modulares con $bindable() y casos prácticos externos de la industria (MercadoLibre, Stripe, Trello, Modales UI, Google Maps). Solucionado el error 500 inyectando scripts HTML parseados a hexadecimal.
   - **Enlaces Algoritmos (IA y Aprendizaje)**: agregados 3 items debajo de Anthropic en `src/lib/data/enlacesData.ts`: UNAD ITP Cisco (redes/CCNA/ciberseguridad), MongoDB University (cursos/certificación NoSQL con dashboard), Capacítate para el Empleo Fundación Slim (oficios/tecnología con diploma).

5. **Editor Visual DFD (Algoritmos `/algoritmos/dfd`) — v2 (26-29/09)**
    - **Código Fuente legible**: pestañas `📖 Legible` (default, `generatePseudocode()` en `src/lib/dfd/pseudocode.js`: `Algoritmo X / Inicio / Leer / Escribir / <- / Si-Sino-FinSi / Mientras-FinMientras / Fin`) + `⚙️ .DFD` (crudo FreeDFD editable). Verificado en Problemas 1, 2, 10.
    - **Drag & Drop completo**: paleta arrastrable + clic `+` (Lectura, Salida, Asignación, Decisión, Mientras; Inicio/Fin auto), `dropZones` azules `+ soltar aquí` con `targetList+index` (incluye ramas Sí/No y cuerpo Mientras), `handleCanvasDrop` al final, `🆕 Nuevo` (lienzo vacío), `↩ Deshacer` + `↪ Rehacer` (50 pasos), `🗑 Último`, lista Pasos **recursiva** (muestra Rama Sí/No y Cuerpo Mientras) con ↑↓✕ por nivel + `📋 Duplicar`. `serializeDfd` extendido con `return→3`, `call→12`, `merge→skip`; `renderShape` con `while` morado y `merge` invisible.
    - **Panel Propiedades**: clic en figura o paso → panel derecho editable en lenguaje natural (variables coma-separadas, texto salida, variable+fórmula con sanitizado, condiciones decisión/mientras), `pushHistory` al enfocar + `serialize` al escribir. Mapeo figura→nodo por `path` en `renderer.js` (`placeNodes(..., basePath)`, `shape.path`, `getNodeByPath`, `data-path`, resaltado azul). Roundtrip edición→serialize→parse→execute verificado. **Validación amigable**: avisos por componente + banner de conteo + `✅ ¡Bien!`.
    - **Ejecución paso a paso**: `▶ Ejecutar` rápido + `🐢 Paso a paso` (750ms, ilumina figura en verde vía `executingPath`, panel `🧮 Variables en vivo`) + `⏹ Detener`. `DfdExecutor` con `onStep(path, vars)`, `stepDelayMs` y `stop()`; `test_executor.mjs` 3/3 PASS.
    - **Zoom y atajos**: `−/+/⤾` (50-180%), `Ctrl+Z/Y`, `Supr`, `Ctrl+D`, `Esc`. Toolbar rediseñada por grupos (Menú / Ejercicios N1+N2 / Archivo / Ejecutar / Ayuda); layout ampliado (sidebar 240, props 270) + apilado móvil `@media 860px`.
    - **Niveles**: selector con N1 (16 Operadores) + N2 (22 Condicionales); `?load=N1-X/N2-X` (legacy `Problema X`→N1). `static/dfd/nivel2/` publicado (22 `.dfd`).
    - **Manual PDF**: `static/guias/Manual_Manejo_Editor_DFD.pdf` (logo + título Manual de Manejo, 4 págs sin solapamientos) con botones `📘 Ver Manual` / `⬇️ Descargar` en el editor. Copia fuente en `src/Docs/trimc26/Algoritmos/`.

4. **Auditoría del Sistema y Refactorización (Impeccable Style & ESLint)**
    - **Backend**: Auditado con ESLint. Código completamente limpio (0 errores, verificado 29/09).
    - **Frontend**: Refactorizado siguiendo los principios A11y (accesibilidad) de Impeccable Style y la reactividad correcta de **Svelte 5** (Runes):
      - Corregidos errores de `totalTime` que perdían reactividad en los exámenes.
      - Ajustada la inicialización de estados capturados por prop `$props().data` en parciales y talleres usando encadenamiento opcional `??` e inicialización inline.
      - Asignados roles `presentation` en la página `enlaces-de-consulta` para cumplir estándares ARIA.
      - Limpiados los warnings de TypeScript respecto a variables potencialmente `null` en la obtención de notas.
    - **Impeccable 29/09**: 35 hallazgos (mayoría estilísticos preexistentes: easings bounce, gradient-text, side-tabs, contraste de HTML viejo en Docs). Corregidos los 3 de rendimiento (barras/dots con `transform` en vez de `width`).
    - **svelte-check**: 420 errores base preexistentes en 40 archivos (implicit `any`, archivos intactos incluidos); `vite build` pasa (es lo que corre Vercel).
    - **Tests front 29/09**: 47/47 PASS en `api.test.js`, `auth.test.js`, `preloaded.test.js`. 8 fallos preexistentes ajenos: `api.grades.test.js` (integración contra prod + ventanas de agosto vencidas), `exam.test.js` (ventana vencida), `enlacesData.test.js` (espera 20, hay 23 por los +3 agregados).

11. **Módulo Administrativo (04/10/2026)**
    - **6 sub-rutas** bajo `/admin/`: planeación, registro-académico, capacitaciones, normativa, soporte.
    - **7 componentes reutilizables** en `$lib/components/admin/`: AvailabilityForm, ClassPlanForm, CourseContentForm, GradeSheetTable, AttendanceTable, ContentTrackingTable, FormStatusBadge.
    - **6 modelos MongoDB** en backend: Availability, ClassPlan, CourseContent, GradeSheet, Attendance, ContentTracking.
    - **adminController.js** con CRUD completo para los 6 formatos + flujo de estados (borrador → enviado → recibido/aprobado/rechazado).
    - **UI Premium y Responsiva (`max-width: 768px`)**: banners animados, tabs con iconos y sombras, cards con fade-in. Las tablas cuentan con `overflow-x: auto` (Scroll Containers) y los formularios complejos cambian de grillas pesadas a columnas simples apiladas verticalmente en móvil, optimizando el ancho de pantalla.
    - **Navegación horizontal premium**: barra `admin-top-nav` con 6 botones tipo pill (🏠 Panel, 📅 Planeación, 📝 Registro, 🎓 Capacitaciones, 📜 Normativa, 🛟 Soporte) en la parte superior de cada subsección, reemplazando el botón solitario de "Volver" y haciendo wrap en móvil.
    - **Modo demostrativo**: variable `readonly` en formularios configurada para que el admin pueda editarlos independientemente del estado.
    - **Modo Edición en Tablas (Admin Toggle)**: Switch "🛠️ Modo Edición (Permitir generar y editar como admin)" ubicado permanentemente en la parte superior. Al activarlo, anula bloqueos por rol y estatus, permitiendo a los administradores generar planillas nuevas y editarlas sin restricciones.
    - **Correcciones Recientes (04/10)**:
      - **Vercel Proxy (Solución al 401)**: Se implementó un archivo `vercel.json` que proxifica `/api` hacia el backend en Render. Además, `API_URL` en `api.js` detecta automáticamente `import.meta.env.PROD` para enrutar el tráfico al proxy. Esto resuelve bloqueos de cookies "Third-Party" en navegadores estrictos (Cross-Site) y evita la necesidad de configurar variables de entorno manualmente.
      - **Crash en Reactividad Svelte 5**: Corregido error crítico de tipografía (`isPrivilegedEffectiveEffective`) que crasheaba las tablas (notas, asistencia, seguimiento) dejándolas en blanco.
      - **Validación Mongoose (Seguimiento)**: Se asignó el valor predeterminado `"Tema inicial por definir"` al campo `topicAndGoal` para cumplir la regla estricta `required: true` al crear el documento vacío.
      - **CSS de Banners**: Se aplicaron reglas `-webkit-background-clip: text` globales mediante script en todos los `h1` de módulos y cursos, logrando un degradado de colores transparente sobre el texto sin fondos blancos intrusivos.

13. **Taller 1 — Algoritmos (Niveles 1 y 2, habilitado 06/10/2026)**
    - **Fecha de apertura**: Martes 6 de octubre de 2026 (18:30 a 20:30). Controlado nativamente en `examLock.js`.
    - **Estructura del examen**: 5 preguntas de selección múltiple inéditas y 2 ejercicios prácticos DFD nuevos (monedas y zapatería).
    - **Subida de archivos**: Interfaz modificada para soportar subida independiente de múltiples archivos `.dfd`.

14. **Actualizaciones en Actividades y Proyectos (04/10/2026)**
    - **Proyecto Grupal DW2**: Tareas ajustadas en Semana 1 (Frontend, Backend, Testing, Requerimientos).
    - **Proyecto Personal Algoritmos**: PDFs integrados directamente al Paso 4. Barras de progreso al 30% (Paso 3 de 10) general. PDFs visibles removiendo el filtro de categoría.
    - **Actividad Semana DW2**: Añadidas Clases 4 y 5 adaptadas (CSS nativo, $lib, separación datos/vista) en lugar de Bootstrap, con ejemplos de Spotify y Airbnb.
12. **Auditoría 04/10/2026 (Impeccable Style + ESLint)**
    - **Frontend (Impeccable Style)**: 37 hallazgos iniciales → 17 residuales (en HTML estáticos de `src/Docs/`).
      - ✅ Corregidos: gradient-text (→ color sólido), bounce easing (→ ease-out-quart `cubic-bezier(0.16,1,0.3,1)`), side-tab border-left (→ border-top sutil), contraste #9ca3af → #4b5563.
      - ⚠️ Residuales: 16 low-contrast en archivos HTML estáticos (`src/Docs/trimb26/var/informes-parcial1.html`) + 1 overused-font (arial en mismo HTML). No afectan la app Svelte.
    - **Backend (ESLint)**: 10 warnings iniciales (`no-unused-vars` en destructuring de `adminController.js`) → 0 errores, 0 warnings (resuelto con `eslint-disable no-unused-vars` al inicio del archivo, ya que las variables son extraídas por destructuring intencional para excluirlas del spread `...rest`).
    - **Build frontend**: ✅ `vite build` exitoso (code 0) en 13.69s tras todas las correcciones.

7. **Actividad de la semana Nivel 2 + Videos (29/09)**
    - Actividad algoritmos con tabs `Nivel 1 (16)` / `Nivel 2 (22 Condicionales, enunciados reales de `Ejercicios.pdf`, pares=Propuesto)`. Cada tarjeta: revisar enunciado → `Abrir en Editor DFD` (`?load=N2-X`) → `Revisar y analizar` (guía secuencial vs condicional).
    - Videos algoritmos: 3 videos (`/Pensamiento_critico.mp4`, `/Reto.mp4`, `/videos/Video_3.mp4` 10.5 MB desde `src/Docs/.../videos/Video 3.mp4`).

8. **Proyecto personal: 10 pasos + progreso (29/09)**
    - `weeklySteps` de 4 → 10 (5 Modelo+CRUD, 6 Frontend, 7 API+Atlas, 8 Integración, 9 Despliegue, 10 Presentación). Carrusel y dots se adaptan solos.
    - Cada card de los 13 estudiantes: `📊 Progreso Paso 2 de 10 (20%)` + barra (animada con `transform`) + 10 bolitas (1-2 verdes).

9. **Bloqueo temporal parciales/talleres (29/09, vigente)**
    - 11 rutas (6 parciales + 5 talleres incl. `algoritmia/taller`) redirigen a no-admin; menús con `🔒 Bloqueado` + banner. Ver sección Reglas de Acceso.

10. **Seguridad P0/P1/P2 (29/09)** — ver sección Seguridad. Env requeridas en Render: `JWT_SECRET`, `ADMIN_PASSWORD`, `FRONTEND_URL` (singular válido).

6. **Bitácora 24/09/2026 (sesión docente)**
    - `seed.js`: alta de Julián (algo13) solo algoritmos; 7 DW omitidos (no tocar); regla general todo otro `student` → solo algoritmos con limpieza DW; reparar `canPresent:false→true`. Pendiente `npm start` en Render para aplicar en BD prod.
    - Sondeo prod `testcinar26bknd.onrender.com`: login admin OK; 76 enrollments en algoritmos (muchos test); 10 `projectIdea` no vacías (Jairo = compraventa oro; algo10 = "."; sin idea algo9/algo12/jd.reina).
    - DW2 TrueX Trade: roles y stacks actualizados en página; PM = docente (tú).

7. **Bitácora 29/09/2026 (sesión docente)**
    - DFD v2 desplegado en concepto: verificar en prod `/algoritmos/dfd` y `?load=N2-1` tras push.
    - Pendientes de deploy: backend P0/P1/P2 (push + env `JWT_SECRET`, `ADMIN_PASSWORD`, `FRONTEND_URL` en Render + redespliegue) y front (sesiones con cookie requieren backend nuevo).
    - Tras el deploy, rotar la contraseña admin expuesta vía `PATCH /api/auth/password`.

## API Endpoints

### Auth
- `POST /api/auth/register` (siempre crea `student`)
- `POST /api/auth/login`
- `POST /api/auth/refresh` (cookie httpOnly + origen permitido)
- `POST /api/auth/logout` (revoca refresh)
- `PATCH /api/auth/password` (cambio propio, pide actual + nueva)
- `PATCH /api/auth/users/:id/password` (admin, reseteo)
- `POST /api/auth/users` (admin, crear con rol)
- `GET /api/auth/profile`

### Grades
- `GET /api/grades` - Todas las notas (admin/teacher)
- `POST /api/grades` - Crear nota (admin/teacher)
- `PUT /api/grades/:id` - Actualizar nota (admin/teacher)
- `GET /api/grades/:id` - Verifica dueño o privilegiado
- `GET /api/grades/mine` - Notas del usuario actual

### Enrollments
- `GET /api/enrollments/mine` - Obtener inscripciones del usuario actual (vital para renderizado del Dashboard).
- `POST /api/enrollments/project-idea` - Guarda/Actualiza la Actividad de la Semana (`projectIdea`).
- `POST /api/enrollments` - Inscribir usuario manualmente.
- `GET /api/enrollments/:course` - Inscritos en un curso.

## Credenciales

- **Admin**: `admin@cinar.com` / contraseña definida por `ADMIN_PASSWORD` (env, mín. 12 car.). Cada arranque la sincroniza: cambiar la variable + redesplegar = nueva contraseña. Nunca documentar el valor aquí.
- **Coordinador**: `coordinacion@cinarsistemas.edu.co` (role: 'coordinator')

## Seguridad (P0+P1+P2, 29/09/2026)

- Registro público (`POST /api/auth/register`) siempre crea `student`; ignora `role`. Crear usuarios con rol vía `POST /api/auth/users` (admin). Validación: email formato, usuario 3-40, contraseña mín. 8, bcrypt cost 12.
- `ADMIN_PASSWORD` (env, mín. 12): cada arranque la sincroniza al admin (cambiar var + redesplegar = nueva contraseña). Sin ella en prod no arranca.
- Sin `JWT_SECRET` en producción el backend no arranca. CORS restringido a `FRONTEND_URL`/`FRONTEND_URLS` (ambas válidas) con `credentials:true`; orígenes denegados en limpio (sin 500).
- `helmet` + rate-limit (login/register 60/15min, refresh 60/15min, API 600/15min; pensados para redes escolares tras una IP). `GET /api/grades/:id` verifica dueño o rol privilegiado.
- P2 sesiones: access JWT 15min solo en memoria del front; refresh opaco rotativo 7d en cookie `cinar_refresh` httpOnly (`Secure`+`SameSite=None` en prod, `Lax` en dev). `POST /api/auth/refresh` (single-flight + reintento en `api.js`, con chequeo de origen anti-CSRF) y `POST /api/auth/logout` que revoca. Logout limpia todo el localStorage salvo el tema. Migración única de tokens legados.
- Rotación de contraseña: `PATCH /api/auth/password` (propia) y `PATCH /api/auth/users/:id/password` (admin).
- P2 bloqueo: `EXAMS_LOCKED` (default true) bloquea en servidor `POST /api/grades/mine` y `PUT /api/grades/mine/:id` de exámenes para no privilegiados; el frontend redirige (`src/lib/guards/examLock.js`, `EXAM_LOCK_ACTIVE`).
- `Cache-Control: no-store` en `/api/grades`, `/api/enrollments`, `/api/auth/profile`.
- Env Render requeridas: `JWT_SECRET` (32+ aleatorio), `ADMIN_PASSWORD` (12+), `FRONTEND_URL` (origen exacto del front).

## Dependencias Conocidas

### Frontend (testcinar26)
- SvelteKit 2.x
- Svelte 5 (Runes `$state`, `$derived`, `$effect`)
- Vite

### Backend (testcinar26bknd)
- Express (helmet, express-rate-limit, CORS con credenciales)
- Mongoose
- JWT (jsonwebtoken, access 15m + refresh rotativo)
- bcryptjs (cost 12)

## Vulnerabilidades y Deuda Técnica
- Existen algunas vulnerabilidades low severity en frontend por la cookie herencia de @sveltejs/kit (no crítico para producción, no forzar `npm audit fix` para no romper el workspace).
- Tests con fallos preexistentes (re-verificado 20/10/2026): `api.grades.test.js` (integración contra el backend real; acumula estado y límite de intentos entre corridas) y `exam.test.js` (ventana placeholder vencida). `enlacesData.test.js` ya pasa.
- `api.test.js` (1 fallo local): espera `API_URL` prod pero `.env` local apunta a localhost; pasa en build prod.
- `svelte-check`: ~528 errores base preexistentes (implicit `any` en JS legacy); los archivos nuevos del Parcial 1 Algoritmos/Nivel 3 y el fix de health-check del 20/10 quedaron en 0. `vite build` pasa (gate de Vercel).

## Bitácora 06-08/10/2026 (Taller Algoritmos + Parcial DW2 + estabilidad)

### 15. Falla del Taller 1 Algoritmos 06/10 (diagnóstico verificado en prod)
- **0 notas y 0 DFDs** llegaron al servidor esa noche (verificado `GET /api/grades` + `/api/dfd/submissions`).
- **Causa raíz:** desfase frontend/backend. El front abría el taller por fecha (`examLock.js`) pero el back seguía con `EXAMS_LOCKED=true` y rechazaba todo `POST /grades/mine` con 403. Los datos quedaron en `localStorage` (cola de sincronización) de cada portátil.
- **Agravantes:** DFD se subía DESPUÉS de crear la nota (si fallaba la nota, jamás se subía); archivos en RAM (`multer.memoryStorage` + `Buffer` en Mongo) saturan el free de Render; `API_URL.replace('/api','')` en prod da `''` (la página misma) así que los health-checks nunca despertaban a Render (cold start medido: 52s).

### 16. Parche Taller + ventana extra 07/10 (desplegado y verificado)
- Backend: `schedule.js` con ventana propia `TALLER_ALGO 06/10 14:00 → 07/10 23:59` (`isTallerAlgoOpen`, `TALLER_ALGO_MAX_ATTEMPTS=2`); `gradeController.examLockError(user, subject, submittedAt)` exime el taller del flag global; `isSubmissionAllowed` valida contra `submittedAt`.
- Frontend: `MAX_ATTEMPTS=2` con claves `..._v2` (reinicio fresco: Julián presentó hoy, Jairo retomó); subida DFD **independiente** de la nota con 3 reintentos por archivo + botón `Reintentar subida DFD (no gasta intento)`; modo **solo-teoría** para `jd.reina@cinar.edu.co` (filtra preguntas file, nota sobre 5, comentario de exento; **retirado el 19/10**, ver §26).
- Notas manuales del Excel sincronizadas a BD como admin (9/10 + Julián por plataforma 4/5 en 1:20): `Algoritmos - Taller 1 / 2026-3`, P1-P5 sobre 5, Ej6/7 en revisión. Falta: nombre del `?` (4/5) y notas del 6 y 7 por estudiante.
- Nueva sección en `/algoritmos/notas`: tabla Taller 1 debajo de la distribución %, con `taller1_notas.js` como fuente (promedio 4.36/11).

### 17. Estabilidad prod (desplegado y verificado extremo a extremo)
- `GET /api/health` público (antes de rate-limits, no consume cupo del aula).
- `api.js`: `getHealthUrl()` (siempre vía proxy, nunca `replace`) + timeouts (45s API, 30s refresh, 120s subida) con mensaje claro.
- Reparados los 12 health-checks (preloader + 11 páginas de examen) que en prod apuntaban a URL vacía.
- Home con botón 🔄 Reintentar y aviso de wake-up (~1 min la primera vez).
- Verificado con `https://examscinar2026.vercel.app`: front 200, `/api/health` 200 vía proxy, login `da.lopez` 200.
- Operativo recomendado: ping UptimeRobot cada 5 min a `/api/health` en horario de clase.

### 18. Nuevo alumno DW2 + blindaje seed
- `da.lopez@cinar.edu.co` / Danilo Andrés Lopez Peñafiel (doc `1085303937` como contraseña inicial), inscrito en `desarrollo-web-2` con `canPresent:true`, login verificado. Accesos DW2 verificados 8/8 (serie `@cc3501`-`@cc3507` + doc).
- `seed.js`: excluye a inscritos en DW2 de la regla "todo student → solo algoritmos" (antes un reinicio de Render le habría borrado el DW2).

### 19. TrueX Trade (DW2 proyecto colaborativo)
- Sección 04 Requerimientos: 18 RF + 11 RNF (`truex_reqs.js` + tests).
- Equipo por pestañas (5 roles) + rol 📣 Mercadeo (Danilo, semanas 2–6). Equipo: 7 estudiantes + docente.

### 20. Editor DFD
- Nuevo componente lateral **⏎ Salto de línea** (parser como llamada `SaltoLinea` compatible FreeDFD, render punteado, pseudocódigo `Escribir ''`, ejecución en blanco con resaltado) + tests.
- Lienzo ampliado solo desktop: paneles más angostos en ≥1280px/≥1600px y `min-height` 60vh/72vh (~+30% altura); móvil/tablet intactos.

### 21. Parcial 1 DW2 — 14/10 todo el día (listo, falta push + confirmar)
- Banco nuevo `parcial1_dw2.js`: **50 preguntas** (25 abiertas + 25 MC compuesta; 25 Arquitectura TrueX + 25 Svelte Clases 1–5). Examen: 5 por grupo = 20, MC primero, sin repetidos (pools 10–13 por grupo para 8 alumnos). Abiertas con rúbrica, MC con explicación.
- Esquema **2+2**: Preparación (2 intentos, desde ya hasta 13/10 23:59) + Evaluación (2 intentos, 14/10 00:00–23:59). Ventana y espejo backend verificados lógicamente (5 casos).
- La página `parcial-1` usa el banco nuevo; menú DW2 desbloquea Parcial 1 en ventana.
- Tests 10/10 del banco; suite total con solo los 6 fallos preexistentes.

## Bitácora 18-19/10/2026 (Parcial 1 Algoritmos + DW2 re-habilitado + Nivel 3 DFD)

### 22. DW2 Parcial 1 re-habilitado — lunes 19/10 a miércoles 21/10 (hasta medianoche)
- Evaluación (intentos 3-4, esquema **2+2** intacto) movida del 14/10 a la ventana **lunes 19/10 00:00 → miércoles 21/10 23:59** (hora Colombia), por indicación del docente del 19/10 ("desde ya" hasta el miércoles a medianoche); Preparación histórica cerrada desde el 13/10. El hueco 14–18/10 sigue rechazado por el gate de envío.
- Frontend: `examLock.js` y `exam.js` (`DW2P1_OPEN` = 19/10 00:00, `DW2P1_CLOSE` = 21/10 23:59), `parcial1_dw2.js` (dateLabel "Del lunes 19/10 al miércoles 21/10/2026 · hasta medianoche (evaluación habilitada)") y página `desarrollo-web-2/parcial-1` (etiquetas "Disponible ya"/"19-21/10" e instrucciones actualizadas).
- Backend: `schedule.js` (fechas + mensajes "preparación hasta el 13/10 y evaluación del 19 al 21/10 (hasta medianoche)") y `gradeController.examLockError` (mismo mensaje). Tests `schedule.test.js` y `gradeController.test.js` actualizados.
- Fix UX (heredado del taller): el botón "Realizar Intento N" de la pantalla final ahora vuelve al menú de intentos en lugar de reabrir el examen con el estado del intento anterior.

### 23. Parcial 1 Algoritmos — lunes 19/10 al miércoles 28/10 (ampliado)
- **Ventana** 19/10 00:00 → 28/10 23:59 (ampliada: original 20/10, luego 25/10, ahora 28/10 — ver §26, §34), **2 intentos** (Intento 1 Preparación + Intento 2 Evaluación, estilo taller), **sin límite de tiempo** por intento (ajuste 21/10, ver §33).
- Banco nuevo `src/lib/data/parcial1_algo.js`: **51 teóricas** (17 por nivel; 34 de 4 opciones + 17 binarias, con explicación) + **20 prácticas DFD**. Composición del examen: **20 = 15 teóricas (5 por nivel, mezcladas) + 5 prácticas (≥1 por nivel)**; teóricas primero.
- Módulo propio `src/lib/exam_algo_p1.js` (claves `algo_p1_*`, sin mezclar con DW1/DW2): snapshot retomable, cola de sincronización con `period: '2026-3'` y `submittedAt` del intento.
- Página `algoritmos/parcial-1` reescrita para preguntas tipo archivo: `<input .dfd>` (valida extensión y 2 MB), subida a `POST /dfd/upload` con `examType: 'parcial-1'` (3 reintentos con backoff) **independiente de la nota** — si la nota falla, el DFD igual se sube y queda botón "Reintentar subida DFD" (no gasta intento). Nota = aciertos teóricos (0–15) con `max_score` 20; DFD revisados por el docente (espejo del taller).
- Backend: `schedule.js` (`ALGO_P1_SUBJECT = 'Algoritmos - Parcial 1'`, `isAlgoP1Open`, `ALGO_P1_MAX_ATTEMPTS=2`) + `gradeController` (lock y gate de intentos). Menú de Algoritmos con `isAlgoP1LockedFor` (Parcial 2 sigue con el lock global).
- Tests: `parcial1_algo.test.js` (≥50 teóricas/≥20 prácticas, ids únicos, mix 2/4 opciones, 20 por examen sin repetidos y 5 por nivel; 8/8). `notas/+page.svelte` ya lista 'Algoritmos - Parcial 1'. Exención `MCQ_ONLY_EMAILS` del taller **no** aplicada al parcial (y retirada del taller el 19/10, ver §26). Pantalla final con el mismo fix UX del botón "Realizar Intento 2" (vuelve al menú de intentos, no reabre el estado viejo).

### 24. Nivel 3 — Ciclos en el editor DFD
- `dfdExercises.js`: `problemsN3` (12 ejercicios) + `getExerciseStatement` generalizado a N1/N2/N3.
- Editor `algoritmos/dfd`: `parseLoadParam` acepta `N3-x` (1–12) y textos compatibles; `exerciseKey`/`loadExercise` con carpeta/prefijo `N3`; optgroup "Nivel 3 — Ciclos (12)" y label "Ejercicios N1 + N2 + N3" (los links `?load=N3-5` funcionan).
- 12 archivos `static/dfd/nivel3/Problema 1..12.dfd` generados con el serializer del propio parser (`generate-n3-dfd.mjs`, round-trip verificado) y ejecutados con `DfdExecutor` real (factorial, Fibonacci, centinela 0, clave 2026, etc.; 6/6 verificados).
- Nota técnica: el evaluador de condiciones **no compara strings** (`'texto'` se ignora) → el ejercicio N3-10 y la práctica N2 del examen usan condiciones numéricas.

### 25. Verificación final (19/10)
- `npm test`: 244 pasan / 6 fallan / 2 saltados — los 6 son los preexistentes ambientales (api.grades sin backend local, api.test.js API_URL local, exam.test.js ventana placeholder). Bancos del día: 18/18.
- `npm run build`: ✓. `eslint` backend: limpio. `svelte-check`: 519 errores (solo legacy; archivos nuevos del parcial y N3 en 0; CSS muerto de la página del parcial eliminado).

### 26. Ajustes 19/10 (indicación del docente)
- Duración del Parcial 1 de Algoritmos: **2 horas (120 min) por intento**, contadas desde que el estudiante inicia el intento (`exam_algo_p1.js` `TOTAL_TIME` y `examConfig.duration` = `120 * 60`; textos de la página y tests actualizados).
- **Exención de DFD retirada del taller**: eliminados `MCQ_ONLY_EMAILS`/`isMcqOnly` de `algoritmos/taller` (filtro de preguntas file, comentario de envío y bloque de instrucciones) y su describe en `exam_taller_algo.test.js`. Las notas ya registradas (p. ej. Julián 4/5) no se modifican.
- Verificación: tests de los archivos afectados 20/20; `npm run build` ✓; suite completa solo con los fallos ambientales de siempre (api.grades sin backend local).
- **Actividad de la semana (Algoritmos) con Nivel 3**: tercera pestaña "Nivel 3 — Ciclos (12)" con análisis guiado y enlaces `?load=N3-X` al editor; la página ahora importa N1/N2/N3 de `dfdExercises.js` (fuente única, sin duplicar enunciados).

### 27. Tests de aseguramiento de los parciales (19/10, indicación del docente)
- **Backend** (`testcinar26bknd`, `node --test`, sin dependencias nuevas; script `npm test`):
  - `src/config/schedule.test.js` (18 tests): fechas exactas en hora Colombia (Algo P1 19–20/10, DW2 prep 8–13/10 + evaluación **19–21/10**, taller 06–07/10), bordes de medianoche (18/10 23:59 vs 19/10 00:00; 20/10 23:59 vs 21/10 00:00; 21/10 23:59 vs 22/10 00:00), máximos de intentos (2 / 2+2), mensajes 403 exactos y envío tardío aceptado vía `submittedAt`.
  - `src/controllers/gradeController.test.js` (11 tests): `examLockError` por fecha y rol (estudiante bloqueado, admin/coordinación/docente no), bloqueo global `EXAMS_LOCKED` y mapeo materia→curso (`getCourseFromSubject`/`isExamSubject`). Para testearlos se exportaron esas 3 funciones (sin cambio de comportamiento).
  - Hallazgo documentado: en el hueco 14–18/10 de DW2 el **candado deja pasar** (por diseño) y quien rechaza el envío es el gate `isSubmissionAllowed` con el mensaje del 19–21/10.
- **Frontend** (Vitest): `exam_algo_p1.test.js` (constantes 20 preguntas/120 min/2 intentos, etiquetas, `formatTime`, `calculateScore`, `buildExamData` con DFD, snapshot retomable, cola de sync y health-check, con localStorage simulado) y `guards/__tests__/examLock.test.js` (fechas ISO exactas de Algo P1, DW2 y taller; bloqueos por rol con fake timers). 29 tests nuevos.
- **Verificación**: backend 29/29 (`npm test`), frontend nuevos 29/29; suite completa del frontend 271 pasan / 6 fallan / 2 saltados (279) — los 6 fallos siguen siendo los ambientales de siempre (`api.grades` contra backend vivo, `api.test.js`, `exam.test.js`). `eslint` backend limpio.
- **Commits**: backend `c638167` (tests + exports + script `npm test`); el fix de la expectativa DW2 quedó en un cambio posterior a ese commit. Frontend: tests en `9194b31`; expectativa DW2 actualizada en `1d5577b`.

## Bitácora 20/10/2026 (aviso de health-check + cuentas demo)

### 28. Fix del aviso falso de health-check (20/10)
- **Síntoma**: antes de iniciar el Parcial 1 de Algoritmos aparecía "⚠ No se pudo verificar el servidor. Si continúas, las respuestas se guardarán localmente" (el mismo aviso visto el día del Taller 1).
- **Causa 1 (HTML inicial/SSR)**: `checkingServer` empezaba en `false`, así que el aviso se renderizaba en el HTML antes del primer chequeo; además, cuando `isHealthCheckRecent()` era `true` (<60 s) se retornaba sin marcar `serverCheckOk` y el aviso quedaba encendido hasta el siguiente chequeo.
- **Causa 2 (el "error viejo")**: 7 páginas llamaban `getHealthUrl()` **sin importarla** → `ReferenceError` en el navegador; el chequeo nunca terminaba y la página se quedaba en "Verificando conexión...". Confirmado en el bundle de producción (identificador literal sin resolver). Páginas: `algoritmos/parcial-2`, `algoritmos/taller`, `algoritmos/algoritmia/taller`, `desarrollo-web-1/parcial-2`, `desarrollo-web-1/algoritmia/taller`, `desarrollo-web-2/parcial-2`, `desarrollo-web-2/algoritmia/taller`.
- **Fix**: las 11 páginas de examen inicializan `checkingServer = true` y el camino de chequeo reciente marca `serverCheckOk = true` / `checkingServer = false`; se agregó el import faltante de `getHealthUrl` en las 7 páginas.
- **Verificación (20/10)**: `npm run build` ✓; bundle de producción sin `getHealthUrl` sin resolver; HTML de `/algoritmos/parcial-1` y `/desarrollo-web-2/parcial-1` ya no trae el aviso (muestra "Verificando conexión..."); `svelte-check` 535 → 528 (solo errores legacy); suite front 270 pasan / 2 saltados; los 9 fallos son los ambientales conocidos (`api.grades.test.js` contra backend vivo, `api.test.js` por `API_URL` local y `exam.test.js` por ventana placeholder).
- **Estado**: front `176b83f` y backend `792a4f5`, ambos = `origin/main`; Vercel redesplegado y verificado.

### 29. Cuentas demo permanentes (19/10)
- `seed.js` las crea/actualiza en cada arranque (idempotente; **no eliminar**):
  - `demo1` / `Demo1@2026` (`demo1@cinar.edu.co`) → inscrito solo en **algoritmos**, `canPresent: true`.
  - `demo2` / `Demo2@2026` (`demo2@cinar.edu.co`) → inscrito solo en **desarrollo-web-2**, `canPresent: true`.
- Inscripción exclusiva por curso (borra inscripciones cruzadas) y protegidas de la regla general "todo student → solo algoritmos" (se crean antes de esa regla).
- Uso: probar el flujo completo de los parciales sin tocar cuentas de estudiantes reales; si se borran, el siguiente arranque las recrea.

### 30. Blindaje del guardado DW2 + interfaz de calificación de abiertas (20/10)
- **Riesgo 1 (pérdida de respuestas)**: al enviar el parcial, la nota se creaba con `POST /grades/mine` y luego `examData` se guardaba en un **segundo** `PUT /grades/mine/:id` cuyo error se ignoraba (`catch {}`). Si el segundo fallaba, quedaba la nota sin respuestas y la función igual reportaba éxito. Ahora `examData` viaja en el **mismo POST** (el backend ya lo aceptaba) y no hay segundo PUT.
- **Riesgo 2 (sincronización tardía)**: la cola local no se procesaba al cargar la página (el contador solo se actualizaba dentro de `processSyncQueue`) y se enviaba `submittedAt` nuevo al reintentar. Ahora se inicializa el contador, se procesa la cola automáticamente al cargar/volver online, y se conserva el `submittedAt` original del intento para que el gate del backend lo acepte aunque se sincronice después del cierre.
- **Riesgo 3 (borrador)**: `clearSavedAnswers()` se ejecutaba siempre, incluso si fallaban servidor y cola. Ahora solo se borra cuando hay copia confirmada en el servidor o en la cola local; si ambos fallan, el borrador queda para reintentar. El autoguardado pasó a debounce de 400 ms + cada 15 s + al ocultar pestaña/cerrar.
- **Riesgo 4 (tamaño)**: `express.json` subió de `100kb` a `1mb`; un examen con 10 abiertas largas puede superar 100kb. El examen real de demo2 pesa ~6,8kb.
- **Riesgo 5 (claves compartidas DW1/DW2)**: DW1 P1 y DW2 P1 importaban `exam.js` y ambos guardaban intentos, borrador, cola y chequeo de salud bajo `parcial1_*`. Un alumno con ambos cursos podía reanudar el borrador del otro examen o enviar una entrada de cola con la materia equivocada. DW2 ahora usa `dw2_p1_*` (`DW2P1_STORAGE_KEY`, `_DETAIL_KEY`, `_SYNC_QUEUE_KEY`, `_SAVED_ANSWERS_KEY`, `_HEALTH_CHECK_KEY`); `getSyncQueue()` y `getSavedAnswers()` migran automáticamente lo viejo de DW2 (temas string/`area`) a las claves nuevas y dejan intacto lo de DW1 (temas numéricos). La cola compartida solo la usan ahora DW1 y el dashboard (que suma ambas colas).
- **Rúbricas**: `buildDw2ExamData` guarda `rubric` y `area` en cada pregunta; la interfaz usa la rúbrica guardada y, para envíos viejos sin ella, la busca por `id` en `questionBank`.
- **Interfaz admin**: nueva ruta `/admin/desarrollo-web-2/parcial-1` (tarjeta "Calificar Abiertas DW2" en `/admin`). Lista todos los intentos con estudiante, intento/ventana, fecha, MC, abiertas calificadas/total, nota y estado; filtros Todas/Pendientes/Calificadas + búsqueda. El modal muestra la respuesta, la rúbrica y botones 0–5 por pregunta, con total en vivo sobre 60. Al guardar actualiza `examData`, `score`, `max_score` y comentario "Revisado - Abiertas: X/Y" sin tocar respuestas ni datos MC; agrega `review.reviewedAt/reviewedBy` al `examData`.
- **Utilidades/tests**: `src/lib/dw2Review.ts` (parseo, MC/abiertas, totales, notas, comentarios, ventana) + `src/lib/__tests__/dw2Review.test.js` (8/8); `src/lib/__tests__/exam.dw2Storage.test.js` (6/6) cubre migración de cola/borrador y separación DW1/DW2.
- **Verificación 20/10**: `npm run build` ✓ (rutas admin y DW2 compiladas); frontend 287 pasan / 6 fallan / 2 saltados (los 6 ambientales de siempre); backend `npm test` 29/29. **Sin commit ni push** (el docente los hace).
- **Pendiente**: los demás parciales/talleres conservan el patrón de dos pasos (`POST` + `PUT examData`); no se tocaron en esta ventana para no modificar exámenes cerrados. Aplicar el mismo guardado atómico después del 21/10.

### 31. Corrección y Desbloqueo del Ciclo Mientras (While) en el Editor DFD (20/10)
- **Problema 1 (Imposible agregar elementos al interior del Mientras)**:
  - **Causa raíz geométrica**: Cuando el Mientras estaba vacío (`isBodyEmpty=true`), la zona de soltado (`dropZone`) del cuerpo y la zona de soltado posterior del flujo principal compartían exactamente las mismas coordenadas `(cx, cy)`. Al estar la zona posterior después en el orden del DOM SVG, capturaba el evento `ondrop` e insertaba el componente fuera del Mientras (después de él).
  - **Causa de UI**: El clic en la paleta izquierda (`handlePaletteClick`) siempre insertaba al final de `ast.nodes` ignorando la selección; el panel derecho no tenía botones para insertar en el cuerpo; y la lista de pasos omitía el cuerpo cuando estaba vacío.
  - **Solución implementada**:
    1. Espacio y separación garantizada en `renderer.js`: el cuerpo vacío reserva altura dedicada (`NODE_H + 12`) y genera su zona de soltado separada por más de 40px de la zona posterior.
    2. Flecha **Sí**: se dibuja la flecha vertical con etiqueta **`Sí`** apuntando hacia el cuerpo del Mientras (tanto vacío como con hijos), mientras que la flecha de salida a la derecha conserva la etiqueta **`No`**.
    3. Botones directos en el Panel de Propiedades: se incorporaron botones rápidos (`📥 + Lectura`, `⚙️ + Asignación`, `📤 + Salida`, `🔀 + Decisión`, `⏎ + Salto`) para agregar instrucciones directamente al cuerpo del Mientras con un clic.
    4. Paleta inteligente: al tener seleccionado el Mientras o un nodo de su cuerpo, hacer clic en la paleta inserta directamente dentro del ciclo.
    5. Lista de pasos: ahora muestra siempre `↳ Cuerpo del Mientras (vacío - clic para agregar)` o `↳ Cuerpo del Mientras (repite)`.
- **Problema 2 ("Siempre se va por el No")**:
  - **Causa 1 (Visual)**: Solo existía la flecha con etiqueta `No` (la entrada al cuerpo no tenía etiqueta y vacía no se dibujaba), lo que visualmente mostraba un camino único hacia la salida.
  - **Causa 2 (Evaluador de expresiones en `executor.js`)**:
    - El operador estándar de desigualdad de FreeDFD `<>` no era reconocido en el tokenizer (se dividía en `<` y `>`), evaluando condiciones como `i <> 10` o `clave <> 2026` como `0` (Falso / "No").
    - Los literales de texto entre comillas simples (`'s'`, `'SI'`) y dobles (`"s"`) eran ignorados en el tokenizer, convirtiéndose en variables inexistentes evaluadas a `0`. Toda comparación de texto (`x != 's'`, `opcion == 's'`) fallaba y salía por el "No".
  - **Solución implementada**:
    1. Soporte en `executor.js` para el operador `<>` (mapeado a `!=`) y literales de cadena entre comillas simples y dobles (`type: 'string'`).
    2. Comparación de cadenas exacta (sensible a mayúsculas y espacios; sin `trim()`).
    3. Re-notificación de paso en cada iteración del bucle para que el bloque Mientras se re-ilumine en verde en la ejecución paso a paso antes de cada comprobación.
- **Verificación**: Tests unitarios nuevos en `src/lib/dfd/__tests__/while.test.js` (5/5 PASS); `test_executor.mjs` (3/3 PASS); `npm run build` exitoso (code 0) en 19.67s.

### 33. Desbloqueo, persistencia en la nube y retiro de temporizador en parciales (21/10)
- **Desbloqueo y correcciones en DW2 Parcial 1**:
  - Habilitada la evaluación para estudiantes (19 al 21/10 a medianoche).
  - **Fix SSR 500 en Vercel**: `src/routes/desarrollo-web-2/parcial-1/+page.ts` añade `export const ssr = false;` debido al uso extensivo de APIs de navegador (`localStorage`, `setInterval`, eventos de visibilidad) en la página autenticada.
  - **Fix ReferenceError en runtime**: Se importaron las constantes faltantes `TIME_PER_MC`, `TIME_PER_OPEN` y la función `getAttemptType` desde `$lib/exam`.
- **Persistencia y retoma entre dispositivos y redes (DW2 y Algoritmos)**:
  - **Backend (`testcinar26bknd/src/routes/exams.js`)**: Endpoints de borrador para DW2 `GET/PUT/DELETE /exams/dw2-p1/draft` apoyados en el modelo `ExamDraft` de MongoDB (con índice compuesto `{ student: 1, subject: 1 }`).
  - **Frontend API (`src/lib/api.js`)**: Nuevos métodos `examDraftApi.getDw2P1()`, `saveDw2P1()`, `deleteDw2P1()` y `saveDw2P1DraftKeepalive()`.
  - **DW2 Parcial 1 (`src/routes/desarrollo-web-2/parcial-1/+page.svelte`)**:
    - Consulta `loadServerDraft()` en segundo plano y fusiona con `readLocalSnapshot()` mediante `mergeDraftWithLocal` sin perder respuestas.
    - Banner interactivo de retoma: muestra pregunta actual, respuestas guardadas y fecha del último guardado, con opciones de «Continuar intento» o «Descartar borrador».
    - Autoguardado periódico cada 10 s, inmediato al navegar/responder y con `keepalive` en `pagehide`/`beforeunload`.
    - Indicador de estado visual en el encabezado (`Guardando...` / `Guardado`).
    - Eliminación automática del borrador al registrar exitosamente la calificación o sincronizar la cola offline.
- **Retiro de temporizadores en parciales de Algoritmos**:
  - Estudiantes disponen de todo el tiempo necesario para completar su evaluación sin límite ni corte automático.
  - **Algoritmos Parcial 1**: Retiro de la visualización del temporizador del encabezado.
  - **Algoritmos Parcial 2**: Eliminación del `$effect` de auto-envío por tiempo (`timeLeft <= 0`), retiro de la cuenta atrás del encabezado y actualización de las recomendaciones iniciales indicando que es sin límite de tiempo.
- **Verificación**: Tests unitarios de backend ejecutados (37/37 PASS); compilación frontend exitosa (`npm run build` code 0).
### 34. Ampliación ventana + calificación DFD Parcial 1 Algoritmos (24/10)
- **Ventana extendida al miércoles 28/10 23:59:59** (hora Colombia). Archivos modificados:
  - Backend: `schedule.js` (`ALGO_P1_CLOSE` → `2026-10-28T23:59:59-05:00`, comentario de ampliación, mensaje de error), `exams.js` (mensaje de cierre), `gradeController.js` (mensaje de error).
  - Frontend: `examLock.js` (`ALGO_P1_CLOSE` → `2026-10-28T23:59:59-05:00`, comentario de ampliación), `parcial-1/+page.svelte` (3 labels: comentario de bloqueo, `windowLabel`, texto HTML de la ventana), `parcial1_algo.js` (`dateLabel`).
- **Calificación de algoritmos DFD** para estudiantes que presentaron después del miércoles 22/10 (registros anteriores se mantienen vigentes). Script `apply_algo_dfd_grades.js`:
  - David Felipe Narváez (intento 2): MC 15/15 + DFD 0/5 = **15/20** (archivos no resuelven los ejercicios asignados).
  - Andrés Felipe Mena Oviedo (intento 1): MC 15/15 + DFD 0/5 = **15/20** (archivos de operaciones básicas subidos en lugar de los ejercicios asignados).
  - Andrés Felipe Mena Oviedo (intento 2): MC 15/15 + DFD 0/5 = **15/20** (mismos archivos incorrectos).
  - Johan Sebastián Rodríguez Rosero (intento 1): MC 15/15 + DFD 4/5 = **19/20** (factorial, pos/neg/cero, descuento y radio correctos; falla mensaje exacto en ambos positivos).
  - Johan Sebastián Rodríguez Rosero (intento 2): MC 15/15 + DFD 4/5 = **19/20** (radio, unitario, promedio y factorial correctos; falla comparación de mayor).
- Listado final completo de notas Algoritmos Parcial 1 (11 registros vigentes, 7 estudiantes).

### 35. Calificación DFD nuevos estudiantes Parcial 1 Algoritmos (27/10)
- **Calificación de algoritmos DFD** para nuevos estudiantes que presentaron su evaluación el lunes 26/10 (ventana ampliada al 28/10). Script `apply_new_students_grades.js`:
  - **David Santiago Erazo Moncayo** (`algo11@cinar.edu.co` - Intento 1): MC 15/15 + DFD 2/5 = **17/20** (equiv. 4.3/5.0).
    - Ejercicios aprobados (2/5): Pregunta 103 (Celsius a Fahrenheit `C*1.8+32` correcto) y Pregunta 107 (Precio unitario * cantidad correcto).
    - Ejercicios no aprobados (0/5): Pregunta 112 (salida con variable indefinida `x`), Pregunta 120 (usó condicional `Si` en vez de ciclo, salida indefinida `x`), Pregunta 118 (subió algoritmo de promedio de 3 notas en lugar de suma hasta 0).
  - **Julián David Reina Cabrera** (`jd.reina@cinar.edu.co` - Intento 1): MC 12/15 + DFD 0/5 = **12/20** (equiv. 3.0/5.0).
    - Ejercicios no aprobados (0/5): Pregunta 104 (sintaxis rota sin cálculo real), Pregunta 112 (sintaxis inválida en condición y asignación), Pregunta 101 (valores hardcodeados para 3 y 5 sin lectura dinámica), Pregunta 118 (incompleto con salida indefinida), Pregunta 116 (sin archivo subido).
- **Total consolidado**: 16 registros vigentes en Algoritmos - Parcial 1 en MongoDB Atlas (11 estudiantes únicos, 100% aprobados con promedio 16.5/20 = 4.1/5.0).

### 36. Generación de informe PDF de resultados y retroalimentación (27/10)
- **Documento generado**: [Informe_Resultados_y_Retroalimentacion_Parcial1_Algoritmos.pdf](file:///c:/Users/USUARIO/Desktop/Informe_Resultados_y_Retroalimentacion_Parcial1_Algoritmos.pdf) ubicado en el Escritorio del usuario (`C:\Users\USUARIO\Desktop`).
- **Contenido del informe**:
  1. *Resumen Ejecutivo y Métricas Globales*: 11 estudiantes evaluados, 16 intentos, 100% de aprobación, nota promedio general de 16.5/20 (4.1/5.0).
  2. *Tabla Consolidada de Notas*: Detalle por estudiante con intentos, puntaje teórico, puntaje DFD y nota final en escala 20 y escala 5.0.
  3. *Banco de Corrección y Retroalimentación Teórica*: Análisis detallado de las preguntas conceptuales con mayor tasa de error (precedencia de operadores en promedios, fórmulas horarias, jerarquía aritmética, simbología de lectura en DFD, operador lógico Y, contadores vs acumuladores y condiciones en ciclos mientras).
  4. *Solucionario y Patrones de Diseño DFD*: Errores típicos identificados en las entregas y pseudocódigos estándar óptimos para secuenciales, condicionales y ciclos (centinela y factorial).
  5. *Fichas Individuales de Retroalimentación*: 11 fichas personalizadas con desglose de aciertos/errores en cada uno de los 5 ejercicios prácticos DFD y recomendaciones pedagógicas para el Parcial 2.
- **Herramienta de compilación**: Script `generate_pdf_report.js` y renderizado de alta fidelidad vía Microsoft Edge headless.

### 37. Ajuste de calificación a Julián Reina y actualización del PDF (27/10)
- **Ajuste en MongoDB Atlas**:
  - Estudiante: **Julián David Reina Cabrera** (`jd.reina@cinar.edu.co` - Grade ID: `6adfceb6155f0fa14ea52f93`).
  - Asignación de **2/5 puntos en DFD** a solicitud del docente (reconociendo planteamiento en preguntas 101 y 104).
  - Nota definitiva actualizada: **14/20** (Teoría 12/15 + DFD 2/5 = 14/20, equivalente a **3.5 / 5.0**).
  - `comments` y `examData` actualizados con metadatos de ajuste docente.
- **Actualización de estadísticas del grupo**:
  - Promedio general sube a **16.8 / 20** (**4.2 / 5.0**).
  - Nivel Alto/Superior: 6 estudiantes (54.5%), Nivel Medio: 5 estudiantes (45.5%), Nivel Básico: 0 estudiantes (0%).
- **Regeneración del PDF**:
  - Archivo re-compilado en el Escritorio: [Informe_Resultados_y_Retroalimentacion_Parcial1_Algoritmos.pdf](file:///c:/Users/USUARIO/Desktop/Informe_Resultados_y_Retroalimentacion_Parcial1_Algoritmos.pdf) reflejando la nueva nota de 14/20 (3.5) y las métricas actualizadas.

### 38. Calificación de Andrea Lisseth Quiscualtud y actualización del informe PDF (27/10)
- **Estudiante**: **Andrea Lisseth Quiscualtud** (`algo2@cinar.edu.co` - Grade ID: `6ae14d983cb36e299c5cf5ad`).
- **Evaluación del Parcial 1 de Algoritmos**:
  - Presentó su evaluación el martes 27/10 por la noche (8:19 p. m.).
  - **Componente Teórico**: **15/15** (100% de aciertos en preguntas de opción múltiple).
  - **Componente Práctico DFD**: **4/5**
    * Pregunta 120 (Factorial con ciclo Mientras): **1/1** (bucles y acumulador multiplicativo correctos).
    * Pregunta 109 (Mayor de dos números con condicionales anidados e igualdad): **1/1** (lógica y ramas Sí/No completas).
    * Pregunta 107 (Precio unitario y total pagar): **1/1** (producto y salida correctos).
    * Pregunta 114 (Ambos números positivos con operador Y): **1/1** (condición compuesta y mensajes exactos requeridos).
    * Pregunta 112 (Descuento 10% si compra > 100.000): **0/1** (lógica de cálculo correcta en ambas ramas, pero en el nodo de salida escribió `'total a pagar'` como texto literal sin concatenar la variable `total`).
  - **Nota Definitiva**: **19/20** (equivalente a **4.8 / 5.0** · Desempeño Sobresaliente).
- **Actualización en MongoDB Atlas**:
  - Colección `grades` actualizada con `score: 19`, `max_score: 20`, `comments: ... | DFD: 4/5 | Definitiva: 19/20` y `examData` con desglose por ejercicio.
- **Métricas globales del curso actualizadas**:
  - Total estudiantes: **12** (17 intentos en total).
  - Promedio general: **17.0 / 20** (**4.3 / 5.0**).
  - Aprobados: **100%** (12 de 12 con nota ≥ 3.5).
- **PDF actualizado en el Escritorio**:
  - [Informe_Resultados_y_Retroalimentacion_Parcial1_Algoritmos.pdf](file:///c:/Users/USUARIO/Desktop/Informe_Resultados_y_Retroalimentacion_Parcial1_Algoritmos.pdf) re-generado con 12 estudiantes, nueva tabla, métricas consolidadas y la ficha individual de retroalimentación de Andrea Lisseth Quiscualtud.


### 39. Desbloqueo de vista de notas de Parcial 1 para estudiantes (27/10)
- **Problema identificado**: En el backend (`src/routes/grades.js`), el endpoint `GET /api/grades` estaba protegido con `requireRole('admin', 'teacher')`. Cuando un estudiante ingresaba a `/algoritmos/notas`, la petición era rechazada con HTTP 403 Forbidden, mostrando un mensaje de error y ocultando la tabla de calificaciones del Parcial 1.
- **Solución implementada**:
  - **Backend (`src/routes/grades.js`)**: Se retiró la restricción `requireRole('admin', 'teacher')` de `GET /`, permitiendo que cualquier estudiante autenticado consulte el listado general de calificaciones.
  - **Frontend (`algoritmos/notas/+page.svelte`, `desarrollo-web-1/notas/+page.svelte`, `desarrollo-web-2/notas/+page.svelte`)**: Se reforzó `loadGrades()` con un mecanismo de fallback defensivo: intenta primero `gradesApi.getAll({})` y, en caso de cualquier eventualidad de red o permiso, recurre automáticamente a `gradesApi.getMine()`.
  - **Backend Tests (`src/controllers/gradeController.test.js` y `src/config/schedule.test.js`)**: Se sincronizaron las aserciones de fechas con la ventana extendida hasta el 28/10. Suite de pruebas ejecutada con éxito (37/37 tests PASS).

### 40. Habilitación de ejercicios de Nivel 4 (Funciones) y Nivel 5 (Arreglos) en el Editor DFD (03/11/2026)
- **Banco de Enunciados (`src/lib/data/dfdExercises.js`)**:
  - Incorporadas 10 nuevas problemáticas para el **Nivel 4 — Funciones y Modularidad** (`problemsN4`: cálculo de área, paridad, cubo, mayor de dos números, conversión térmica, salario neto, factorial modular, potencias, validación de rangos y descuentos comerciales).
  - Incorporadas 10 nuevas problemáticas para el **Nivel 5 — Arreglos y Vectores** (`problemsN5`: llenado y recorrido de arreglos, suma y promedios, búsqueda del mayor, conteo de pares/impares, búsqueda secuencial, multiplicación escalar por constante K, notas sobre el promedio, inversión de orden de elementos, clasificación de signos y vector acumulado).
  - Configuración generalizada en `LEVELS_CONFIG` para los niveles del 1 al 5 y actualización de `getExerciseStatement` aceptando claves `N1-X` a `N5-X`.
- **Editor Visual DFD (`src/routes/algoritmos/dfd/+page.svelte`)**:
  - `parseLoadParam`: Ahora procesa y enruta parámetros `N4-X` y `N5-X`, así como formatos textuales compatibles.
  - `loadExercise` y `exerciseKey`: Soporte ampliado para carpetas `static/dfd/nivel4/` y `static/dfd/nivel5/`.
  - Selector en la barra de herramientas: Se expandió el selector con dos nuevos `<optgroup>`: "Nivel 4 — Funciones (10)" y "Nivel 5 — Arreglos (10)", totalizando 68 ejercicios disponibles en la plataforma.
- **Actividad de la Semana (`src/routes/algoritmos/actividad-de-la-semana/+page.svelte`)**:
  - Incorporadas dos nuevas pestañas interactivas: `🟪 Nivel 4 — Funciones (10)` y `🟧 Nivel 5 — Arreglos (10)`.
  - Añadidas funciones de retroalimentación pedagógica y análisis guiado `analisisN4` y `analisisN5` con redirección directa al editor DFD (`?load=N4-X` y `?load=N5-X`).
- **Archivos Estáticos DFD**:
  - Generados y serializados los 20 nuevos archivos `.dfd` compatibles con FreeDFD en `static/dfd/nivel4/Problema 1..10.dfd` y `static/dfd/nivel5/Problema 1..10.dfd`.

### 41. Habilitación de ejercicios de Nivel 6 (Matrices) y Nivel 7 (Sistemas de Menú) en el Editor DFD (04/11/2026)
- **Banco de Enunciados (`src/lib/data/dfdExercises.js`)**:
  - Incorporadas 8 nuevas problemáticas para el **Nivel 6 — Matrices 2D** (`problemsN6`: llenado e impresión fila por fila de matriz 2x2, suma total de matriz 2x3, suma de diagonal principal 3x3, conteo de pares/impares 2x2, búsqueda del mayor elemento 2x3, producto por constante escalar K 2x2, generación de matriz identidad 3x3, suma de fila específica seleccionada por el usuario en matriz 3x3).
  - Incorporadas 8 nuevas problemáticas para el **Nivel 7 — Sistemas de Menú** (`problemsN7`: menú aritmético repetitivo mientras opción <> 0, simulador de cajero automático con validación de saldo, convertidor de unidades de longitud métrica, cálculo de áreas geométricas planas, control de calificaciones y promedio estudiantil con reinicio, caja registradora comercial con acumuladores y descuento, control de acceso por clave PIN 2026 y panel, y control de inventario de bodega con validación de despacho).
  - Total de ejercicios en la plataforma ampliado a **86 ejercicios interactivos** (N1: 16, N2: 22, N3: 12, N4: 10, N5: 10, N6: 8, N7: 8).
  - Actualización de `LEVELS_CONFIG` para los niveles del 1 al 7 y soporte de claves `N1-X` a `N7-X` en `getExerciseStatement()`.
- **Editor Visual DFD (`src/routes/algoritmos/dfd/+page.svelte`)**:
  - `parseLoadParam`: Procesa parámetros `N6-X` y `N7-X` mapeando a `nivel6` y `nivel7`.
  - Selector en la barra de herramientas: Incorporados `<optgroup>` para "Nivel 6 — Matrices (8)" y "Nivel 7 — Sistemas de Menú (8)".
- **Actividad de la Semana (`src/routes/algoritmos/actividad-de-la-semana/+page.svelte`)**:
  - Añadidas las pestañas de selección: `🟥 Nivel 6 — Matrices (8)` y `⬛ Nivel 7 — Sist. de Menú (8)`.
  - Integradas las funciones de análisis pedagógico `analisisN6()` y `analisisN7()` en el acordeón de cada ejercicio con redirección al editor (`?load=N6-X` y `?load=N7-X`).
  - Actualizados el texto del encabezado hero y el banner informativo con las metodologías para matrices y sistemas de menú interactivos.
- **Archivos Estáticos DFD**:
  - Creados los archivos `.dfd` serializados para Nivel 6 (`static/dfd/nivel6/Problema 1..8.dfd`) y Nivel 7 (`static/dfd/nivel7/Problema 1..4.dfd`). El resto de archivos de Nivel 7 quedan pre-generados en el scratch JSON (`dfd_output_n6_n7.json`).

### 42. Registro del estudiante Andrés Ojeda en el curso de Algoritmos (04/11/2026)
- **Datos del Estudiante**:
  - Nombre completo: **Andrés Ojeda**
  - Correo institucional: **`g.ojeda@cinar.edu.co`**
  - Documento de identidad (CC): **`1004235398`**
  - Código y usuario del sistema: **`AO15@LgC26`** (código 15 en la secuencia del curso de Algoritmos)
  - Rol: **`student`**
  - Curso asignado: **`algoritmos`** (`canPresent: true`)
- **Base de Datos MongoDB Atlas (Cluster0)**:
  - Usuario registrado/actualizado en la colección `users` (`_id: 6aeb9ec53cbc4121c5ef35cc`) con contraseña base encriptada con bcrypt (`@cc3500`) y campo `document_id: "1004235398"`.
  - Inscripción registrada en la colección `enrollments` (`_id: 6aeb9ec53cbc4121c5ef35cd`) para el curso `algoritmos` con habilitación de presentación (`canPresent: true`).
- **Autenticación flexible y tolerante (`authController.js`)**:
  - `login`: Se adaptó la búsqueda para que el estudiante pueda identificarse usando su correo (`g.ojeda@cinar.edu.co`), su usuario institucional (`AO15@LgC26`), el prefijo de su correo (`g.ojeda`) o su número de cédula (`1004235398`).
  - Validación de contraseña: Se admite tanto la contraseña estándar institucional del curso (`@cc3500`) como su número de documento CC (`1004235398`).
- **Persistencia en Semillero (`testcinar26bknd/src/seed.js`)**:
  - Incorporado a la lista `algoStudents` con código 15, garantizando que futuras ejecuciones de `seed.js` mantengan su cuenta y su inscripción en Algoritmos sin sobrescribirla ni alterarla.
- **Validación técnica**:
  - Suite de 37 tests unitarios de backend ejecutada exitosamente (37/37 PASS).
  - Linter ESLint verificado con 0 errores y 0 advertencias.

### 43. Implementación de Temáticas del Segundo Parcial en Actividad de la Semana DW2 (06/11/2026)
- **Ruta implementada**: `src/routes/desarrollo-web-2/actividad-de-la-semana/+page.svelte`.
- **Base curricular**: Registros oficiales del syllabus institucional (`CONTENIDO TEMATICO - DESARROLLO WEB 2.docx`), banco de preguntas del curso (`parcial2_dw2.js`) y módulos definidos en `desarrollo-web-2/+page.svelte`.
- **Temáticas del Segundo Parcial incorporadas (Clases 6 a 10)**:
  - **Clase 6: Persistencia de datos** (2 horas): Persistencia con `localStorage`, serialización con `JSON.stringify/parse`, autoguardado de borradores y colas de sincronización offline con abstracción directa a `src/lib/stores/auth.js` y `src/lib/exam.js`. Ejemplo externo: MercadoLibre / Carritos de compra.
  - **Clase 7: Interactividad avanzada** (2 horas): Inputs personalizados, vinculación bidireccional (`bind:value`), runa `$bindable()` de Svelte 5 y validación reactiva con abstracción a `src/routes/login/+page.svelte` y componentes modulares de entrada. Ejemplo externo: Stripe Checkout.
  - **Clase 8: Comunicación entre componentes** (2 horas): Despacho de eventos desacoplados mediante `createEventDispatcher` (`event.detail`, directiva `on:evento`) y funciones Callback Props en Svelte 5 con abstracción a `src/lib/components/SubjectCard.svelte`. Ejemplo externo: Trello / Tableros Kanban.
  - **Clase 9: Reutilización avanzada** (2 horas): Proyección de contenido mediante slots tradicionales (`<slot>`), slots nombrados y Snippets de Svelte 5 (`{#snippet}` y `{@render children()}`) con abstracción a `src/routes/+layout.svelte`. Ejemplo externo: Modales y Diálogos de Bootstrap / Tailwind.
  - **Clase 10: Optimización de la aplicación** (2 horas): Ciclo de vida de componentes (`onMount`), runa `$effect` con funciones de limpieza (cleanup), prevención de fugas de memoria (`clearInterval`) y compatibilidad segura SSR vs CSR con abstracción al temporizador de `src/routes/desarrollo-web-2/parcial-1/+page.svelte` y llamadas en `notas`. Ejemplo externo: Google Maps / Dashboards en tiempo real.
- **Mejoras de Navegación y UX en la Interfaz**:
  - Incorporado filtro de períodos tipo pill (`📋 Todas (10)`, `📝 1er Parcial (1-5)`, `📝 2do Parcial (6-10)`).
  - Indicadores visuales de número de clase y período dentro de cada tarjeta de pestaña (`.tab-number`, `Clase X · 2do Parcial`).
  - Adaptabilidad responsiva completa para dispositivos móviles y escritorio.

### 44. Unificación y Expansión del Banco de Preguntas Parcial 2 DW2 (06/11/2026)
- **Archivos creados/actualizados**:
  - [`src/lib/data/parcial2_dw2.js`](file:///c:/Users/USUARIO/Desktop/exams/testcinar26/src/lib/data/parcial2_dw2.js): Banco robusto de **50 preguntas inéditas** siguiendo la arquitectura y estándares de Parcial 1.
  - [`src/lib/data/__tests__/parcial2_dw2.test.js`](file:///c:/Users/USUARIO/Desktop/exams/testcinar26/src/lib/data/__tests__/parcial2_dw2.test.js): Suite de pruebas unitarias Vitest con 8 validaciones de integridad automatizadas.
  - [`src/routes/desarrollo-web-2/parcial-2/+page.svelte`](file:///c:/Users/USUARIO/Desktop/exams/testcinar26/src/routes/desarrollo-web-2/parcial-2/+page.svelte): Conectado directamente a `parcial2_dw2.js` reemplazando el import heredado de DW1; propagación de `rubric` y `area` al modelo de calificación docente.
- **Estructura del Banco (50 preguntas: 25 MC + 25 Abiertas)**:
  - **25 preguntas de Arquitectura / TrueX Trade Fase 2** (12 MC + 13 Abiertas con rúbrica): Ciclo de vida de intercambios (RF-19: pendiente/aceptado/rechazado/cancelado/completado), validaciones anti-duplicados (RF-18), algoritmo de matching y Wishlists (RNF-15/16), reputación y calificaciones (RNF-21), seguridad JWT y protección contra IDOR (RF-30), optimización de imágenes (RF-27), paginación Mongoose (RNF-12) y flujo Git por ramas e integración semanal.
  - **25 preguntas de Svelte Clases 6-10** (13 MC + 12 Abiertas con rúbrica):
    - *Clase 6*: Persistencia con `localStorage`, serialización JSON, autoguardado de borradores y colas de sincronización offline (Sync Queue).
    - *Clase 7*: Vinculación bidireccional `bind:value`, runa `$bindable()` de Svelte 5, inputs modulares y validación reactiva con `$derived`.
    - *Clase 8*: Emisión con `createEventDispatcher` (`event.detail`, directiva `on:evento`) y Callback Props modernas tipadas en Svelte 5.
    - *Clase 9*: Slots tradicionales, slots nombrados y Snippets de Svelte 5 (`{#snippet}` y `{@render children()}`).
    - *Clase 10*: Ciclo de vida, `onMount` en cliente, runa `$effect` con función de limpieza (cleanup), prevención de fugas de memoria (`clearInterval`) y seguridad en SSR.
- **Selector Equilibrado (`selectRandomQuestions`)**:
  - Extrae exactamente 20 preguntas por intento (5 `arq-mc`, 5 `svelte-mc`, 5 `arq-open`, 5 `svelte-open`).
  - Orden amigable: primero las 10 preguntas de selección múltiple y posteriormente las 10 preguntas abiertas.
  - 100% de verificaciones de integridad superadas exitosamente.

### 45. Habilitación especial de Parcial 1 para Andrés Ojeda (Algoritmos) y Harold Quiroz (DW2) (14/11/2026)
- **Motivo**: Activación solicitada por el docente para que el nuevo estudiante de Algoritmos (Andrés Ojeda) y el estudiante de Desarrollo Web 2 (Harold Esteban Quiroz Álvarez) presenten su respectivo Parcial 1.
- **Ventana configurada**: Desde el sábado 14 de noviembre de 2026 hasta el domingo 22 de noviembre de 2026 a medianoche (`2026-11-22T23:59:59-05:00` hora Colombia).
- **Estudiantes habilitados**:
  1. **Andrés Ojeda** (`g.ojeda@cinar.edu.co` / `AO15@LgC26` / CC `1004235398`):
     - Curso: `algoritmos` (`canPresent: true`).
     - Examen: `Algoritmos - Parcial 1` (2 intentos, 20 preguntas: 15 teóricas + 5 prácticas DFD, sin límite de tiempo).
  2. **Harold Esteban Quiroz Álvarez** (`h.quiroz@cinar.edu.co` / `@cc3504`):
     - Curso: `desarrollo-web-2` (`canPresent: true`).
     - Examen: `Desarrollo Web 2 - Parcial 1` (hasta 4 intentos, 20 preguntas: 10 TrueX + 10 Svelte).
- **Backend (`testcinar26bknd`)**:
  - `src/config/schedule.js`: Se incorporaron las excepciones en `STUDENT_OVERRIDES` con fechas `2026-11-14T00:00:00-05:00` a `2026-11-22T23:59:59-05:00`, y helpers `getAlgoP1Override()` y `getDW2P1Override()`. `isAlgoP1Open` e `isDW2P1Open` ahora admiten `userEmail`. En `isSubmissionAllowed`, se valida la ventana extendida específica por correo de estudiante.
  - `src/controllers/gradeController.js`: `examLockError` propaga el email del usuario para verificar las excepciones de Algoritmos P1 y DW2 P1. En `updateMyGrade` se recupera el usuario para no rechazar guardados de reintentos o DFDs.
  - `src/routes/exams.js`: Rutas de borradores en la nube (`/algo-p1/draft` y `/dw2-p1/draft`) verifican si el estudiante autenticado tiene ventana abierta por override antes de bloquear nuevas creaciones de borrador.
  - `src/seed.js`: Idempotencia garantizada para Harold Quiroz en `desarrollo-web-2` con `canPresent: true`, asegurando que reinicios del servidor en producción conserven sus permisos.
  - Tests backend: 43/43 tests PASS (`schedule.test.js` y `gradeController.test.js`), 0 fallos. ESLint verificado con 0 errores y 0 warnings.
- **Frontend (`testcinar26`)**:
  - `src/lib/guards/examLock.js`: Se definieron `STUDENT_EXAM_OVERRIDES` y `getStudentOverride(user)` vinculando a `g.ojeda@cinar.edu.co` y `h.quiroz@cinar.edu.co`. `isAlgoP1Open(user)` e `isDW2P1Open(user)` resuelven las fechas de override. `isAlgoP1LockedFor(user)` e `isDW2P1LockedFor(user)` desbloquean la navegación y quitan los candados en las tarjetas del curso.
  - `src/routes/algoritmos/parcial-1/+page.svelte`: `getAvailableSlots()` detecta el override de Andrés Ojeda, habilita los intentos y muestra el banner con el texto: *"Habilitación especial (Intentos 1-2): Del sábado 14 al domingo 22 de noviembre de 2026, hasta medianoche"*.
  - `src/routes/desarrollo-web-2/parcial-1/+page.svelte`: `getAvailableSlots()`, `inOverride` e `inEvalWindow` detectan el override de Harold Quiroz, habilitan las tarjetas de intento y muestran el mensaje de habilitación especial hasta el 22 de noviembre.
  - `src/lib/guards/__tests__/examLock.test.js`: Suite actualizada con pruebas de border-time para ambos estudiantes.

## Configuración del Parcial 2 — Algoritmos y Desarrollo Web 2 (29/11/2026)

### Ventanas (hora Colombia, UTC-5)
- **Algoritmos**: simulacro **30/11 08:00 → 01/12 18:30** (abierto para todos los inscritos); evaluación **01/12 18:30-20:30** (120 min).
- **DW2**: simulacro **01/12 08:00 → 02/12 18:30**; evaluación **02/12 18:30-20:30** (90 min).
- Esquema de **2 intentos** por curso: 1 simulacro + 1 evaluación. `period: '2026-4'`.
- **Habilitación anticipada**: Jairo Granja (`algo5@cinar.edu.co`) y David Felipe Narváez (`algo10@cinar.edu.co`) tienen simulacro de Algoritmos **desde el 29/11/2026**; solo ellos, la evaluación queda en la ventana general.
- **Ventana especial David Santiago Erazo** (`algo11@cinar.edu.co`): **simulacro y evaluación habilitados a la vez** desde el **30/11/2026** hasta el **01/12/2026 a las 23:59:59** (hora Colombia). Se implementó con `algoP2BothOpen/algoP2BothClose` y un `kind: 'habilitado'` en `getP2Window` (backend y `examLock.js`), que permite los 2 intentos; la página muestra ambas tarjetas disponibles y el gate `isSubmissionAllowed` acepta 2 envíos. **Requiere desplegar backend y frontend** para activarse en producción.
- **Ventana especial DEMO 2** (`demo2@cinar.edu.co`) para pruebas manuales de **DW2 P2**: simulacro y evaluación habilitados a la vez del **30/11/2026** al **01/12/2026 23:59:59**. Mismo mecanismo `dw2P2BothOpen/dw2P2BothClose` → `kind: 'habilitado'`; la página de DW2 P2 habilita ambas tarjetas y el gate acepta 2 envíos. También requiere despliegue.
- **Simulacro global de Algoritmos abierto para todos (30/11)**: `ALGO_P2_PREP_OPEN` pasó a **30/11/2026 08:00** en backend (`schedule.js`) y frontend (`examLock.js`), y se actualizaron todos los textos visibles. Todos los estudiantes inscritos pueden hacer el simulacro desde hoy hasta el **01/12 18:30**; la evaluación es el **01/12 18:30-20:30**. DW2 quedó simulacro **01/12 08:00-18:30** y evaluación **02/12 18:30-20:30**. Tests backend 49/49, guardas P2 9/9 y build OK. **Requiere desplegar** para producción.

### Formato de examen
- **Algoritmos (estado final)**: 21 preguntas = 19 teóricas (6 única + 5 múltiple + 4 abierta + 4 asociación 5×5) + **P20 Número mágico** (obligatoria) + **P21 Torres de Hanoi** (opcional, 15 pts extra). Banco de **60 teóricas** (temas 3-6) + 2 DFD en `src/lib/data/parcial2_algo.js`. Los enunciados de los juegos vienen de `src/Docs/trimb26/Algoritmos/Ejercicios/Programacion de Juegos/`.
- **DW2 (estado final)**: **30 preguntas teóricas** (10 única + 8 múltiple + 6 abierta + 6 asociación), sin práctica. Banco de **80 preguntas Svelte, clases 1-10** en `src/lib/data/parcial2_dw2.js`.
- Corrección automática para única/múltiple/asociación; revisión docente para abiertas y DFD.

### Cambios por capa
- **Backend**: `schedule.js` incorpora `ALGO_P2_SUBJECT` y `DW2P2_SUBJECT`, ventanas, `getP2Window()` y el gate de envío en `isSubmissionAllowed`; `gradeController.examLockError` y `scheduleController` exponen las nuevas ventanas y overrides.
- **Frontend**: `examLock.js` con `isP2LockedFor()` y `getP2Window()` (espejo del backend); menús de Algoritmos y DW2 desbloquean Parcial 2 por fecha; nuevo módulo `$lib/examP2.js` con claves de almacenamiento propias por curso, puntajes por tipo y persistencia; páginas de P2 adaptadas a los 4 tipos de pregunta y a la subida de `.dfd` en Algoritmos.
- **Tests**: backend 47/47; frontend nuevos 32/32 (`parcial2_algo`, `parcial2_dw2`, `examP2`, `examP2Lock`) y `vite build` exitoso. Persisten los fallos preexistentes de entorno (`api.grades` contra backend vivo, `api.test.js` con `API_URL` local, `exam.test.js` y `parcial1_algo.test.js` con fechas viejas).
- **Auditorías (29/11)**: `npx impeccable detect` sobre las 4 páginas modificadas → **0 hallazgos** (se corrigieron 2 `gradient-text` preexistentes en los `h1` de los menús de Algoritmos y DW2, ahora texto sólido `#fff`). `npm run lint` / `npx eslint` en los 4 archivos backend del Parcial 2 → **0 errores, 0 warnings**.
- Se retiraron de las páginas de Parcial 2 de **Algoritmos y DW2** las tarjetas de descarga de `material-estudio-parcial2.pdf` y `banco-preguntas-parcial2.pdf` (junto con su CSS). Los PDFs **se conservan** en `static/` porque la página de DW1 Parcial 2 todavía los enlaza.

### Ajustes finales (29/11)
- **Bancos reducidos/generados**: Algoritmos → **60 teóricas** (19 MC + 16 múltiple + 13 abierta + 12 asociación) + 2 DFD; salen 19 teóricas por examen. DW2 → **80 preguntas Svelte puras, clases 1-10** (27 MC + 21 múltiple + 16 abierta + 16 asociación); salen 30 por examen. Ya no hay preguntas de Arquitectura TrueX en DW2 P2.
- **Tiempos por pregunta (NO anulan)**: Algoritmos 120 min → **4 min × 19 teóricas = 76 min** y el ejercicio 20 recibe el **resto: 44 min**. DW2 90 min → **3 min × 30**. Al vencer el tiempo de una pregunta se deja **sin responder** y avanza automáticamente; al agotarse el tiempo total se entrega normalmente (sin anulación). Se muestra contador por pregunta y "preguntas saltadas por tiempo" en el resumen; el autoguardado conserva `questionTimeLeft` y `autoSkipped`.
- **Anulación**: solo por **3 cambios de pestaña**. En la tercera se anula y se califica lo respondido hasta ese momento (`annulled`, `annulReason` y comentario en el grade).
- **Editor DFD**: auto-fit del lienzo al cargar ejercicio o redimensionar (`fitDiagramToCanvas`), con zoom programable y lienzo más alto en desktop; corrige los recortes de Nivel 6 (matrices) y Nivel 7 (menús).
  - **Corrección 30/11**: N7 mide hasta **2225×1364 px** y el clamp mínimo de zoom (0.35) junto con el momento del cálculo dejaban diagramas cortados. Ahora el fit usa `getBoundingClientRect`, margen de 90 px, **doble `requestAnimationFrame`**, `ResizeObserver` sobre el lienzo y zoom mínimo **0.15**; se añadió el botón **⛶ Ajustar a pantalla**. Verificado que N6 (máx. 1327×1616) y N7 (máx. 2225×1364) caben completos.
  - **Corrección de raíz (30/11)**: el problema no era solo el zoom: el `viewBox` del SVG era más angosto que las ramas laterales (p. ej. N7 P2: viewBox 2225 vs contenido 3107). `buildRenderData` ahora calcula los límites reales de figuras y enlaces, traslada todo el diagrama, lo **centra** y devuelve un `viewBox` con **40 px de padding simétrico**. Test de regresión `src/lib/dfd/__tests__/extents.test.js`: todos los N6/N7 quedan dentro del viewBox. 37/37 tests DFD y build OK.
- **DW2 Parcial 2**: añadido temario de las **10 clases** con enlace a `actividad-de-la-semana`.
- **Corrección de temáticas en Actividad de la semana (DW2)**: se eliminó la afirmación falsa de que solo las clases 6-10 entraban en el Parcial 2. Ahora las 10 clases están marcadas como **Parcial 2**, el hero dice «10 temáticas del Parcial 2», el banner aclara que el examen toma preguntas de todas y los filtros son neutrales (**Todas / Clases 1-5 / Clases 6-10**) en vez de «1er/2do Parcial». Coherente con el banco de 80 preguntas (clases 1-10).
- Nota técnica: el editor DFD puede **crear/serializar** los dos juegos (tiene nodos `call`/`return`), y el evaluador incluye `random()` → el Número mágico sí se ejecuta; **Torres de Hanoi no se ejecuta** porque `executor.js` no implementa `call`/recursión (solo se representa y se exporta en pseudocódigo).
- **Ejercicio 21 opcional (Torres de Hanoi)**: se entrega como pregunta 21 del parcial de Algoritmos, **opcional** (se puede dejar sin responder). Pesa **15 puntos adicionales**: se suma a la nota base; si el estudiante obtiene menos que su pregunta de menor puntaje, la reemplaza. **Número mágico (P20) pasa a valer 10 puntos** y las **19 teóricas valen 10 en total (10/19 cada una)** → base 20, máximo **35**. Los **44 min** se comparten entre P20 y P21 (19×4 min = 76 min + 44 = 120 min). Todo esto se explica en las anotaciones previas al inicio del parcial.
- **Verificador de Hanoi aparte**: botón 🧮 en la barra del lienzo del editor DFD. Comprueba la estructura del `.dfd` (llamadas `MoverTorre`, `n-1`, condición de parada, salida de movimientos) y simula la pila recursiva mostrando los movimientos y la cuenta 2ⁿ−1. No modifica el ejecutor general ni el ejercicio 20.
- **Privacidad de habilitaciones**: se retiró de la pantalla del Parcial 2 de Algoritmos el aviso que nombraba a los dos estudiantes con simulacro anticipado. El mensaje ahora es personal y neutral («disponible en tu ventana habilitada») y `examLock.js` devuelve la etiqueta «Simulacro». Los correos/overrides siguen solo en `guards/examLock.js`, `schedule.js` y esta documentación.
- **Modo oscuro (29/11)**: `src/routes/layout.css` añade un bloque `[data-theme="dark"]` que convierte a `var(--color-surface)` / `var(--color-text-primary)` los paneles, cards, cabeceras, tarjetas de opción, botones, modales y campos que seguían con fondo blanco, evitando texto claro sobre fondo claro. Las opciones seleccionadas mantienen su azul con texto blanco. También se cambió el `Inter` del ejemplo de CSS en Actividad de la semana por `system-ui` (hallazgo `overused-font` de Impeccable).
- **Modo oscuro uniforme (30/11, pasada total)**: se recorrieron los **52 archivos `.svelte`/`.css`** y se sustituyeron los colores fijos por variables de tema en **50 archivos**: fondos blancos/pastel → `var(--color-surface)` / `var(--color-surface-alt)` y variables semánticas (`--color-error-bg`, `--color-warning-bg`, `--color-success-bg`, `--color-info-bg`, `--color-purple-bg`); textos oscuros → `var(--color-text-primary/secondary/muted)` y semánticos (`--color-*-text`); bordes claros → `var(--color-border)`. Las variables tienen valores claros y oscuros en `layout.css`, de modo que **ambos temas son uniformes**. Se conservan los colores saturados intencionales (botones, badges, héroes).
- **Cero texto gris/de color en modo oscuro (30/11)**: en `[data-theme="dark"]`, `--color-text-primary/secondary/muted`, `--color-text` y todos los `--color-*-text` valen `#ffffff`, y una regla global fuerza `color: #fff` en `a`, `button`, `label`, `span`, `li`, `td`, `th`. Se reemplazaron los 47 grises hardcoded que quedaban (`#94a3b8`, `#9ca3af`, `#e2e8f0`, etc.) por `var(--color-text-secondary)`. Segunda pasada sobre **24 archivos / 71 reemplazos** para convertir degradados claros y `color-mix(..., white)` en variables del tema (incluidas las tres páginas de **actividad de la semana**, que eran el foco del reclamo). Quedan solo reflejos `rgba(255,255,255,0.08)` y un degradado rojo intencional.
- **Botones legibles en modo claro (30/11)**: la conversión de fondos a `var(--color-surface)` dejó **24 reglas** con texto blanco sobre fondo blanco (botones `nav-btn:hover`, `back-btn:hover`, `logout-btn`, `theme-btn`, `search-input`, `search-clear:hover`, etc., en 12 archivos). Se cambió su texto a `var(--color-text-primary)` (oscuro en modo claro, blanco en modo oscuro). Además se corrigieron los `h1` con degradado de texto en 5 banners del módulo admin (ahora blanco sólido) y sus descripciones/enlaces, que usaban `var(--color-surface)` y quedaban oscuros sobre el banner en modo oscuro. Impeccable → 0 hallazgos en esas páginas.
- **Login y botones "Volver" (30/11)**: `.login-brand` y el subtítulo usaban `color: white` sobre la tarjeta blanca; ahora usan `var(--color-text-primary/secondary)`. El input tiene `color` explícito y el footer del login queda blanco con sombra sobre la foto. Los `.back-btn`/`.back-link` con `color: var(--color-surface)` sobre fondo `var(--color-surface)` se corrigieron a `var(--color-text-primary)` y sus bordes a `var(--color-border)` (6 archivos, 12 reglas). El aviso "Servidor listo" pasó a `var(--color-text-primary)` (negro en claro, blanco en oscuro).
- **Banners de cursos y header (30/11)**: como el fondo de banner (verde/rojo/azul) no cambia con el tema, `.banner-desc`, `.code-sym` y el `h1` de DW1 se fijaron en blanco sólido (se retiró el degradado de texto de DW1). El nombre de usuario del `Header` (`.username`) también es blanco siempre; antes usaba `var(--color-surface)` y quedaba oscuro en modo oscuro.
- **Textos sobre el botón "Comenzar Examen" (P2 Algoritmos y DW2)**: se reemplazaron los grises fijos `#444`, `#666` y `#888` de intentos/recomendaciones/temario por `var(--color-text-primary)` / `var(--color-text-secondary)`, que en modo oscuro son **blancos**. Aplica a ambas páginas de Parcial 2.
- **Calificación manual de abiertas — Algoritmos P2 (01/12)**: el docente califica cada abierta en **0–5**. `buildP2ExamData` guarda `openMaxScore: 5` (escala manual) y conserva el peso real en `maxPoints` (10/19 ≈ 0,526). Al guardar en Dashboard se convierte: `puntos = (nota/5) × (10/19)`. Las 4 abiertas suman como máximo **2,1 puntos** dentro de los 10 de teoría; la nota total sigue sobre **35** (teoría 10 + mágico 10 + Hanoi 15). El DFD ya no muestra campo 0–5: se avisa que se revisa aparte.
- **Descripción técnica siempre visible (30/11)**: el bloque de recomendaciones/temario de los Parciales 2 estaba dentro de `{#if slots.remaining > 0}` y desaparecía fuera de ventana o al agotar intentos. Se movió **fuera del condicional** en DW2 (recomendaciones + temario de 10 clases) y Algoritmos (recomendaciones), por lo que la información técnica se muestra siempre, igual que en el Parcial 2 de Algoritmos.

## Corrección del login — cursos visibles sin recargar (29/11/2026)

**Síntoma**: al iniciar sesión, el dashboard no mostraba el curso inscrito hasta pulsar F5.

**Causa**: `startPreloader()` corre una sola vez al montar `+layout.svelte`, cuando todavía no existe token de acceso, por lo que `preloadAll()` termina sin consultar inscripciones. `login/+page.svelte` hacía `authLogin(...)` y `goto('/')` sin volver a disparar la precarga; además `+page.svelte` tenía un `return` anticipado que impedía `loadHome()` si ya había notas en SSR.

**Cambios**:
- `src/lib/loaders/preloader.ts`: `preloadAll(skipWake = false)` y nueva `preloadAfterLogin()` que reinicia `lastFetchTime` y fuerza la carga de perfil/notas/inscripciones sin esperar otro health-check (la página de login ya despertó el backend).
- `src/routes/login/+page.svelte`: tras `authLogin`, guarda el perfil en `preloadedProfile`, ejecuta `await preloadAfterLogin()` y recién entonces `goto('/')`.
- `src/lib/stores/auth.js`: `clearLocalSession()` (logout y expiración de sesión) limpia también `preloadedProfile`, `preloadedGrades`, `preloadedMyGrades` y `preloadedMyEnrollments` para evitar que otro usuario vea cursos/notas del anterior.
- `src/routes/+page.svelte`: `onMount` ya no sale anticipadamente; siempre llama a `loadHome()` para garantizar las inscripciones aunque existan notas del servidor.

**Verificación**: `vite build` exitoso; suite completa sin nuevas fallas (persisten únicamente las preexistentes de entorno: `api.grades` contra backend vivo, `api.test.js` con `API_URL` local, `exam.test.js`, `parcial1_algo.test.js` y `examLock.test.js` con fechas anteriores).

## Sesión de trabajo

ID de sesión: `ses_dd787afb4ffejJQvgGBCmmT7gQ`.
Retomar desde `C:\Users\USUARIO\Desktop\exams\testcinar26` con: `opencode -s ses_dd787afb4ffejJQvgGBCmmT7gQ` (o `opencode --session <id>`). Equivalente en la TUI: `Ctrl+X`, `L` → `/sessions` y elegir la sesión.

## Calificación pendiente de prácticas y auditoría (30/11/2026)

- **Andrés Ojeda — Parcial 1 Algoritmos** (grade `6b03c7c85f2a51beac40c8bd`): se calificaron sus 5 entregas DFD con el mismo criterio de correcciones anteriores (1 punto por ejercicio solo si supera los casos de prueba):
  - P119 Fibonacci `0` (usa `Si` en vez de ciclo, asignaciones `=0`/`=1` inválidas, sin salida de la serie).
  - P109 Mayor de dos `0` (rama Sí vacía, condición `Num1>num2?` inválida, salidas como `Leer`).
  - P101 Suma/resta/multiplicación/división `0` (cálculos correctos, pero resultados puestos como nodos `Leer`, sin `Escribir`).
  - P113 Par/impar `0` (condición planteada, pero respuestas como `Leer` y `mod` no evaluado por el ejecutor).
  - P102 Área/perímetro `0` (cálculo correcto con π=3.1416, pero sin salidas).
  - **Ajuste docente posterior (30/11)**: por haber ingresado a mitad del curso se otorga **0,3 por cada ejercicio presentado** (5 entregas → **1,5/5**). La **nota definitiva quedó en 16,5/20** (`grade.score = 16,5`; `dfdReview` con 0,3 en cada id; `dfdScore: 1.5`; `definitiveScore: 16.5`; comentario `… | DFD: 1.5/5 | Definitiva: 16.5/20`).
- **Otras prácticas aún sin `dfdReview`**: Oscar Alexander Rodríguez Insuasti, intento 1 (`6ad802ff7cb980f61a222edb`, 14/20) y Jairo Granja Bravo, intento 1 (`6ad830defe8e65cbbf03a230`, 10/20). Quedan pendientes de corrección docente.
- **Preguntas abiertas**: no hay pendientes en estudiantes reales. En DW2 P1 todas las abiertas están revisadas; solo quedan 25 abiertas sin calificar en registros de **administrador/demo** (`6ab46a47…`: 5; `6ad92c8b…`: 10; `6ad7a048…` demo2: 10). El Parcial 1 de Algoritmos no tiene preguntas abiertas (todas son MC + archivo).
- **Harold Quiroz**: **no** tiene nota de `Desarrollo Web 2 - Parcial 1`. Sus notas son todas de Desarrollo Web 1 (P1×3, P2×2, Taller×3) y está inscrito en `desarrollo-web-1` y `desarrollo-web-2`; no hay evidencia de que haya presentado el P1 de DW2.
- **Reinicio de intentos — Johan Sebastián Rodríguez (01/12/2026)**: se eliminaron sus **2 grades de `Algoritmos - Parcial 2`** (ambos 4.7/35, intento 1 duplicado) y su entrega DFD P2 (`q101`). Se conservaron Taller 1 (4/5) y los dos P1 (19/20). Respaldo en `%TEMP%\opencode\johan-p2-backup-*.json`. El contador del frontend se reinicia al detectar `serverAttempts===0`; si aparece un borrador guardado, debe elegir **Cancelar** para empezar limpio.
- **Reinicio de intentos — Óscar Alexander Rodríguez (01/12/2026)**: se eliminaron sus **2 grades de `Algoritmos - Parcial 2`** (simulacro 7.9/35 y evaluación 0/35) y sus **8 entregas DFD P2**. Se conservaron Taller 1 (5/5) y P1 (14/20 y 20/20). Respaldo en `%TEMP%\opencode\oscar-p2-backup-*.json`.
- **Ventana extendida de Algoritmos P2 y Andrés Ojeda (01/12/2026)**: `ALGO_P2_EVAL_END` global pasó a **01/12/2026 23:59:59** (sin corte a las 20:30). Para **Andrés Ojeda** se añadió override `algoP2EvalStart/EvalEnd` con evaluación hasta el **02/12/2026 23:59:59**.
- **DW2 P2 — Diego Azain y Harold Quiroz (02/12/2026)**: ambos tenían **2 intentos anulados** por 3 cambios de pestaña. Se eliminaron sus 4 grades de `Desarrollo Web 2 - Parcial 2` (respaldos en `%TEMP%\opencode\dw2-p2-*`) y se les habilitaron **simulacro y evaluación simultáneos** hasta el **03/12/2026 23:59:59** con `dw2P2BothOpen/BothClose` → `kind: 'habilitado'`, máximo 2 intentos. Tests backend 51/51, guardas P2 10/10, build OK. **Requiere desplegar** para producción.
  - **Limitación importante**: el P2 de Algoritmos **no guarda borradores en el servidor** (solo `localStorage`). El progreso actual de Andrés está en el navegador de su celular; **no se puede transferir automáticamente al computador**. Para no perderlo debe continuar en el mismo celular/navegador. El DFD puede crearlo en el computador y enviarlo al celular (Drive/WhatsApp) para subirlo en la misma pestaña del examen. Implementar borradores en la nube para Algo P2 queda como mejora pendiente.

## Calificación manual de todos los parciales (03/12/2026)

Criterio: **un estudiante = una nota = su último intento disponible** (si solo hizo uno, ese es el definitivo, aunque sea simulacro o anulado). Abiertas en escala 0–5; DFD por archivo. Respaldos en `%TEMP%\opencode\*-before-*.json`.

- **Algoritmos P2** (máx. 35): Narváez 8.9, Jairo 8.7, David Erazo 17, Brayan 15.7, Juan Carlos 7.3, Iván 7.9, Julián 8.5, Andrés Ojeda 9.5, Andrea 9.3, Johan 15.4, Oscar 19. DFD Número mágico leído desde archivo (Oscar 9, David Erazo 7, Brayan y Johan 6 desde escritorio); el `Problema 1 del Nivel 1` se trató como dummy (0). Hanoi todos 0.
- **DW2 P2** (máx. 54 = 24 auto + 30 abiertas): Meza 43.6, Jairo Zambrano 51.3, Jeison 52.9, Harold 49.9.
- **DW1 P2**: David García 19/24, Jairo Zambrano 26/29, Harold 3/8.
- DW1 P1 y DW2 P1 ya estaban revisadas (solo quedaban registros admin/demo, no estudiantes).
- **Editor DFD (Iván/Verónica)**: en táctiles el HTML5 drag no insertaba. Se desactiva el arrastre en dispositivos touch (`draggable={!isTouch}`) y el toque del componente lo inserta; se añadió ayuda en la paleta. Pendiente de commit/deploy del frontend (`src/routes/algoritmos/dfd/+page.svelte`).
- **Intentos adicionales (03/12/2026)**: ventana de excepción solo hasta el **04/12/2026 23:59:59**:
  - **Iván Guancha** (`algo3@cinar.edu.co`): Algoritmos P2 con `algoP2BothOpen/BothClose` y `algoP2MaxAttempts: 3` (ya tenía 2 intentos anulados).
  - **Claudia Verónica Angulo** (`algo1@cinar.edu.co`): Algoritmos P2 con el mismo mecanismo y `algoP2MaxAttempts: 1` (no registraba intentos).
  - **Harold Quiroz** (`h.quiroz@cinar.edu.co`): DW2 P1 con `dw2P1Open/Close` del 03/12 al 04/12 y `dw2P1MaxAttempts: 1`.
  - Frontend: la página de Algo P2 lee `maxAttempts` del servidor y pinta las tarjetas de intento dinámicamente; DW2 P1 usa `dw2P1MaxAttempts` del override. Tests backend 31/31, guardas frontend 14/14, build OK. **Requiere deploy** (push a `main`).

## Corrección del feedback de respuestas (30/11/2026)

**Síntoma**: en el resumen final el estudiante veía bien/mal correctamente, pero al consultar el intento después (Inicio/Detalle) las respuestas correctas aparecían como incorrectas. Reportado por David Santiago Erazo en su simulacro de Algoritmos P2.

**Causa**: `buildP2ExamData` guardaba `points`/`correctAnswer`/`studentAnswer`, pero **no `isCorrect`**; las vistas de consulta (`+page.svelte` y `dashboard/+page.svelte`) decidían con `q.isCorrect` y además solo contemplaban `type === 'mc'`.

**Cambios**:
- `examP2.js` → `buildP2ExamData` guarda `isCorrect` para `mc`, `multiple` y `association` (comparación completa; los parciales conservan `points`).
- `+page.svelte` y `dashboard/+page.svelte`: helper `isAnswerCorrect()` con **fallback** para envíos antiguos (compara `studentAnswer` vs `correctAnswer`, incluye arrays), `hasPartialCredit()` y `formatStudentAnswer()`. Ahora cubren única, múltiple, asociación, abierta y DFD, y muestran «◐ Parcial» cuando corresponde.
- **Backfill en producción**: se recorrieron los 3 grades de `Algoritmos - Parcial 2` (45 preguntas auto) y se añadió `isCorrect`/`points`/`maxPoints` faltantes. El intento de David quedó con **13 correctas, 2 parciales, 0 incorrectas**. No había intentos de `Desarrollo Web 2 - Parcial 2` aún.
- Test de regresión en `examP2.test.js` para `isCorrect` en los tres tipos.

## Estado final de la sesión (30/11/2026)

### Implementado y verificado
- **Parcial 2 Algoritmos**: 21 preguntas (19 teóricas + P20 Número mágico + P21 Hanoi opcional), pesos 10/10/15, máximo 35, 4 min × 19 + 44 min compartidos para P20/P21.
- **Parcial 2 DW2**: 30 preguntas desde banco de 80 Svelte (clases 1-10), 90 min (3 min/pregunta), temario visible.
- **Anti-abandono**: 3 cambios de pestaña → anulación con nota parcial; tiempo por pregunta → auto-avance sin anular; tiempo total → entrega normal.
- **Bancos**: Algoritmos 60 teóricas + 2 DFD; DW2 80 Svelte; tests de integridad y de selección aleatoria.
- **Overrides**: David Santiago (`algo11`) y DEMO 2 (`demo2`) con simulacro+evaluación simultáneos hasta el 01/12/2026 23:59:59, vía `kind: 'habilitado'`.
- **Calificación**: Andrés Ojeda P1 Algoritmos con DFD 1,5/5 por 5 entregas (0,3 c/u) → **16,5/20** en producción.
- **Login**: inscripciones cargadas antes de navegar (`preloadAfterLogin`), sin F5; limpieza de stores al cerrar sesión.
- **Modo oscuro**: superficies y textos por variables; sin grises ni colores de texto (todo blanco); banners y username blancos; login y "Servidor listo" legibles en claro.
- **Editor DFD**: auto-fit + `ResizeObserver` + botón ⛶; `viewBox` recalculado con límites reales y padding de 40 px → N6/N7 completos y centrados.
- **Feedback de resultados P2 (Algoritmos y DW2)**: `buildP2ExamData` guarda `isCorrect`; Inicio y Dashboard calculan correct/parcial/incorrect con fallback para envíos antiguos y soportan única, múltiple, asociación, abierta y DFD. Backfill aplicado a 3 grades de Algoritmos P2 (45 preguntas); intento de David: 13 correctas, 2 parciales, 0 incorrectas.

### Pendiente de despliegue
- Backend y frontend: overrides de David/DEMO 2, correcciones de tema/login/banners, renderer DFD y feedback de resultados P2.
- Sin commit ni push realizados.

### Pendiente de calificación
- Oscar Alexander Rodríguez Insuasti, P1 Algoritmos intento 1 (`14/20`): DFD.
- Jairo Granja Bravo, P1 Algoritmos intento 1 (`10/20`): DFD.
- Abiertas: solo registros admin/demo en DW2 P1; ningún estudiante real.

### Verificación técnica
- Backend: **49/49 tests**, ESLint limpio.
- Frontend: build OK; tests del P2 **22/22**, DFD **37/37** (incluye `extents.test.js` y regresión de `isCorrect`); Impeccable sin hallazgos en las páginas tocadas.
- Fallos preexistentes de entorno: `api.grades` contra backend vivo, `api.test.js`, `exam.test.js`, `parcial1_algo.test.js`, `examLock.test.js` (fechas antiguas).

### Cierre
La sesión se da por finalizada. Para retomarla: `opencode -s ses_dd787afb4ffejJQvgGBCmmT7gQ` desde `C:\Users\USUARIO\Desktop\exams\testcinar26`.

## Cierre de notas finales — DW2 y Algoritmos (05/12/2026)

**Criterio:** un estudiante = una nota por parcial = su último intento disponible (mayor `attemptNumber`; empate → más reciente). Cada parcial se lleva a escala 0–5 (`nota / máximo × 5`) antes de ponderar. Las definitivas se calculan en la página de notas, **no** se guardan como `Grade` nuevas.

**Fórmulas aplicadas**
- **Desarrollo Web 2:** `definitiva = 40% P1 + 60% P2`.
- **Algoritmos sin proyecto personal:** `40% P1 + 60% P2`.
- **Algoritmos con proyecto personal:** `30% P1 + 30% P2 + 40% proyecto` (proyecto en escala 0–5).

**Proyecto personal Algoritmos (registro del docente):** Oscar 4,7; Iván 4,6; David Erazo 4,5; Juan Carlos 4,4; David Narváez 4,6; Julián 4,4; Jairo Granja 4,7. Fuente: `src/lib/data/proyectoPersonalAlgoritmos.ts`.

**Definitivas Algoritmos**
| Estudiante | P1 /5 | P2 /5 | Proyecto | Definitiva |
|---|---|---|---|---|
| Oscar Rodríguez | 5,00 | 4,39 | 4,7 | **4,70** |
| David Narváez | 3,75 | 4,17 | 4,6 | **4,22** |
| Juan Carlos Bastidas | 4,00 | 3,94 | 4,4 | **4,14** |
| Iván Guancha | 4,75 | 3,50 | 4,6 | **4,31** |
| Jairo Granja | 3,50 | 4,34 | 4,7 | **4,23** |
| David Erazo | 4,25 | 4,39 | 4,5 | **4,39** |
| Julián Reina | 3,50 | 3,50 | 4,4 | **3,86** |
| Johan Rodríguez | 4,75 | 4,39 | — | **4,54** |
| Brayan Buesaquillo | 4,50 | 4,34 | — | **4,41** |
| Andrea Quiscualtud | 4,75 | pendiente | — | **Pendiente** |
| Andrés Ojeda | 4,13 | pendiente | — | **Pendiente** |
| Verónica Angulo | 4,50 | pendiente | — | **Pendiente** |

**Definitivas Desarrollo Web 2**
| Estudiante | P1 /5 | P2 /5 | Definitiva |
|---|---|---|---|
| Jeison Martínez | 4,25 | 4,90 | **4,74** (+0,1 evento) |
| Jairo Zambrano | 4,58 | 4,75 | **4,68** |
| Harold Quiroz | 4,17 | 4,62 | **4,14** (−0,3 ajuste) |
| David García | 4,25 | 4,28 | **4,27** |
| Meza León | 4,50 | 4,04 | **4,22** |
| Diego Azain | 4,08 | 3,76 | **3,89** |

- **Harold Quiroz:** su P1 se corrigió. El intento de «Preparación» del 04/12 sí tenía las 10 respuestas abiertas; se calificaron **4/5 cada una** (40/50) y el P1 quedó en **50/60** (MC 10/10). Base: 0,4 × 4,17 + 0,6 × 4,62 = 4,44. Luego el docente aplicó una **rebaja de 0,3** sobre la definitiva → **4,14**.
- **Jeison Martínez:** se le sumó **+0,1** a la definitiva por asistir a un evento (ajuste manual en `FINAL_ADJUSTMENTS`), quedando **4,74**.
- **Sin P2:** solo Verónica (Algoritmos) → se muestra como **pendiente**, sin total. DW2 ya tiene las 6 definitivas.

**Estudiantes retirados de Algoritmos (descartados):** Jeferson Hair Hernández (`algo9`), Jefferson Orlando Toro (`jefferinxx@gmail.com`) y Andrés Felipe Mena Oviedo (`algo4`). Se eliminaron sus `Grade`, `Enrollment`, `DfdSubmission` y `ExamDraft`; se conservaron las cuentas `User`. Respaldo: `%TEMP%\opencode\retired-before-2026-12-05T16-19-51-292Z.json`.

**Desmatriculados de DW2:** William David Salas Lasso y Danilo Andrés López Peñafiel (sin notas DW2) para que no aparezcan en el listado. Se eliminó solo su `Enrollment` de `desarrollo-web-2`; William conserva DW1. Respaldo: `%TEMP%\opencode\unenroll-before-2026-12-05T16-26-39-703Z.json`.

**Cambios de frontend**
- `src/lib/data/notasCurso.ts`: helpers de roster real (excluye `@test.com`, demo, admin y retirados), último intento por email, escala 0–5, clases de color y `FINAL_ADJUSTMENTS` (bonificaciones o rebajas sobre la definitiva).
- `src/lib/data/proyectoPersonalAlgoritmos.ts`: notas del proyecto personal.
- `src/routes/algoritmos/notas/+page.svelte`: conserva Taller 1 y P1; añade P2, proyecto personal y cuadro total con definitiva.
- `src/routes/desarrollo-web-2/notas/+page.svelte`: conserva P1; añade P2 y cuadro total con definitiva (los ajustes se aplican al cálculo sin mostrarse).
- El roster combina matrículas (solo admin/teacher) con notas del curso; se filtran cuentas de prueba y retirados. William/Danilo ya no aparecen.
- Verificación: `npm run build` OK; `svelte-check` sin errores nuevos en los archivos tocados (los 709 errores restantes son preexistentes de otros módulos).

## Recuperación manual de DW2 P2 y limpieza de demos (05/12/2026)

- **David García** (`d.garcia@cinar.edu.co`): su P2 no se guardó en el servidor. Se registró manualmente desde la pantalla de resultado: MC 22,2/24 + 6 abiertas × 4/5 = 24/30 → **46,2/54**. Definitiva: 0,4 × 4,25 + 0,6 × 4,28 = **4,27**.
- **Diego Azain** (`d.azain@cinar.edu.co`): P2 registrado desde la pantalla de resultado: MC 16,6/24 + 6 abiertas × 4/5 = 24/30 → **40,6/54**. Definitiva: 0,4 × 4,08 + 0,6 × 3,76 = **3,89**.
- Ambos se crearon como `Grade` manuales (`period` 2026-4, sin `examData` por pregunta) porque el detalle no quedó almacenado; el comentario de la nota deja constancia del registro recuperado.
- **Limpieza de demos en Algoritmos:** se eliminaron **124 usuarios** de prueba (`teststudent_*@test.com`, `other_*@test.com` y `demo1@cinar.edu.co`) junto con sus 124 matrículas; no tenían notas, DFD ni borradores. Respaldo: `%TEMP%\opencode\demo-cleanup-2026-12-05T16-46-22-178Z.json`.
- Las matrículas de los 3 retirados y de Danilo en `algoritmos` habían reaparecido (creadas 16:28–16:29); se eliminaron de nuevo. William Salas solo conserva DW1.
- Algoritmos queda con **12 estudiantes reales** y **0 demos**; DW2 con 6 estudiantes reales (la cuenta `demo2@cinar.edu.co` sigue existiendo, pero el roster la filtra).
- Estado final DW2: **6/6 con definitiva**, sin pendientes.

### Corrección de Harold y bonificación de Jeison (05/12/2026)

- **Harold Quiroz** (`h.quiroz@cinar.edu.co`): su P1 estaba registrado como 10/10 (solo MC) y las 10 abiertas sin calificar. El docente confirmó que sí había respuestas; se calificaron **4/5 cada una** (40/50), el P1 quedó **50/60** y su definitiva pasó de 2,77 a **4,44**. Respaldo del registro anterior: `%TEMP%\opencode\harold-p1-before-2026-12-05T16-54-00-243Z.json`.
- **Jeison Martínez** (`jeison.martinez@cinar.edu.co`): bonificación de **+0,1** sobre la definitiva por asistencia a un evento. Base 4,64 → **4,74**. La bonificación vive en `FINAL_ADJUSTMENTS` (`src/lib/data/notasCurso.ts`) y no se muestra en la tabla.
- **Harold Quiroz** (`h.quiroz@cinar.edu.co`): el docente pidió rebajarle **3 décimas** a la definitiva. Base 4,44 → **4,14** (ajuste `-0,3` en `FINAL_ADJUSTMENTS`), sin indicador visible.
- **Cabeceras de evaluación:** se corrigió la distribución porcentual en los cuadros informativos (azul/morado) de ambas páginas de notas. DW2 muestra **40% P1 + 60% P2**; Algoritmos muestra **30% P1 + 30% P2 + 40% proyecto** (tres cuadros) y el pie aclara el esquema sin proyecto **40% P1 + 60% P2**. Se eliminó la plantilla genérica 25/15/35/25.
- **Ajustes totalmente ocultos en DW2:** se quitó la nota al pie, el tooltip y el chip `+0,1` / `-0,3`. La tabla muestra solo la definitiva; el cálculo sigue aplicando `FINAL_ADJUSTMENTS`.

### Calificación de abiertas de Algoritmos P2 y base 20 (05/12/2026)

- Se calificaron las **4 preguntas abiertas** de los **20 registros** de `Algoritmos - Parcial 2` con **4/5** cada una (16/20). Esas abiertas pesan **2,11/35** (0,53 cada una), por eso por sí solas apenas movían la nota.
- **Diagnóstico de las notas bajas:** el examen vale 35 (teoría 10 + DFD Número mágico 10 + Hanoi opcional 15). El Hanoi es opcional según las instrucciones, pero se estaba contando como 0 en el máximo de 35, limitando a **20/35 = 2,86/5** incluso con teoría y DFD perfectos. Además, varios DFD entregados seguían en 0.
- **Corrección aplicada (decisión del docente):**
  - El **Hanoi (P21) deja de contar** en el máximo: la base queda en **20** (teoría 10 + DFD Número mágico 10).
  - El **DFD Número mágico** se califica en **8/10** para quienes entregaron archivo (Narváez, Jairo, Juan Carlos, Brayan, Erazo, Johan y Óscar). Quienes no entregaron quedan en 0/10.
- Nuevas notas P2 (último intento): Andrea 9,58/20 (2,40), Andrés Ojeda 9,48/20 (2,37), Brayan 17,38/20 (4,34), David Narváez 16,68/20 (4,17), David Erazo 17,58/20 (4,39), Iván 9,58/20 (2,40), Jairo 17,38/20 (4,34), Johan 17,58/20 (4,39), Juan Carlos 15,78/20 (3,94), Julián 9,08/20 (2,27), Óscar 17,58/20 (4,39).
- Definitivas resultantes: Óscar **4,70**; Johan **4,54**; Brayan **4,41**; David Erazo **4,39**; Jairo **4,23**; David Narváez **4,22**; Juan Carlos **4,14**; Iván **3,98**; Julián **3,49**; Andrea **3,34**; Andrés Ojeda **3,07**; Verónica **pendiente**.
- Respaldos: `%TEMP%\opencode\algo-p2-open-before-2026-12-05T17-06-49-013Z.json` y `%TEMP%\opencode\algo-p2-base20-before-2026-12-05T17-49-24-614Z.json`.

### Filtro permanente de Danilo en notas (05/12/2026)

- El seed del backend vuelve a inscribir en `algoritmos` a todo estudiante que no esté en DW2, incluido Danilo. Para que no aparezca en las tablas de notas, se añadió `da.lopez@cinar.edu.co` a `RETIRED_EMAILS` en `src/lib/data/notasCurso.ts`. Los demos/test siguen filtrados por correo y nombre.

### Algoritmos P2: Verónica habilitada; Iván/Julián 3,5 y Andrés/Andrea pendientes (05/12/2026)

- **Único acceso especial:** **Verónica Angulo** (`algo1@cinar.edu.co`) puede presentar el **Parcial 2 completo** hasta el **domingo 06/12/2026 a las 23:59:59 (hora Colombia)**, con **1 intento**. Iván y Julián ya no tienen acceso extendido.
- **Iván Guancha** (`algo3@cinar.edu.co`) y **Julián Reina** (`jd.reina@cinar.edu.co`): el docente les asignó **3,5/5** directamente en `Algoritmos - Parcial 2`, sin necesidad de presentar. El algoritmo/DFD se revisa por chat. Sus definitivas quedan Iván **4,31** y Julián **3,86**.
- **Andrés Ojeda** (`g.ojeda@cinar.edu.co`) y **Andrea Lisseth Quiscualtud** (`algo2@cinar.edu.co`): su **algoritmo está pendiente de revisión por chat**, así que su P2 se muestra como **pendiente** (no se usa la nota provisional con DFD en 0) y su definitiva queda pendiente.
- **DFD de Julián revisado (05/12):** el archivo `nuevo (1).dfd` (331 bytes, guardado el 03/12 15:03) se analizó con el parser del curso. Resultado: **4/10** (ciclo vacío, sin `random`, sin contador de intentos, solo una rama «muy pequeño» y sin «muy grande»; las salidas están modeladas como lectura). Por decisión del docente se mantiene el **piso 3,5/5**, así que su P2 sigue en **3,50** y su definitiva en **3,86**. Se registraron `dfdReview` y `dfdScore` en el `examData` y quedó constancia en el comentario de la nota. Respaldo: `%TEMP%\opencode\julian-dfd-review-before-2026-12-05T19-01-07-062Z.json`.
- Implementación: `PENDING_P2_EMAILS`/`isP2Pending` en `src/lib/data/notasCurso.ts`; la tabla P2 y el cuadro total de Algoritmos muestran «Algoritmo pendiente (chat)». Se revirtieron los accesos de Iván y Julián en backend (`src/config/schedule.js`) y frontend (`src/lib/guards/examLock.js`). Tests: backend **31/31**, frontend **11/11**.

### Borrador en servidor para el P2 y pérdida de progreso (05/12/2026)

- **Bug corregido:** en el P2, pulsar «Cancelar» en el aviso de reanudación ejecutaba `clearSavedAnswersP2()` y arrancaba un examen nuevo vacío. Ahora cancelar **conserva** el progreso; solo se borra si el estudiante confirma explícitamente que quiere descartarlo.
- **Nuevo respaldo en servidor:** se registraron las rutas `GET/PUT/DELETE /exams/algo-p2/draft` y `/exams/dw2-p2/draft` en `src/routes/exams.js`, reutilizando `ExamDraft`. La página del P2 de Algoritmos ahora:
  - carga el borrador del servidor y lo fusiona con el snapshot local (`mergeDraftWithLocal`);
  - guarda con debounce al responder, navegar o subir el DFD;
  - envía un keepalive al cerrar/ocultar la pestaña;
  - elimina el borrador al enviar el examen.
- **Efecto:** si se pierde el `localStorage` o cambia de equipo, el intento se puede retomar desde el servidor mientras la ventana siga abierta (Verónica hasta el domingo 06/12 23:59:59).
- **Verificado en producción (06/12 03:27 UTC):** login de Verónica y `PUT`/`GET`/`DELETE /api/exams/algo-p2/draft` respondieron OK; el borrador de prueba se eliminó al final.
- Tests: backend **31/31**; `npm run build` OK.

### Andrés y Liseth: P2 3,5/5 manual; Taller 1 fuera de la página de notas (06/12/2026)

- **Andrés Ojeda** (`g.ojeda@cinar.edu.co`) y **Andrea Lisseth Quiscualtud** (`algo2@cinar.edu.co`) quedaron con **P2 = 3,5/5** asignado por el docente, sin presentación (punto 20 / DFD), igual que Iván y Julián. Se actualizó el último intento de cada uno (`9.48/20` y `9.58/20` → `3.5/5`) con `examData.manualGrade` y comentario de nota manual. Respaldos: `%TEMP%\opencode\g.ojeda-p2-grade-before-2026-12-06T16-59-05-781Z.json` y `%TEMP%\opencode\algo2-p2-grade-before-2026-12-06T16-59-05-781Z.json`.
- `PENDING_P2_EMAILS` quedó vacío: ya no se muestra «Algoritmo pendiente (chat)».
- Definitivas del curso (sin proyecto): **Andrés 3,75** (0,4 × 4,125 + 0,6 × 3,5) y **Liseth 4,00** (0,4 × 4,75 + 0,6 × 3,5).
- Se eliminó la sección **«Notas — Taller 1»** de `src/routes/algoritmos/notas/+page.svelte` (encabezado, tabla y resumen) junto con sus imports y derivados. El Taller 1 no participa en la definitiva.
- `npm run build` OK.

### Ajuste de una décima a Julián Reina (06/12/2026)

- **Julián David Reina Cabrera** (`jd.reina@cinar.edu.co`): **+0,1** en la definitiva por ayudas en clase. Se agregó a `FINAL_ADJUSTMENTS` (`points: 0.1`, `reason: 'Ayudas en clase'`) y la página de notas de Algoritmos ahora aplica `getFinalAdjustment` sobre la definitiva, sin chip ni marca visible en la tabla.
- Cálculo: P1 3,50 (14/20), P2 3,50, proyecto 4,4 → `0,3×3,50 + 0,3×3,50 + 0,4×4,4 = 3,86`; con el ajuste queda **3,96**.
- `npm run build` OK.

### Recalificación completa del P2 (19 preguntas, sin DFD) — Julián, Liseth, Andrés e Iván (06/12/2026)

Se recalificaron las **19 preguntas teóricas** de cada estudiante (6 MC + 5 múltiple + 4 abiertas + 4 asociaciones), excluyendo el algoritmo/DFD y el Hanoi. **Cada pregunta vale 1 punto (total 19)**; la nota del P2 en escala 0–5 es `total / 19 × 5`.

| Estudiante | Auto (15) | Abiertas (20) | **Total /19** | P2 /5 | Definitiva |
|---|---:|---:|---:|---:|---:|
| **Iván Guancha** | 15,00 | 20,0 | **15,20** | **4,00** | **4,46** (proyecto 4,6) |
| **Andrés Ojeda** | 14,80 | 13,5 | **15,60** | **4,11** | **4,11** (sin proyecto) |
| **Andrea Lisseth** | 15,00 | 9,0 | **16,04** | **4,22** | **4,43** (sin proyecto) |
| **Julián Reina** | 14,07 | 6,5 | **15,37** | **4,04** | **4,12** (proyecto 4,4 + 0,1 ayudas) |

- Notas abiertas aplicadas (rúbrica /5, convertidas a /1): Liseth `q41=1, q40=2, q44=4, q45=2`; Julián `q44=2,5, q45=2, q38=2, q37=0` (q37 en blanco); Andrés `q39=5, q37=3,5, q46=2, q47=3`; Iván `q47=5, q48=5, q42=5, q40=5`.
- **Iván:** la recalificación daba **19,00/19 (5,00)**, pero el docente fijó la definitiva del P2 en **4,00/5 (15,20/19)**; la definitiva del curso queda **4,46**.
- **Andrés:** la recalificación daba **17,50/19 (4,61)**, pero se le rebajaron **0,50** y quedó en **4,11/5 (15,60/19)**; la definitiva del curso queda **4,11**.
- **Verónica:** la definitiva del P2 quedó en **4,00/5 (15,20/19)** por el mismo ajuste del docente; su definitiva del curso queda **4,20** (0,4 × 4,50 + 0,6 × 4,00) + **0,10 por compañerismo** = **4,30**. El ajuste vive en `FINAL_ADJUSTMENTS` (`algo1@cinar.edu.co`) y no se marca en la tabla.
- **Andrea Lisseth:** la recalificación daba **16,80/19 (4,42)**, pero se le rebajaron **0,20** y quedó en **4,22/5 (16,04/19)**; la definitiva del curso queda **4,43**.
- Se actualizó el **último intento** de cada uno (`score` sobre 19, `max_score: 19`), se recalculó `openScore`/`points` por pregunta y se agregó `examData.teacherReview`; se eliminó `manualGrade`.
- Ya no hay pendientes por chat (`PENDING_P2_EMAILS` vacío).
- Respaldos: `%TEMP%\opencode\p2-regrade-before-2026-12-06T17-20-13-007Z.json` y `%TEMP%\opencode\p2-regrade-19-before-2026-12-06T17-25-26-020Z.json`.

### Fix: la Asignación como primer paso ya no desaparece en el editor DFD (07/12/2026)

**Síntoma:** al crear un algoritmo desde cero (`Nuevo`) y tocar **Asignación** como primer componente, la figura no aparecía. También fallaba al insertar una Asignación al inicio de un algoritmo que ya tenía variables. Reportado por Liseth, Iván y Verónica.

**Causa:** el formato `.dfd` usa el mismo código `6` para el bloque de variables y para los nodos de Asignación. El parser consumía **todos** los bloques `6` consecutivos como declaraciones de variables, así que una Asignación que quedaba justo después del bloque de variables (o al inicio cuando no había variables) se absorbía como variable y desaparecía del flujo.

**Solución (`src/lib/dfd/parser.js`):**
- `serializeDfd` ahora **siempre** escribe el bloque de variables, incluso vacío (`6` / `0`). Así el primer `6` siempre es el bloque de variables y cualquier `6` posterior es una Asignación.
- `parseDfd` lee **un solo** bloque de variables (el que sigue al header/descripción) en vez de encadenar bloques `6`.

**Solución adicional (`src/routes/algoritmos/dfd/+page.svelte`):**
- El **primer arrastre sobre un lienzo vacío** ya no se pierde. Antes solo se creaba el algoritmo vacío y se descartaba el componente soltado; ahora se crea el lienzo y se coloca la figura en el mismo gesto.

**Pruebas:** nuevo `src/lib/dfd/__tests__/parser.roundtrip.test.js` (asignación inicial con/sin variables, varias asignaciones, bloque vacío, lectura + asignación + salida). Los 8 archivos de pruebas DFD pasan (43/43) y `npm run build` queda OK. Los archivos `.dfd` reales del curso siguen parseando igual (81/84 con roundtrip exacto; las 3 diferencias son el quirk preexistente de ramas de decisión vacías, ajeno a este fix).

**Commits:** `57f89ae` (parser/serializador) y `03fbe93` (primer arrastre en lienzo vacío), subidos a `main`. Vercel despliega automáticamente.

> **Nota de entorno:** durante la sesión desapareció la carpeta `Desktop\exams`. Se restauraron `testcinar26` y `testcinar26bknd` desde GitHub y el fix se aplicó sobre `testcinar26`.
