/**
 * Banco Parcial 2 — Desarrollo Web 2.
 * Evaluación unificada y expandida:
 * - Teoría de la sección Actividad de la semana (Clases 6-10, Svelte):
 *     Clase 6: Persistencia de datos (localStorage, borradores, Sync Queue, JSON)
 *     Clase 7: Interactividad avanzada (Inputs personalizados, bind:value, $bindable, validaciones)
 *     Clase 8: Comunicación entre componentes (createEventDispatcher, eventos personalizados, Callbacks)
 *     Clase 9: Reutilización avanzada (Slots tradicionales, named slots, Snippets y {@render children()})
 *     Clase 10: Optimización de la aplicación (Ciclo de vida, onMount, $effect con cleanup, memory leaks, SSR)
 * - Arquitectura avanzada y Fase 2 del Proyecto Colaborativo TrueX Trade:
 *     Requerimientos funcionales y no funcionales (RF-18, RF-19, RF-20, RF-30, RNF-11, RNF-12, RNF-16, RNF-21)
 *     Flujo de trueque, matching, transacciones, seguridad, roles, testing y despliegue.
 *
 * Clasificación del banco ampliado:
 * - MC:          25 (12 arq + 13 svelte)
 * - Open:        25 (13 arq + 12 svelte)
 * - Multiple:    20 (10 arq + 10 svelte)  → ids 51-70
 * - Association: 15 ( 7 arq +  8 svelte)  → ids 71-85
 * Total: 85 preguntas. El examen toma 30: 10 MC, 8 multiple, 6 open y 6 association.
 */

export const examConfig = {
  title: 'Parcial 2 - Desarrollo Web 2',
  dateLabel: 'Segundo Parcial · Desarrollo Web 2 (Evaluación Habilitada)',
  duration: 120 * 60,
  maxScore: 30,
  passingScore: 30,
  totalQuestions: 30,
  distribution: { mc: 10, multiple: 8, open: 6, association: 6 },
  buckets: [
    'arq-mc', 'svelte-mc',
    'arq-multiple', 'svelte-multiple',
    'arq-open', 'svelte-open',
    'arq-association', 'svelte-association'
  ]
};

export const questionBank = [
  // ============ ARQUITECTURA TrueX Trade (Fase 2) · MC (12) ============
  {
    id: 1, tema: 'Arquitectura', area: 'arq', type: 'mc',
    question: 'En TrueX Trade, ¿cuál es la secuencia correcta del ciclo de vida de un intercambio (RF-19)?',
    options: [
      'Aceptado → Pendiente → Borrador → Archivado',
      'Pendiente → Aceptado o Rechazado o Cancelado → Completado (con fechas de confirmación)',
      'Directamente Completado sin validación previa del propietario',
      'Borrador → En revisión de administrador → Publicado → Vendido'
    ],
    answer: 1,
    explanation: 'RF-19 establece que una propuesta inicia en estado pendiente, pasa a aceptado, rechazado o cancelado, y finalmente a completado cuando ambas partes confirman la entrega.'
  },
  {
    id: 2, tema: 'Arquitectura', area: 'arq', type: 'mc',
    question: 'Respecto a las validaciones de trueque (RF-18), ¿qué regla de negocio debe asegurar el backend?',
    options: [
      'Permitir que un producto reciba infinitas ofertas iguales del mismo usuario',
      'Verificar la disponibilidad previa del producto e impedir propuestas duplicadas en estado pendiente',
      'Exigir que todo trueque incluya dinero en efectivo obligatorio',
      'Rechazar automáticamente cualquier propuesta enviada después de las 6:00 p.m.'
    ],
    answer: 1,
    explanation: 'RF-18 exige verificar disponibilidad e impedir ofertas duplicadas en pendiente sobre el mismo producto.'
  },
  {
    id: 3, tema: 'Arquitectura', area: 'arq', type: 'mc',
    question: 'El sistema de coincidencias y alertas automáticas (RNF-16) de TrueX Trade funciona cruzando:',
    options: [
      'Solo el número de documento de identidad de los usuarios',
      'La oferta publicada con las listas de deseos (Wishlist), categorías, ubicación y características deseadas',
      'Los precios en dólares fijados por una API de cotizaciones',
      'Las publicaciones con las calificaciones escolares de los alumnos'
    ],
    answer: 1,
    explanation: 'RNF-16 cruza categorías, ubicación y wishlists (RNF-15) para disparar notificaciones de matching relevante.'
  },
  {
    id: 4, tema: 'Arquitectura', area: 'arq', type: 'mc',
    question: 'En el sistema de calificaciones y reputación (RNF-21), ¿cuándo se habilita la evaluación entre usuarios?',
    options: [
      'En cualquier momento, incluso sin haber realizado ningún intercambio',
      'Únicamente tras completar exitosamente un intercambio confirmado por ambas partes',
      'Solo cuando el administrador aprueba una solicitud por correo',
      'Al momento de registrarse por primera vez en la plataforma'
    ],
    answer: 1,
    explanation: 'Las reseñas y puntuaciones (1 a 5 estrellas) se habilitan solo tras el cierre formal de un trueque completado (RNF-21).'
  },
  {
    id: 5, tema: 'Arquitectura', area: 'arq', type: 'mc',
    question: 'Para evitar vulnerabilidades de tipo IDOR (Insecure Direct Object Reference) en la eliminación de publicaciones (RF-8), el backend debe:',
    options: [
      'Confiar ciegamente en el ID de usuario que envía el cliente en el cuerpo de la petición',
      'Verificar que el ID de usuario autenticado en el token JWT coincida con el propietario del producto en MongoDB',
      'Permitir que cualquier usuario registrado borre cualquier producto para agilizar la moderación',
      'Eliminar las comprobaciones de autorización para mejorar el tiempo de respuesta'
    ],
    answer: 1,
    explanation: 'La autorización estricta en servidor verifica que el usuario autenticado (extraído del JWT validado) sea el dueño del recurso.'
  },
  {
    id: 6, tema: 'Arquitectura', area: 'arq', type: 'mc',
    question: 'En la gestión de imágenes de productos (RF-27), ¿cuál es la mejor práctica de arquitectura para la plataforma?',
    options: [
      'Almacenar fotos pesadas en resolución 4K directamente en Base64 dentro del documento de MongoDB',
      'Subir las imágenes a almacenamiento optimizado en la nube (ej. Cloudinary/S3) y guardar solo la URL pública en MongoDB',
      'Obligar al usuario a enviar las fotos por correo electrónico al docente',
      'No admitir imágenes en las publicaciones para ahorrar espacio'
    ],
    answer: 1,
    explanation: 'Guardar binarios pesados en MongoDB satura la RAM del cluster Atlas; se deben almacenar URLs hacia servicios de almacenamiento optimizados.'
  },
  {
    id: 7, tema: 'Arquitectura', area: 'arq', type: 'mc',
    question: 'Al implementar la paginación y ordenamiento del catálogo (RNF-12) en la API REST de Express con MongoDB:',
    options: [
      'Se traen todos los 100.000 productos a la memoria de React y se cortan con un slice() en el navegador',
      'Se usan los métodos .skip() y .limit() de Mongoose junto con índices para devolver únicamente la página solicitada',
      'Se reinicia la base de datos en cada cambio de página',
      'Se deshabilita la paginación porque las conexiones modernas son infinitas'
    ],
    answer: 1,
    explanation: 'La paginación server-side con skip() y limit() reduce drásticamente el consumo de red y memoria tanto en backend como en frontend.'
  },
  {
    id: 8, tema: 'Arquitectura', area: 'arq', type: 'mc',
    question: 'Sobre el despliegue a producción de TrueX Trade, ¿qué infraestructura aloja cada capa?',
    options: [
      'Frontend en Vercel, backend API en Render y base de datos en MongoDB Atlas (Cluster0)',
      'Todo alojado en un pendrive USB local compartido en el aula',
      'Base de datos en Render, backend en Vercel y frontend en un servidor FTP de 2005',
      'Frontend y base de datos en Vercel sin servidor backend'
    ],
    answer: 0,
    explanation: 'La arquitectura en la nube de TrueX Trade se despliega en Vercel (React), Render (Node/Express API) y Atlas (Cluster0 Mongo).'
  },
  {
    id: 9, tema: 'Arquitectura', area: 'arq', type: 'mc',
    question: 'En el flujo de trabajo de Git del equipo de TrueX Trade, ¿cuál es el protocolo obligatorio acordado?',
    options: [
      'Todos los estudiantes hacen push forzado (git push -f) directamente a la rama main cada hora',
      'Trabajo en ramas por módulo (feature/módulo), Pull Request revisado e integración semanal obligatoria los viernes',
      'Enviar los archivos comprimidos en un archivo .zip por WhatsApp',
      'No utilizar control de versiones hasta el último día del semestre'
    ],
    answer: 1,
    explanation: 'El equipo acordó ramas por módulo con integración obligatoria cada viernes para evitar desajustes catastróficos de código.'
  },
  {
    id: 10, tema: 'Arquitectura', area: 'arq', type: 'mc',
    question: 'En la división de responsabilidades del equipo TrueX Trade, ¿qué rol lideran Diego Azain y Harold Quiroz?',
    options: [
      'Diseño exclusivo del logotipo en Illustrator',
      'QA / DevOps testing: pruebas de endpoints, datos de prueba (seed), estabilización y verificación de despliegues',
      'Dirección general de finanzas y ventas',
      'Redacción del manual de usuario en papel'
    ],
    answer: 1,
    explanation: 'Diego y Harold tienen a su cargo QA/DevOps, asegurando que los endpoints y despliegues no fallen antes de la demo.'
  },
  {
    id: 11, tema: 'Arquitectura', area: 'arq', type: 'mc',
    question: 'Si antes de la entrega final el equipo detecta que el tiempo no alcanza, ¿cuál fue la directriz de contingencia?',
    options: [
      'Eliminar por completo el inicio de sesión y la base de datos',
      'Recortar funcionalidades secundarias (como chat en vivo reemplazado por notas en la propuesta) y priorizar el flujo central del trueque',
      'Suspender el proyecto y presentar diapositivas vacías',
      'Hacer que un solo estudiante programe todo el fin de semana sin dormir'
    ],
    answer: 1,
    explanation: 'El acuerdo de contingencia establece proteger el núcleo transaccional (trueque) y simplificar extras como el chat realtime a mensajes por propuesta.'
  },
  {
    id: 12, tema: 'Arquitectura', area: 'arq', type: 'mc',
    question: 'En la fase de cierre y demo (Semanas 5 y 6), ¿cuál es el rol principal de Danilo López (Mercadeo)?',
    options: [
      'Programar los controladores de Mongoose en Node.js',
      'Diseñar piezas de difusión, video pitch, presentación de lanzamiento y consolidar las métricas de impacto de la demo',
      'Administrar las contraseñas de los servidores de producción',
      'Calificar los exámenes de sus compañeros de grupo'
    ],
    answer: 1,
    explanation: 'Danilo lidera mercadeo y lanzamiento: presentación, pitch, piezas de comunicación y métricas de validación con usuarios.'
  },

  // ============ ARQUITECTURA TrueX Trade (Fase 2) · ABIERTAS (13) ============
  {
    id: 13, tema: 'Arquitectura', area: 'arq', type: 'open',
    question: 'Describe el flujo de estados completo de una propuesta de trueque (RF-19) y qué validación debe ejecutarse cuando se marca como "completada".',
    rubric: 'Menciona estados: pendiente, aceptada/rechazada/cancelada, completada. Al completar: ambos productos pasan a no disponibles y se habilitan calificaciones. 5 pts.'
  },
  {
    id: 14, tema: 'Arquitectura', area: 'arq', type: 'open',
    question: 'Explica cómo implementarías el control anti-duplicados de ofertas de trueque (RF-18) en la base de datos o controlador de Express.',
    rubric: 'Verificar existencia de propuesta previa en estado "pendiente" entre los mismos productos antes de insertar; rechazar con código HTTP 400/409. 5 pts.'
  },
  {
    id: 15, tema: 'Arquitectura', area: 'arq', type: 'open',
    question: 'Diseña la lógica del algoritmo de matching (RNF-16): ¿qué campos de la publicación del usuario A se comparan con la Wishlist del usuario B?',
    rubric: 'Compara categoría, palabras clave, ubicación y características deseadas; genera notificación al existir coincidencia alta. 5 pts.'
  },
  {
    id: 16, tema: 'Arquitectura', area: 'arq', type: 'open',
    question: 'Explica el mecanismo de seguridad (RF-30) necesario para proteger los endpoints privados de la API frente a usuarios no autenticados o con rol no autorizado.',
    rubric: 'Middleware auth (verificación de token JWT en header o cookie httpOnly) + validación de rol (admin vs standard) + bloqueo 401/403. 5 pts.'
  },
  {
    id: 17, tema: 'Arquitectura', area: 'arq', type: 'open',
    question: '¿Por qué no es recomendable cargar todos los registros en el frontend y cómo se implementa paginación eficiente en MongoDB con skip y limit (RNF-12)?',
    rubric: 'Explica consumo de ancho de banda y memoria; detalla cálculo de skip = (page - 1) * limit y limit en consulta Mongoose. 5 pts.'
  },
  {
    id: 18, tema: 'Arquitectura', area: 'arq', type: 'open',
    question: 'Compara almacenar imágenes en Base64 dentro de MongoDB frente a un almacenamiento externo (Cloudinary/S3). ¿Qué impacto tiene en la base de datos Atlas?',
    rubric: 'Base64 incrementa tamaño x1.33, satura límite de 16MB por documento y satura RAM en Atlas; servicio externo guarda solo URL liviana. 5 pts.'
  },
  {
    id: 19, tema: 'Arquitectura', area: 'arq', type: 'open',
    question: 'Explica cómo el sistema de calificaciones y reputación (RNF-21) previene fraudes en una plataforma de intercambio colaborativo peer-to-peer.',
    rubric: 'Puntuación histórica visible, comentarios reales tras intercambio confirmado, desincentiva usuarios malintencionados o productos defectuosos. 5 pts.'
  },
  {
    id: 20, tema: 'Arquitectura', area: 'arq', type: 'open',
    question: 'Si a 5 días del lanzamiento el backend falla en el chat en tiempo real con WebSockets, ¿qué solución de contingencia acordó el equipo y por qué?',
    rubric: 'Sustituir chat en vivo por mensajes o notas asociadas a la propuesta de trueque; protege la entrega de la funcionalidad crítica. 5 pts.'
  },
  {
    id: 21, tema: 'Arquitectura', area: 'arq', type: 'open',
    question: '¿Cuál es la función del archivo seed.js en el backend y por qué es indispensable para el trabajo coordinado de QA y Frontend?',
    rubric: 'Poblar la base de datos con usuarios y publicaciones iniciales consistentes; permite a frontend y QA probar flujos sin crear datos manuales. 5 pts.'
  },
  {
    id: 22, tema: 'Arquitectura', area: 'arq', type: 'open',
    question: 'Explica las ventajas de la política de integración semanal de los viernes y ramas por módulo frente a integrar todo el código la noche anterior a la entrega.',
    rubric: 'Detecta conflictos tempranos, mantiene la rama main estable y desplegable en Vercel/Render, y reduce estrés de integración final. 5 pts.'
  },
  {
    id: 23, tema: 'Arquitectura', area: 'arq', type: 'open',
    question: 'Diseña la estructura de una consulta con filtros combinados (RNF-11) en MongoDB para buscar productos por categoría, ciudad y texto libre.',
    rubric: 'Uso de operadores $and, $regex o texto para nombre, y coincidencias exactas para categoría y ciudad en filtro de find(). 5 pts.'
  },
  {
    id: 24, tema: 'Arquitectura', area: 'arq', type: 'open',
    question: 'Desde la perspectiva de Mercadeo y Lanzamiento (Danilo), ¿qué métricas de la demo permiten validar si TrueX Trade tiene tracción con usuarios reales?',
    rubric: 'Número de usuarios registrados, cantidad de publicaciones creadas, porcentaje de propuestas de trueque aceptadas y feedback cualitativo. 5 pts.'
  },
  {
    id: 25, tema: 'Arquitectura', area: 'arq', type: 'open',
    question: 'Explica qué significa "contrato API primero" en la integración entre el backend de Node y el frontend de React en TrueX Trade.',
    rubric: 'Acordar rutas, verbos HTTP, parámetros y esquemas JSON antes de codificar; permite desarrollo en paralelo sin bloqueo entre áreas. 5 pts.'
  },

  // ============ SVELTE Clases 6-10 · MC (13) ============
  {
    id: 26, tema: 'Svelte', area: 'svelte', clase: 6, type: 'mc',
    question: 'En Svelte, ¿cuál es la característica principal de localStorage para la persistencia de datos (Clase 6)?',
    options: [
      'Los datos se eliminan automáticamente cuando el usuario cambia de componente',
      'Los datos permanecen almacenados en el navegador incluso si se cierra la pestaña o se apaga el equipo',
      'Solo puede almacenar archivos de video de más de 100 MB',
      'Se sincroniza instantáneamente con todas las computadoras del mundo sin internet'
    ],
    answer: 1,
    explanation: 'localStorage ofrece persistencia síncrona en el cliente que sobrevive al cierre del navegador (Clase 6).'
  },
  {
    id: 27, tema: 'Svelte', area: 'svelte', clase: 6, type: 'mc',
    question: 'Dado que localStorage solo almacena cadenas de texto (strings), ¿qué métodos son indispensables para guardar y recuperar objetos o arrays?',
    options: [
      'JSON.toText() y JSON.fromText()',
      'JSON.stringify() para guardar y JSON.parse() para recuperar',
      'toString() y toArray() nativos de HTML',
      'encodeURIComponent() únicamente'
    ],
    answer: 1,
    explanation: 'JSON.stringify convierte el objeto/array a string y JSON.parse reconstruye la estructura original en JavaScript (Clase 6).'
  },
  {
    id: 28, tema: 'Svelte', area: 'svelte', clase: 6, type: 'mc',
    question: 'En los parciales de esta plataforma, ¿cuál es el objetivo de la cola de sincronización (Sync Queue)?',
    options: [
      'Impedir que el estudiante termine el examen antes de tiempo',
      'Guardar localmente las respuestas si falla la conexión y sincronizarlas automáticamente cuando el servidor vuelve a responder',
      'Aumentar el consumo de batería del portátil',
      'Descargar copias piratas de los exámenes'
    ],
    answer: 1,
    explanation: 'La cola de sincronización offline (Sync Queue) retiene las notas/respuestas ante caídas de red y las envía al reconectar (Clase 6).'
  },
  {
    id: 29, tema: 'Svelte', area: 'svelte', clase: 7, type: 'mc',
    question: 'En Svelte, ¿qué beneficio proporciona la vinculación bidireccional mediante la directiva `bind:value` (Clase 7)?',
    options: [
      'Obliga a escribir manejadores de eventos manuales oninput para cada tecla',
      'Mantiene sincronizado automáticamente el estado de la variable de JavaScript con el valor visible en el input del DOM en ambas direcciones',
      'Solo funciona para inputs de solo lectura',
      'Convierte el texto en mayúsculas automáticamente'
    ],
    answer: 1,
    explanation: 'bind:value sincroniza automáticamente cambios del DOM a la variable y cambios de la variable al DOM (Clase 7).'
  },
  {
    id: 30, tema: 'Svelte', area: 'svelte', clase: 7, type: 'mc',
    question: 'En Svelte 5, si queremos que un componente hijo (`CustomInput.svelte`) exponga una prop que el padre pueda enlazar con `bind:value`, ¿qué runa debemos usar?',
    options: [
      'let { value = $state(\'\') } = $props()',
      'let { value = $bindable(\'\') } = $props()',
      'let { value = $derived(\'\') } = $props()',
      'export let value sin runas'
    ],
    answer: 1,
    explanation: '$bindable() en Svelte 5 declara explícitamente que una prop es enlazable bidireccionalmente por el componente padre (Clase 7).'
  },
  {
    id: 31, tema: 'Svelte', area: 'svelte', clase: 7, type: 'mc',
    question: 'Para validar un formulario de registro en tiempo real y habilitar el botón de envío solo cuando los campos cumplan las condiciones, la mejor práctica en Svelte 5 es:',
    options: [
      'Usar una función recursiva infinita con setTimeout',
      'Declarar una variable calculada reactiva con $derived(valido)',
      'Hacer una petición a la base de datos por cada letra presionada',
      'Recargar toda la página web con cada tecla'
    ],
    answer: 1,
    explanation: '$derived calcula automáticamente la validez booleana del formulario cada vez que sus inputs reactivos cambian (Clase 7).'
  },
  {
    id: 32, tema: 'Svelte', area: 'svelte', clase: 8, type: 'mc',
    question: 'En la comunicación hijo → padre, ¿cuál es el propósito de `createEventDispatcher` en Svelte (Clase 8)?',
    options: [
      'Conectarse directamente a una base de datos MySQL',
      'Permitir que un componente hijo despache eventos personalizados que el componente padre puede escuchar con la directiva on:[evento]',
      'Crear rutas automáticas en el sistema de archivos',
      'Eliminar estilos CSS de la página'
    ],
    answer: 1,
    explanation: 'createEventDispatcher emite eventos personalizados hacia arriba en el árbol de componentes (Clase 8).'
  },
  {
    id: 33, tema: 'Svelte', area: 'svelte', clase: 8, type: 'mc',
    question: 'Si un componente hijo ejecuta `dispatch(\'seleccionado\', { cursoId: 10 })`, ¿en qué propiedad del evento recibe el padre esos datos?',
    options: [
      'evento.target.value',
      'evento.detail.cursoId',
      'evento.data.payload',
      'evento.body.cursoId'
    ],
    answer: 1,
    explanation: 'Los eventos personalizados despachados en Svelte siguen el estándar CustomEvent del DOM y viajan en la propiedad detail (Clase 8).'
  },
  {
    id: 34, tema: 'Svelte', area: 'svelte', clase: 8, type: 'mc',
    question: 'En Svelte 5, ¿cuál es el estándar moderno recomendado para comunicar eventos de un hijo al padre de forma fuertemente tipada?',
    options: [
      'Callback Props: pasar funciones manejadoras como props (ej. onSelect, onAction) y ejecutarlas en el hijo',
      'Usar variables globales window para todo',
      'Copiar y pegar el código del padre en el hijo',
      'Usar únicamente alert() y prompt()'
    ],
    answer: 0,
    explanation: 'En Svelte 5, las callback props tipadas (ej. onSelect?: (id: number) => void) son el estándar más limpio y eficiente (Clase 8).'
  },
  {
    id: 35, tema: 'Svelte', area: 'svelte', clase: 9, type: 'mc',
    question: 'En Svelte 5, ¿cómo se proyecta el contenido por defecto del componente padre dentro del hijo (reemplazo moderno de `<slot />`)?',
    options: [
      'Recibiendo la prop children desde $props() y renderizándola con {@render children()}',
      'Escribiendo obligatoriamente <slot name="default" />',
      'Usando {@html children}',
      'Con una etiqueta <iframe>'
    ],
    answer: 0,
    explanation: 'En Svelte 5, los slots evolucionaron a Snippets: el contenido predeterminado se recibe como prop children y se renderiza con {@render children()} (Clase 9).'
  },
  {
    id: 36, tema: 'Svelte', area: 'svelte', clase: 9, type: 'mc',
    question: '¿Qué ventaja ofrecen los Named Slots o Snippets con nombre en un componente como un Modal o Tarjeta?',
    options: [
      'Hacen que el componente sea más pesado sin ningún beneficio',
      'Permiten definir múltiples zonas independientes de inyección (ej. cabecera, cuerpo y pie) manteniendo el diseño exterior consistente',
      'Impiden que el componente reciba estilos CSS',
      'Solo se pueden usar una vez en toda la aplicación'
    ],
    answer: 1,
    explanation: 'Los slots/snippets nombrados permiten inyectar contenido en diferentes zonas específicas del contenedor sin romper su estructura (Clase 9).'
  },
  {
    id: 37, tema: 'Svelte', area: 'svelte', clase: 10, type: 'mc',
    question: '¿Por qué la función de ciclo de vida `onMount` es crítica al interactuar con APIs del navegador como `localStorage` o `window` (Clase 10)?',
    options: [
      'Porque onMount corre únicamente en el servidor y oculta las credenciales',
      'Porque onMount se ejecuta exclusivamente en el navegador tras insertarse el DOM, protegiendo al Server-Side Rendering (SSR) de errores ReferenceError',
      'Porque borra el contenido de la página para que cargue más rápido',
      'Porque es obligatoria para poder usar variables numéricas'
    ],
    answer: 1,
    explanation: 'onMount solo corre en el cliente, evitando que el servidor falle al intentar acceder a objetos que no existen en Node.js (Clase 10).'
  },
  {
    id: 38, tema: 'Svelte', area: 'svelte', clase: 10, type: 'mc',
    question: 'Al programar un temporizador periódico (`setInterval`) en Svelte 5 dentro de un `$effect`, ¿cómo se evitan fugas de memoria (memory leaks)?',
    options: [
      'Svelte destruye los temporizadores automáticamente sin necesidad de código',
      'Retornando una función de limpieza desde dentro del $effect que ejecute clearInterval(id)',
      'Aumentando el tiempo del temporizador a 10 horas',
      'Declarando el intervalo dentro de una etiqueta <style>'
    ],
    answer: 1,
    explanation: 'La función retornada por $effect es la función de limpieza (cleanup) que Svelte ejecuta al desmontar el componente o antes de re-ejecutar el efecto (Clase 10).'
  },

  // ============ SVELTE Clases 6-10 · ABIERTAS (12) ============
  {
    id: 39, tema: 'Svelte', area: 'svelte', clase: 6, type: 'open',
    question: 'Explica cómo se implementó la persistencia de autenticación en src/lib/stores/auth.js mediante localStorage. ¿Cuándo se escribe y cuándo se limpia?',
    rubric: 'Menciona lectura inicial para restaurar sesión, escritura en login() (token y usuario), y limpieza con removeItem en logout(). 5 pts.'
  },
  {
    id: 40, tema: 'Svelte', area: 'svelte', clase: 6, type: 'open',
    question: '¿Por qué es indispensable usar JSON.stringify() y JSON.parse() al persistir borradores de examen o carritos de compra en localStorage? Ejemplifica.',
    rubric: 'Explica que localStorage solo soporta cadenas de texto; objetos o arrays directos se convierten a "[object Object]" inutilizable; parse los reconstruye. 5 pts.'
  },
  {
    id: 41, tema: 'Svelte', area: 'svelte', clase: 6, type: 'open',
    question: 'Diseña la estructura de una cola de sincronización offline (Sync Queue): ¿qué datos debe almacenar localmente y cuándo debe intentar procesarse?',
    rubric: 'Array de objetos con payload, fecha de intento y endpoint; procesa al cargar página, evento online o reconexión exitosa. 5 pts.'
  },
  {
    id: 42, tema: 'Svelte', area: 'svelte', clase: 7, type: 'open',
    question: 'Compara el flujo de datos de un input con enlace unidireccional (value={x}) frente a uno bidireccional (bind:value={x}). ¿Cuándo es necesario cada uno?',
    rubric: 'Unidireccional: solo lectura o requiere evento oninput explícito; bidireccional: formularios donde el usuario modifica el estado directamente. 5 pts.'
  },
  {
    id: 43, tema: 'Svelte', area: 'svelte', clase: 7, type: 'open',
    question: 'Explica cómo la runa $bindable() de Svelte 5 permite crear componentes de entrada modulares (ej. CustomInput.svelte) reutilizables en múltiples vistas.',
    rubric: 'Permite que el hijo reciba la prop y el padre use bind:value en la etiqueta del componente, propagando cambios en doble vía limpiamente. 5 pts.'
  },
  {
    id: 44, tema: 'Svelte', area: 'svelte', clase: 8, type: 'open',
    question: 'Describe el ciclo completo de comunicación usando createEventDispatcher: ¿qué hace el hijo al despachar y cómo responde el padre al capturar el evento?',
    rubric: 'Hijo importa y ejecuta dispatch("nombre", payload); padre usa directiva on:nombre={(e) => ...} y lee e.detail. 5 pts.'
  },
  {
    id: 45, tema: 'Svelte', area: 'svelte', clase: 8, type: 'open',
    question: 'Compara createEventDispatcher frente al paso de Callback Props (funciones por prop) en Svelte 5. ¿Por qué este último es el preferido en arquitecturas modernas?',
    rubric: 'Callback props son tipadas por TypeScript, siguen el flujo estándar de JavaScript, no dependen del sistema CustomEvent del DOM y son más legibles. 5 pts.'
  },
  {
    id: 46, tema: 'Svelte', area: 'svelte', clase: 9, type: 'open',
    question: 'Explica el principio de inversión de control de interfaz gráfica utilizando slots o snippets con el ejemplo del layout global (+layout.svelte).',
    rubric: 'Layout provee la estructura fija (Header, contenedor, Footer), pero delega el contenido variable a través de {@render children()}. 5 pts.'
  },
  {
    id: 47, tema: 'Svelte', area: 'svelte', clase: 9, type: 'open',
    question: '¿Cómo diseñarías un componente ModalCard modular con Snippets de Svelte 5 que permita inyectar cabecera personalizada, cuerpo y botones de acción?',
    rubric: 'Define props header, children y footer como Snippets opcionales/obligatorios; renderiza cada uno con {@render ...} en su sección visual. 5 pts.'
  },
  {
    id: 48, tema: 'Svelte', area: 'svelte', clase: 10, type: 'open',
    question: '¿Por qué ocurre un error 500 en servidores SSR (como Vercel o Node) si se llama a window o localStorage en el script principal y cómo lo previene onMount?',
    rubric: 'En el servidor no existe el objeto window ni el DOM; onMount garantiza ejecución diferida en el cliente una vez que el navegador está activo. 5 pts.'
  },
  {
    id: 49, tema: 'Svelte', area: 'svelte', clase: 10, type: 'open',
    question: 'Explica qué es una fuga de memoria (memory leak) provocada por un setInterval en una aplicación de una sola página y cómo se soluciona en Svelte.',
    rubric: 'El temporizador sigue ejecutándose en segundo plano aunque el usuario cambie de ruta, consumiendo CPU/RAM; se destruye con clearInterval en el retorno del $effect u onDestroy. 5 pts.'
  },
  {
    id: 50, tema: 'Svelte', area: 'svelte', clase: 10, type: 'open',
    question: 'Analiza la implementación del temporizador del Parcial 1/2 en esta plataforma: ¿cómo gestiona los estados de iniciado, decremento y auto-envío al llegar a 0?',
    rubric: 'Variable timeLeft reactiva, intervalo de 1s con decremento si started && !finished, auto-ejecución de handleSubmit al llegar a 0, y limpieza de intervalo. 5 pts.'
  },

  // ============ NUEVAS · MULTIPLE (20): Arquitectura (10) + Svelte (10) ============
  // Arquitectura TrueX Trade · multiple (10)
  {
    id: 51, tema: 'Arquitectura', area: 'arq', type: 'multiple',
    question: 'En TrueX Trade, ¿cuáles de estos son requerimientos FUNCIONALES (RF)?',
    options: [
      'RF-18: validar disponibilidad y bloquear ofertas duplicadas en pendiente',
      'RF-19: gestionar los estados pendiente, aceptado, rechazado, cancelado y completado',
      'RNF-12: paginar y ordenar el catálogo en el servidor',
      'RF-30: autenticar y autorizar los endpoints privados con JWT y roles',
      'RNF-11: responder los filtros combinados en menos de 2 segundos'
    ],
    answer: [0, 1, 3],
    explanation: 'Los RF describen comportamientos concretos del negocio (validar, cambiar estados, autenticar); los tiempos de respuesta, paginación y rendimiento son RNF.'
  },
  {
    id: 52, tema: 'Arquitectura', area: 'arq', type: 'multiple',
    question: '¿Cuáles de estas decisiones son requerimientos NO FUNCIONALES (RNF) de la plataforma?',
    options: [
      'Permitir el registro de nuevos usuarios con correo y contraseña',
      'Responder las consultas paginadas en menos de 2 segundos',
      'Indexar categoría y ciudad en MongoDB para acelerar los filtros',
      'Enviar una alerta automática cuando haya coincidencia con la wishlist',
      'Desplegar la API en Render y la base de datos en MongoDB Atlas'
    ],
    answer: [1, 2, 4],
    explanation: 'Rendimiento, índices e infraestructura son atributos de calidad (RNF); registrar usuarios y alertar matching son funcionalidades (RF/RNF-16 funcional).'
  },
  {
    id: 53, tema: 'Arquitectura', area: 'arq', type: 'multiple',
    question: 'Sobre el manejo del token JWT en TrueX Trade (RF-30), ¿qué afirmaciones son correctas?',
    options: [
      'Se envía en el header Authorization: Bearer <token> o en una cookie httpOnly',
      'El servidor debe fiarse del userId que el cliente envía en el body',
      'El backend valida firma y expiración antes de confiar en el payload',
      'El payload incluye el id y el rol para decidir la autorización',
      'Guardarlo en localStorage lo vuelve inmune a ataques XSS'
    ],
    answer: [0, 2, 3],
    explanation: 'El JWT se valida en cada petición y de él se obtiene la identidad/rol; nunca se confía en datos de identidad enviados por el cliente ni localStorage protege contra XSS.'
  },
  {
    id: 54, tema: 'Arquitectura', area: 'arq', type: 'multiple',
    question: '¿qué medidas evitan vulnerabilidades IDOR al eliminar una publicación (RF-8)?',
    options: [
      'Ocultar el botón Eliminar en el frontend: protección suficiente',
      'Comparar el userId del JWT con el ownerId del documento en MongoDB',
      'Aceptar el ownerId recibido en el body sin ninguna verificación',
      'Ejecutar la comprobación de propiedad en middleware/controlador del servidor',
      'Devolver 403 o 404 cuando el recurso no pertenece al usuario autenticado'
    ],
    answer: [1, 3, 4],
    explanation: 'La autorización debe hacerse en servidor comparando identidad del token con el dueño del recurso; ocultar controles en el UI no es seguridad.'
  },
  {
    id: 55, tema: 'Arquitectura', area: 'arq', type: 'multiple',
    question: '¿cuáles son buenas prácticas de diseño con MongoDB en el proyecto (RF-27, RNF-11, RNF-12)?',
    options: [
      'Guardar en MongoDB únicamente la URL pública de la imagen',
      'Crear índices compuestos por categoría y ciudad para los filtros frecuentes',
      'Incrustar fotos Base64 en 4K dentro del documento del producto',
      'Deshabilitar los índices para que las escrituras sean más rápidas',
      'Referenciar usuarios y productos mediante ObjectId de Mongoose'
    ],
    answer: [0, 1, 4],
    explanation: 'Los binarios pesados van a Cloudinary/S3 y solo se guarda su URL; los índices y ObjectId optimizan filtros y relaciones sin saturar Atlas.'
  },
  {
    id: 56, tema: 'Arquitectura', area: 'arq', type: 'multiple',
    question: 'Al implementar paginación server-side del catálogo (RNF-12), ¿qué es correcto?',
    options: [
      'El desplazamiento se calcula como skip = (page - 1) * limit',
      'Se traen todos los documentos y se cortan con slice() en el navegador',
      'limit define el máximo de documentos devueltos en cada respuesta',
      'Conviene devolver el total de documentos para calcular el número de páginas',
      'La paginación en servidor siempre consume más ancho de banda que traerlo todo'
    ],
    answer: [0, 2, 3],
    explanation: 'skip/limit se aplican en la consulta Mongoose y el total permite pintar los controles de paginación sin descargar toda la colección.'
  },
  {
    id: 57, tema: 'Arquitectura', area: 'arq', type: 'multiple',
    question: 'Respecto al ciclo de vida de una propuesta de trueque (RF-19), ¿qué transiciones son válidas?',
    options: [
      'Marcar completada automáticamente en el momento de crear la oferta',
      'La propuesta recién creada queda en estado pendiente',
      'El propietario puede aceptar, rechazar o cancelar la propuesta',
      'Una propuesta rechazada pasa directamente a completada',
      'Al completarse se registran las fechas de confirmación de ambas partes'
    ],
    answer: [1, 2, 4],
    explanation: 'RF-19 parte de pendiente, permite aceptar/rechazar/cancelar y solo completa tras confirmación de ambas partes, con sus fechas.'
  },
  {
    id: 58, tema: 'Arquitectura', area: 'arq', type: 'multiple',
    question: '¿qué elementos intervienen en el algoritmo de matching y alertas (RNF-16)?',
    options: [
      'Comparar categoría, palabras clave y ubicación de la oferta',
      'Exigir un pago previo para poder mostrar coincidencias',
      'Comparar únicamente los números de documento de los usuarios',
      'Cruzar la publicación con la wishlist de otros usuarios',
      'Disparar notificaciones automáticas ante coincidencias relevantes'
    ],
    answer: [0, 3, 4],
    explanation: 'El matching cruza atributos de la publicación con wishlists/categorías/ubicación y avisa al usuario; no depende de documentos de identidad ni de pagos.'
  },
  {
    id: 59, tema: 'Arquitectura', area: 'arq', type: 'multiple',
    question: 'Sobre la reputación y calificaciones (RNF-21), ¿qué afirmaciones son correctas?',
    options: [
      'Se permiten reseñas anónimas sin haber realizado ningún intercambio',
      'La calificación se habilita solo tras un trueque completado y confirmado',
      'Se usa una escala de 1 a 5 estrellas visible públicamente',
      'El historial de comentarios desincentiva fraudes y productos defectuosos',
      'El historial de reputación se borra en cada inicio de sesión'
    ],
    answer: [1, 2, 3],
    explanation: 'La reputación se construye con evaluaciones reales posteriores al cierre del intercambio y permanece visible para generar confianza.'
  },
  {
    id: 60, tema: 'Arquitectura', area: 'arq', type: 'multiple',
    question: '¿cuáles prácticas de Git, QA y despliegue acordó el equipo de TrueX Trade?',
    options: [
      'Trabajar en ramas feature/módulo con Pull Request revisado',
      'Hacer git push -f a main varias veces al día',
      'Integrar semanalmente los viernes para detectar conflictos a tiempo',
      'Enviar el código por WhatsApp comprimido en un archivo ZIP',
      'Usar seed.js para tener datos de prueba consistentes en QA y Frontend'
    ],
    answer: [0, 2, 4],
    explanation: 'Ramas por módulo, integración semanal y datos semilla sostienen el flujo de trabajo; los push forzados y el ZIP por WhatsApp están descartados.'
  },

  // Svelte 5 clases 6-10 · multiple (10)
  {
    id: 61, tema: 'Svelte', area: 'svelte', clase: 6, type: 'multiple',
    question: 'Sobre la persistencia con localStorage y JSON (Clase 6), ¿qué afirmaciones son correctas?',
    options: [
      'localStorage serializa automáticamente los objetos que le pasas',
      'JSON.stringify() convierte el objeto en cadena antes de guardarlo',
      'JSON.parse() reconstruye la estructura original al leerlo',
      'Los datos se pierden siempre al recargar la página',
      'La persistencia sobrevive al cierre de la pestaña y del equipo'
    ],
    answer: [1, 2, 4],
    explanation: 'localStorage solo guarda strings: hay que stringify al escribir y parse al leer; su característica principal es sobrevivir al cierre del navegador.'
  },
  {
    id: 62, tema: 'Svelte', area: 'svelte', clase: 6, type: 'multiple',
    question: '¿qué características debe tener la cola de sincronización offline (Sync Queue)?',
    options: [
      'Retener localmente las respuestas cuando falla la conexión',
      'Procesar las operaciones pendientes al reconectar o al cargar la app',
      'Almacenar payload, fecha/intento y endpoint de destino por entrada',
      'Descartar definitivamente las respuestas si hay error de red',
      'Escribir cada respuesta directamente en MongoDB desde el navegador'
    ],
    answer: [0, 1, 2],
    explanation: 'La Sync Queue guarda cada operación con metadatos y la reenvía al recuperar conexión; el navegador nunca escribe en MongoDB directamente.'
  },
  {
    id: 63, tema: 'Svelte', area: 'svelte', clase: 7, type: 'multiple',
    question: '¿qué es cierto sobre la directiva bind:value de Svelte (Clase 7)?',
    options: [
      'Sincroniza el valor del input y la variable en ambas direcciones',
      'Obliga a escribir manualmente un manejador oninput por cada tecla',
      'Funciona con inputs, textarea y select',
      'Solo puede usarse cuando el SSR está desactivado',
      'También permite enlazar props de componentes hijos'
    ],
    answer: [0, 2, 4],
    explanation: 'bind:value crea enlace bidireccional con elementos de formulario y con props enlazables de componentes, sin manejadores manuales.'
  },
  {
    id: 64, tema: 'Svelte', area: 'svelte', clase: 7, type: 'multiple',
    question: 'En un componente CustomInput.svelte de Svelte 5, ¿qué runas/conceptos intervienen (Clase 7)?',
    options: [
      '$bindable("") declara una prop que el padre puede enlazar con bind:value',
      '$derived calcula valores reactivos automáticamente',
      '$state es la runa correcta para declarar props enlazables',
      'El hijo expone value con $bindable() para reutilizarlo en varias vistas',
      '$props() solo existe en Svelte 4 y fue eliminado'
    ],
    answer: [0, 1, 3],
    explanation: '$props() recibe las props, $bindable() marca value como enlazable y $derived calcula estados derivados; $state declara estado local, no props.'
  },
  {
    id: 65, tema: 'Svelte', area: 'svelte', clase: 8, type: 'multiple',
    question: 'Sobre createEventDispatcher en la comunicación hijo → padre (Clase 8), ¿qué es correcto?',
    options: [
      'createEventDispatcher() devuelve una función dispatch',
      'Los datos enviados se leen en event.detail',
      'El padre escucha con la directiva on:evento={handler}',
      'El evento viaja automáticamente del padre hacia el hijo',
      'dispatch solo admite el nombre de evento "click"'
    ],
    answer: [0, 1, 2],
    explanation: 'El hijo despacha dispatch("nombre", payload), el padre escucha on:nombre y recoge el payload en e.detail.'
  },
  {
    id: 66, tema: 'Svelte', area: 'svelte', clase: 8, type: 'multiple',
    question: '¿qué caracteriza a las Callback Props como estándar de Svelte 5 (Clase 8)?',
    options: [
      'Es obligatorio usar createEventDispatcher para comunicar hijo → padre',
      'Consiste en pasar funciones manejadoras como props (onSelect, onSubmit)',
      'Es el patrón preferido por ser tipable y reducir dependencias del DOM',
      'Solo funciona si padre e hijo viven en el mismo archivo',
      'El hijo ejecuta la función recibida con el payload correspondiente'
    ],
    answer: [1, 2, 4],
    explanation: 'Las callback props se declaran en $props(), se pueden tipar (id: number) => void y se invocan directamente en el hijo.'
  },
  {
    id: 67, tema: 'Svelte', area: 'svelte', clase: 9, type: 'multiple',
    question: '¿qué afirmaciones sobre Snippets y contenido delegado son correctas en Svelte 5 (Clase 9)?',
    options: [
      'children se recibe desde $props() y se renderiza con {@render children()}',
      'Los snippets permiten zonas nombradas como header, children y footer',
      'Un componente puede recibir varios snippets y renderizarlos por separado',
      'En Svelte 5 es obligatorio usar <slot /> en lugar de snippets',
      'Los snippets solo pueden contener texto plano, nunca HTML'
    ],
    answer: [0, 1, 2],
    explanation: 'Los snippets sustituyen a los slots: children es el contenido por defecto y se pueden declarar zonas nombradas con {@render nombre()}.'
  },
  {
    id: 68, tema: 'Svelte', area: 'svelte', clase: 9, type: 'multiple',
    question: 'Al construir un ModalCard o un +layout.svelte reutilizable (Clase 9), ¿qué es cierto?',
    options: [
      'Los snippets nombrados están prohibidos en Svelte 5',
      'Inyectan contenido en zonas específicas: cabecera, cuerpo y pie',
      'Solo se pueden usar dentro de un archivo +layout.svelte',
      'El layout mantiene la estructura fija y delega el contenido variable',
      'Se declaran como props Snippet y se renderizan con {@render nombre()}'
    ],
    answer: [1, 3, 4],
    explanation: 'La inversión de control permite al contenedor fijar la estructura y al padre inyectar cada región mediante snippets nombrados.'
  },
  {
    id: 69, tema: 'Svelte', area: 'svelte', clase: 10, type: 'multiple',
    question: '¿qué ventajas ofrece onMount al trabajar con APIs del navegador (Clase 10)?',
    options: [
      'Se ejecuta únicamente en el cliente, después del montaje del DOM',
      'Se ejecuta en el servidor antes de generar el HTML inicial',
      'Evita ReferenceError de window/localStorage durante el SSR',
      'Puede retornar una función de limpieza para remover listeners',
      'Sirve exclusivamente para cargar hojas de estilo CSS'
    ],
    answer: [0, 2, 3],
    explanation: 'onMount corre solo en el navegador tras insertar el DOM, por lo que protege al SSR y permite limpiar recursos al desmontar.'
  },
  {
    id: 70, tema: 'Svelte', area: 'svelte', clase: 10, type: 'multiple',
    question: 'En un $effect con setInterval (Clase 10), ¿qué previene las fugas de memoria?',
    options: [
      'No hace falta limpiar: los temporizadores mueren con el componente',
      'Retornar () => clearInterval(id) desde dentro del $effect',
      'La limpieza se ejecuta antes de cada re-ejecución del efecto',
      'El cleanup se ejecuta una única vez al cerrar el navegador',
      'La misma función de limpieza corre al desmontar el componente'
    ],
    answer: [1, 2, 4],
    explanation: 'La función retornada por $effect es el cleanup: Svelte la llama antes de re-ejecutar el efecto y al desmontar, cancelando el intervalo.'
  },

  // ============ NUEVAS · ASSOCIATION (15): Arquitectura (7) + Svelte (8) ============
  // Arquitectura TrueX Trade · association (7)
  {
    id: 71, tema: 'Arquitectura', area: 'arq', type: 'association',
    question: 'Relaciona cada concepto de la columna A con su descripción en la columna B',
    left: ['RF-18', 'RF-19', 'RF-30', 'RNF-12', 'RNF-16'],
    right: [
      'Alertas automáticas de coincidencia con wishlist, categoría y ubicación',
      'Validar disponibilidad y bloquear ofertas duplicadas en pendiente',
      'Paginación y ordenamiento server-side del catálogo',
      'Ciclo de estados pendiente → aceptado/rechazado/cancelado → completado',
      'Autenticación JWT y autorización por rol en endpoints privados'
    ],
    answer: [1, 3, 4, 2, 0]
  },
  {
    id: 72, tema: 'Arquitectura', area: 'arq', type: 'association',
    question: 'Relaciona cada concepto de la columna A con su descripción en la columna B',
    left: ['Frontend React', 'API Node/Express', 'MongoDB Atlas', 'Cloudinary/S3', 'Vercel'],
    right: [
      'Cluster0: documentos de usuarios, productos y propuestas',
      'Almacena imágenes y devuelve URLs públicas optimizadas',
      'Interfaz del catálogo y formularios de propuestas de trueque',
      'Plataforma de despliegue del frontend de la aplicación',
      'Controladores, middleware JWT y reglas de negocio'
    ],
    answer: [2, 4, 0, 1, 3]
  },
  {
    id: 73, tema: 'Arquitectura', area: 'arq', type: 'association',
    question: 'Relaciona cada concepto de la columna A con su descripción en la columna B',
    left: ['401 Unauthorized', '403 Forbidden', '404 Not Found', '200 OK', '409 Conflict'],
    right: [
      'Petición atendida correctamente',
      'Falta un token JWT válido',
      'Usuario autenticado sin permisos para la acción',
      'Ya existe una propuesta pendiente duplicada',
      'Se oculta la existencia de un recurso ajeno (defensa IDOR)'
    ],
    answer: [1, 2, 4, 0, 3]
  },
  {
    id: 74, tema: 'Arquitectura', area: 'arq', type: 'association',
    question: 'Relaciona cada concepto de la columna A con su descripción en la columna B',
    left: ['Pendiente', 'Aceptada', 'Rechazada', 'Cancelada', 'Completada'],
    right: [
      'El dueño decidió no aceptar la oferta recibida',
      'Ambas partes confirmaron y se registran las fechas',
      'Propuesta creada, espera la respuesta del propietario',
      'El solicitante retira la oferta antes de la respuesta',
      'El propietario da el visto bueno al trueque'
    ],
    answer: [2, 4, 0, 3, 1]
  },
  {
    id: 75, tema: 'Arquitectura', area: 'arq', type: 'association',
    question: 'Relaciona cada concepto de la columna A con su descripción en la columna B',
    left: ['find()', 'skip()', 'limit()', 'índice compuesto', 'ObjectId'],
    right: [
      'Salta (page - 1) * limit documentos en la consulta',
      'Identificador único de documento usado en referencias',
      'Restringe cuántos documentos devuelve la consulta',
      'Acelera filtros frecuentes por categoría y ciudad',
      'Ejecuta la búsqueda con el filtro de criterios'
    ],
    answer: [4, 0, 2, 3, 1]
  },
  {
    id: 76, tema: 'Arquitectura', area: 'arq', type: 'association',
    question: 'Relaciona cada concepto de la columna A con su descripción en la columna B',
    left: ['Wishlist', 'Matching', 'Notificación', 'Calificación 1-5', 'Historial de reseñas'],
    right: [
      'Puntuación otorgada tras un intercambio completado',
      'Lista de deseos que se cruza con las ofertas publicadas',
      'Señal de confianza pública que desincentiva fraudes',
      'Proceso de encontrar coincidencias relevantes',
      'Alerta automática enviada al usuario interesado'
    ],
    answer: [1, 3, 4, 0, 2]
  },
  {
    id: 77, tema: 'Arquitectura', area: 'arq', type: 'association',
    question: 'Relaciona cada concepto de la columna A con su descripción en la columna B',
    left: ['feature/módulo', 'Pull Request', 'Integración viernes', 'seed.js', 'QA/DevOps'],
    right: [
      'Datos de prueba consistentes para frontend y QA',
      'Rama de trabajo aislada por módulo',
      'Integración semanal obligatoria en main',
      'Pruebas de endpoints y verificación de despliegues',
      'Revisión de código antes de integrar cambios'
    ],
    answer: [1, 4, 2, 0, 3]
  },

  // Svelte 5 clases 6-10 · association (8)
  {
    id: 78, tema: 'Svelte', area: 'svelte', clase: 6, type: 'association',
    question: 'Relaciona cada concepto de la columna A con su descripción en la columna B',
    left: ['localStorage.setItem', 'localStorage.getItem', 'JSON.stringify', 'JSON.parse', 'removeItem'],
    right: [
      'Reconstruye un objeto/array a partir de texto',
      'Elimina la clave almacenada, por ejemplo al cerrar sesión',
      'Convierte un objeto en cadena antes de guardarlo',
      'Escribe una cadena bajo una clave determinada',
      'Recupera el valor guardado bajo una clave'
    ],
    answer: [3, 4, 2, 0, 1]
  },
  {
    id: 79, tema: 'Svelte', area: 'svelte', clase: 6, type: 'association',
    question: 'Relaciona cada concepto de la columna A con su descripción en la columna B',
    left: ['Offline', 'Sync Queue', 'payload', 'reconexión', 'getItem al arranque'],
    right: [
      'Datos guardados localmente y listos para enviar',
      'Momento en que se procesan las respuestas pendientes',
      'Estado sin conexión en el que se retienen respuestas',
      'Array local de operaciones pendientes de sincronizar',
      'Recuperar la cola persistida al cargar la aplicación'
    ],
    answer: [2, 3, 0, 1, 4]
  },
  {
    id: 80, tema: 'Svelte', area: 'svelte', clase: 7, type: 'association',
    question: 'Relaciona cada concepto de la columna A con su descripción en la columna B',
    left: ['bind:value', '$state', '$derived', '$bindable', '$props'],
    right: [
      'Runa que declara una prop enlazable por el componente padre',
      'Recibe las props declaradas por el componente',
      'Sincroniza un input y una variable en ambas direcciones',
      'Estado reactivo local del componente',
      'Valor calculado que se actualiza automáticamente'
    ],
    answer: [2, 3, 4, 0, 1]
  },
  {
    id: 81, tema: 'Svelte', area: 'svelte', clase: 7, type: 'association',
    question: 'Relaciona cada concepto de la columna A con su descripción en la columna B',
    left: ['campo requerido', 'formato email', '$derived(valid)', 'botón disabled', 'oninput'],
    right: [
      'Evita el envío mientras la validación no pase',
      'Detecta que el texto no contiene una @ válida',
      'Actualiza la variable de estado al escribir',
      'Calcula en tiempo real si el formulario es válido',
      'Impide enviar con el campo vacío'
    ],
    answer: [4, 1, 3, 0, 2]
  },
  {
    id: 82, tema: 'Svelte', area: 'svelte', clase: 8, type: 'association',
    question: 'Relaciona cada concepto de la columna A con su descripción en la columna B',
    left: ['createEventDispatcher', 'dispatch', 'event.detail', 'on:seleccionado', 'callback prop'],
    right: [
      'Payload enviado desde el componente hijo',
      'Función pasada como prop, preferida en Svelte 5',
      'Directiva del padre para escuchar el evento',
      'Fábrica que crea la función de despacho',
      'Emite el evento con su nombre y payload'
    ],
    answer: [3, 4, 0, 2, 1]
  },
  {
    id: 83, tema: 'Svelte', area: 'svelte', clase: 9, type: 'association',
    question: 'Relaciona cada concepto de la columna A con su descripción en la columna B',
    left: ['<slot />', 'named slot', 'children', '{@render children()}', 'Snippet con nombre'],
    right: [
      'Zona específica de inyección (por ejemplo, header o footer)',
      'Mecanismo clásico de contenido por defecto',
      'Prop que contiene el contenido del padre en Svelte 5',
      'Bloque reutilizable con parámetros propio de Svelte 5',
      'Inserta en el marcado el contenido de la prop children'
    ],
    answer: [1, 0, 2, 4, 3]
  },
  {
    id: 84, tema: 'Svelte', area: 'svelte', clase: 10, type: 'association',
    question: 'Relaciona cada concepto de la columna A con su descripción en la columna B',
    left: ['onMount', '$effect', 'cleanup', 'clearInterval', 'SSR'],
    right: [
      'Renderizado en servidor sin acceso a window',
      'Se ejecuta en el cliente tras montar el DOM',
      'Función retornada que libera recursos',
      'Detiene el temporizador para evitar fugas de memoria',
      'Se re-ejecuta cuando cambian sus dependencias reactivas'
    ],
    answer: [1, 4, 2, 3, 0]
  },
  {
    id: 85, tema: 'Svelte', area: 'svelte', clase: 10, type: 'association',
    question: 'Relaciona cada concepto de la columna A con su descripción en la columna B',
    left: ['setInterval', 'timeLeft', 'started', 'handleSubmit', 'return () => ...'],
    right: [
      'Decrementa el contador cada segundo',
      'Estado que guarda los segundos restantes',
      'Se llama automáticamente cuando el contador llega a 0',
      'Bandera que habilita el conteo del temporizador',
      'Función de limpieza del efecto al desmontar'
    ],
    answer: [0, 1, 3, 2, 4]
  }
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pick(pool, n) {
  return shuffle(pool).slice(0, n);
}

/**
 * Examen de 30 por defecto: 10 MC (5 arq + 5 svelte), 8 multiple (4 + 4),
 * 6 open (3 + 3) y 6 association (3 + 3). Orden de salida:
 * mc → multiple → open → association (la temática se mezcla dentro de cada tipo).
 * Para otros valores de count se escalan los buckets proporcionalmente (mínimo 1).
 */
export function selectRandomQuestions(count = 30) {
  const specs = [
    { key: 'arq-mc', area: 'arq', type: 'mc', base: 5 },
    { key: 'svelte-mc', area: 'svelte', type: 'mc', base: 5 },
    { key: 'arq-multiple', area: 'arq', type: 'multiple', base: 4 },
    { key: 'svelte-multiple', area: 'svelte', type: 'multiple', base: 4 },
    { key: 'arq-open', area: 'arq', type: 'open', base: 3 },
    { key: 'svelte-open', area: 'svelte', type: 'open', base: 3 },
    { key: 'arq-association', area: 'arq', type: 'association', base: 3 },
    { key: 'svelte-association', area: 'svelte', type: 'association', base: 3 }
  ];

  if (!Number.isInteger(count) || count < specs.length) {
    throw new Error(`Se requieren al menos ${specs.length} preguntas (una por bucket); se solicitaron ${count}`);
  }

  // Escalado proporcional con el método del mayor resto: la suma es exactamente count.
  const scaled = specs.map((spec) => {
    const exact = (spec.base * count) / 30;
    const whole = Math.floor(exact);
    return { ...spec, n: Math.max(1, whole), fraction: exact - whole };
  });
  let remaining = count - scaled.reduce((total, bucket) => total + bucket.n, 0);
  if (remaining > 0) {
    const byRemainder = [...scaled].sort((a, b) => b.fraction - a.fraction || b.base - a.base);
    for (let i = 0; i < remaining; i++) byRemainder[i % byRemainder.length].n++;
  }

  const usedIds = new Set();
  const byBucket = {};
  for (const bucket of scaled) {
    const pool = questionBank.filter(
      (q) => q.area === bucket.area && q.type === bucket.type && !usedIds.has(q.id)
    );
    if (pool.length < bucket.n) {
      throw new Error(`Banco insuficiente en ${bucket.key}: se requieren ${bucket.n} preguntas y hay ${pool.length}`);
    }
    const chosen = pick(pool, bucket.n);
    chosen.forEach((q) => usedIds.add(q.id));
    byBucket[bucket.key] = chosen;
  }

  return [
    ...shuffle([...byBucket['arq-mc'], ...byBucket['svelte-mc']]),
    ...shuffle([...byBucket['arq-multiple'], ...byBucket['svelte-multiple']]),
    ...shuffle([...byBucket['arq-open'], ...byBucket['svelte-open']]),
    ...shuffle([...byBucket['arq-association'], ...byBucket['svelte-association']])
  ];
}

export function getBucketCounts(questions) {
  const c = {
    'arq-mc': 0, 'svelte-mc': 0,
    'arq-multiple': 0, 'svelte-multiple': 0,
    'arq-open': 0, 'svelte-open': 0,
    'arq-association': 0, 'svelte-association': 0
  };
  for (const q of questions) {
    const key = `${q.area}-${q.type}`;
    if (c[key] !== undefined) c[key]++;
  }
  return c;
}
