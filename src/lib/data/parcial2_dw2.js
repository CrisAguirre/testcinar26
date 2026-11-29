/**
 * Banco del Parcial 2 — Desarrollo Web 2 (100 % Svelte).
 *
 * 80 preguntas teóricas, ids 1..80, todas con tema 'Svelte' y clase 1..10:
 *   - mc:          27 (ids 1..27)   → opción única, 4 opciones
 *   - multiple:    21 (ids 28..48)  → 2 o 3 respuestas correctas
 *   - open:        16 (ids 49..64)  → respuesta esperada + rúbrica
 *   - association: 16 (ids 65..80)  → answer es una permutación de 0..4
 *
 * Clases (Actividad de la semana, DW2):
 *   1  Introducción: rutas SvelteKit, +page.svelte, +layout.svelte, goto(), errores
 *   2  Componentes reutilizables, anatomía de SubjectCard.svelte, composición
 *   3  Props con $props(), paso padre→hijo, props tipadas en TS
 *   4  CSS puro y variables, encapsulamiento, :global, responsiveness
 *   5  Organización: alias $lib, separación datos/vistas, src/lib
 *   6  Persistencia: localStorage, JSON, autoguardado, cola de sincronización
 *   7  Interactividad: bind:value, $bindable(), inputs modulares, $derived
 *   8  Comunicación: createEventDispatcher, e.detail, on:evento, callback props
 *   9  Reutilización: slots, slots nombrados, {@snippet} y {@render children()}
 *   10 Optimización: onMount, $effect + cleanup, clearInterval, SSR/CSR, fugas
 *
 * El examen toma 30 preguntas: 10 mc + 8 multiple + 6 open + 6 association,
 * equilibrando las clases dentro de cada tipo.
 */

export const examConfig = {
  title: 'Parcial 2 - Desarrollo Web 2',
  duration: 90 * 60,
  maxScore: 30,
  passingScore: 18,
  totalQuestions: 30,
  bankSize: 80,
  distribution: { mc: 10, multiple: 8, open: 6, association: 6 }
};

export const questionBank = [
  // ==================== MC · Clase 1 (ids 1-3) ====================
  {
    id: 1, tema: 'Svelte', clase: 1, type: 'mc',
    question: 'En SvelteKit, ¿qué archivo define la interfaz visual de una ruta?',
    options: [
      'index.html en la raíz del proyecto',
      '+page.svelte dentro de src/routes',
      '+server.js dentro de src/routes',
      'App.svelte en la raíz de src'
    ],
    answer: 1,
    explanation: 'src/routes/<ruta>/+page.svelte es el componente que se renderiza para esa ruta; +layout.svelte envuelve la página y +server.js define endpoints HTTP.'
  },
  {
    id: 2, tema: 'Svelte', clase: 1, type: 'mc',
    question: '¿Cuál es la función principal de src/routes/+layout.svelte?',
    options: [
      'Definir exclusivamente el método GET de la ruta',
      'Ejecutarse solo en el navegador, nunca en el servidor',
      'Envolver la ruta y sus subrutas con una estructura común (por ejemplo, cabecera y pie)',
      'Reemplazar por completo a +page.svelte'
    ],
    answer: 2,
    explanation: 'El layout se anida jerárquicamente: aplica a su directorio y a todos los descendientes, y delega el contenido variable al layout/página hijo.'
  },
  {
    id: 3, tema: 'Svelte', clase: 1, type: 'mc',
    question: '¿Cómo se navega programáticamente a /clases/3 desde un componente SvelteKit?',
    options: [
      'window.location.assign("/clases/3")',
      'redirect("/clases/3") importado de $app/navigation',
      'navigateTo("/clases/3") importado de $app/stores',
      'goto("/clases/3") importado de $app/navigation'
    ],
    answer: 3,
    explanation: 'goto() de $app/navigation realiza navegación del lado del cliente sin recarga completa; redirect() se usa en load/actions del servidor.'
  },

  // ==================== MC · Clase 2 (ids 4-6) ====================
  {
    id: 4, tema: 'Svelte', clase: 2, type: 'mc',
    question: '¿Qué hace reutilizable un componente como SubjectCard.svelte?',
    options: [
      'Copiar y pegar el componente una vez por cada materia',
      'Recibir los datos por props y usar el mismo componente en distintas vistas',
      'Fijar el nombre de la materia directamente en el marcado',
      'Importar la base de datos dentro del bloque <style>'
    ],
    answer: 1,
    explanation: 'Un componente reutilizable no conoce el origen de sus datos: recibe lo que debe mostrar por props y puede instanciarse tantas veces como sea necesario.'
  },
  {
    id: 5, tema: 'Svelte', clase: 2, type: 'mc',
    question: '¿Cuál es la anatomía típica de un archivo SubjectCard.svelte?',
    options: [
      'Un bloque <script> con props, marcado HTML y un bloque <style> con estilos encapsulados',
      'Solo reglas CSS, sin marcado ni lógica',
      'Un archivo .ts obligatorio acompañando al componente',
      'Una etiqueta <template> similar a la de Vue'
    ],
    answer: 0,
    explanation: 'En Svelte, lógica, marcado y estilos conviven en un único archivo .svelte; el <style> se limita al componente.'
  },
  {
    id: 6, tema: 'Svelte', clase: 2, type: 'mc',
    question: '¿Qué significa composición de componentes en Svelte?',
    options: [
      'Heredar clases CSS de otro componente',
      'Duplicar el mismo código en cada pantalla',
      'Combinar componentes pequeños que se pasan datos por props para construir una vista mayor',
      'Anidar iframes dentro de la página'
    ],
    answer: 2,
    explanation: 'La composición construye interfaces a partir de piezas independientes (tarjetas, listas, botones) conectadas mediante props y contenido delegado.'
  },

  // ==================== MC · Clase 3 (ids 7-9) ====================
  {
    id: 7, tema: 'Svelte', clase: 3, type: 'mc',
    question: 'En Svelte 5, ¿cómo declara un componente las props que recibe?',
    options: [
      'export let titulo',
      'let { titulo } = $props()',
      'window.props.titulo',
      'let titulo = props()'
    ],
    answer: 1,
    explanation: 'La runa $props() devuelve el objeto de props entrantes; export let es la sintaxis de Svelte 4.'
  },
  {
    id: 8, tema: 'Svelte', clase: 3, type: 'mc',
    question: '¿Cómo se tipan las props de un componente Svelte 5 con TypeScript?',
    options: [
      'Creando un archivo types.js con export type Props',
      'Escribiendo las anotaciones dentro de un comentario <!-- types -->',
      'Usando <script lang="ts"> y let { titulo }: { titulo: string } = $props()',
      'Añadiendo un atributo types={...} al marcado del componente'
    ],
    answer: 2,
    explanation: 'Con <script lang="ts"> se puede anotar directamente la desestructuración de $props() con un tipo de TypeScript.'
  },
  {
    id: 9, tema: 'Svelte', clase: 3, type: 'mc',
    question: 'Si el padre cambia el valor de una prop, ¿qué ocurre en el componente hijo?',
    options: [
      'El hijo conserva el valor original para siempre',
      'Se recarga toda la página',
      'Se produce un error de compilación',
      'El hijo recibe el nuevo valor y su marcado se actualiza reactivamente'
    ],
    answer: 3,
    explanation: 'El flujo padre→hijo es reactivo: cuando cambia la prop, Svelte vuelve a renderizar las partes del hijo que dependen de ella.'
  },

  // ==================== MC · Clase 4 (ids 10-12) ====================
  {
    id: 10, tema: 'Svelte', clase: 4, type: 'mc',
    question: '¿Qué significa que los estilos de un componente Svelte estén encapsulados?',
    options: [
      'Svelte genera clases únicas y aplica las reglas solo a los elementos de ese componente',
      'Las reglas se aplican a todos los componentes de la aplicación',
      'Es obligatorio usar !important para que funcionen',
      'Se eliminan al compilar para producción'
    ],
    answer: 0,
    explanation: 'El compilador añade una clase con un hash a los selectores, de modo que el CSS no filtre hacia otros componentes.'
  },
  {
    id: 11, tema: 'Svelte', clase: 4, type: 'mc',
    question: '¿Cómo se declara una variable CSS global disponible en toda la aplicación?',
    options: [
      'const --color-primario = "#2563eb" en el bloque <script>',
      'Escribiendo var(--color-primario) sin declaración previa',
      '@global var --color-primario: #2563eb;',
      ':root { --color-primario: #2563eb; } en una hoja de estilos global'
    ],
    answer: 3,
    explanation: 'Las variables personalizadas declaradas en :root están disponibles en todo el documento y se consumen con var(--color-primario).'
  },
  {
    id: 12, tema: 'Svelte', clase: 4, type: 'mc',
    question: '¿Para qué se utiliza :global(...) en un componente Svelte?',
    options: [
      'Para ocultar un elemento del DOM',
      'Para volver privados los estilos del componente',
      'Para permitir que una regla afecte a elementos fuera del componente, por ejemplo nodos creados por una librería',
      'Para importar un archivo CSS desde JavaScript'
    ],
    answer: 2,
    explanation: ':global() desactiva el prefijo único de Svelte para ese selector, permitiendo estilizar contenido externo al componente.'
  },

  // ==================== MC · Clase 5 (ids 13-15) ====================
  {
    id: 13, tema: 'Svelte', clase: 5, type: 'mc',
    question: '¿Qué representa el alias $lib en un proyecto SvelteKit?',
    options: [
      'Una librería npm externa instalada en node_modules',
      'Una variable de entorno de configuración',
      'Un atajo para importar archivos desde src/lib sin rutas relativas largas',
      'Un directorio especial dentro de src/routes'
    ],
    answer: 2,
    explanation: '$lib resuelve a src/lib, por lo que se puede escribir import { dato } from "$lib/data/banco.js" desde cualquier ruta.'
  },
  {
    id: 14, tema: 'Svelte', clase: 5, type: 'mc',
    question: '¿Cuál es una buena práctica de organización en src/lib?',
    options: [
      'Poner toda la lógica dentro de +page.svelte',
      'Guardar credenciales de producción dentro de los componentes',
      'Duplicar los datos en cada ruta para mayor independencia',
      'Ubicar stores, utilidades, datos y componentes compartidos en subcarpetas'
    ],
    answer: 3,
    explanation: 'src/lib es el lugar para código compartido: data, components, stores y utils, separado de las rutas de la aplicación.'
  },
  {
    id: 15, tema: 'Svelte', clase: 5, type: 'mc',
    question: '¿Cuál es la principal ventaja de separar los datos de las vistas?',
    options: [
      'Svelte prohíbe escribir JavaScript dentro de los componentes',
      'Permite cambiar la fuente de datos sin rehacer la interfaz y facilita pruebas y reutilización',
      'Aumenta el acoplamiento entre la vista y la base de datos',
      'Hace que el CSS deje de funcionar si se mantienen juntos'
    ],
    answer: 1,
    explanation: 'Al separar origen de datos y presentación, cada capa evoluciona por separado: la vista consume una interfaz estable.'
  },

  // ==================== MC · Clase 6 (ids 16-18) ====================
  {
    id: 16, tema: 'Svelte', clase: 6, type: 'mc',
    question: '¿Cuál es la característica principal de localStorage para la persistencia?',
    options: [
      'Los datos se eliminan automáticamente al cambiar de componente',
      'Solo puede almacenar archivos de video de más de 100 MB',
      'Los datos permanecen en el navegador incluso al cerrar la pestaña o apagar el equipo',
      'Se sincroniza con otros equipos sin necesidad de internet'
    ],
    answer: 2,
    explanation: 'localStorage guarda pares clave-valor de texto en el cliente con persistencia que sobrevive al cierre del navegador.'
  },
  {
    id: 17, tema: 'Svelte', clase: 6, type: 'mc',
    question: 'Dado que localStorage solo guarda cadenas, ¿qué métodos permiten persistir objetos o arrays?',
    options: [
      'JSON.toText() y JSON.fromText()',
      'toString() y toArray() nativos de JavaScript',
      'encodeURIComponent() únicamente',
      'JSON.stringify() al guardar y JSON.parse() al recuperar'
    ],
    answer: 3,
    explanation: 'JSON.stringify convierte la estructura a texto y JSON.parse la reconstruye al leer; sin esto se almacena "[object Object]".'
  },
  {
    id: 18, tema: 'Svelte', clase: 6, type: 'mc',
    question: '¿Cuál es el propósito de una cola de sincronización offline (Sync Queue)?',
    options: [
      'Guardar localmente los cambios si falla la conexión y reenviarlos cuando el servidor responde',
      'Impedir que el estudiante finalice el examen antes de tiempo',
      'Aumentar el consumo de batería del dispositivo',
      'Descargar copias de los exámenes sin autorización'
    ],
    answer: 0,
    explanation: 'La cola retiene las operaciones pendientes con su payload y su endpoint, y las procesa al reconectar o al cargar la aplicación.'
  },

  // ==================== MC · Clase 7 (ids 19-21) ====================
  {
    id: 19, tema: 'Svelte', clase: 7, type: 'mc',
    question: '¿Qué beneficio aporta la directiva bind:value en Svelte?',
    options: [
      'Obliga a escribir un manejador oninput para cada tecla',
      'Mantiene sincronizados en ambas direcciones el valor del input y la variable de JavaScript',
      'Solo funciona con inputs de solo lectura',
      'Convierte automáticamente el texto a mayúsculas'
    ],
    answer: 1,
    explanation: 'bind:value crea un enlace bidireccional: el DOM actualiza la variable y la variable actualiza el DOM sin código adicional.'
  },
  {
    id: 20, tema: 'Svelte', clase: 7, type: 'mc',
    question: 'En Svelte 5, ¿qué runa permite que un hijo exponga una prop enlazable por el padre con bind:value?',
    options: [
      "let { value = $state('') } = $props()",
      "let { value = $derived('') } = $props()",
      "let { value = $bindable('') } = $props()",
      'export let value sin runas'
    ],
    answer: 2,
    explanation: '$bindable() declara explícitamente que la prop admite enlace bidireccional desde el componente padre.'
  },
  {
    id: 21, tema: 'Svelte', clase: 7, type: 'mc',
    question: 'Para habilitar el envío de un formulario solo cuando los campos sean válidos, la mejor práctica reactiva es:',
    options: [
      'Ejecutar una función recursiva con setTimeout',
      'Consultar la base de datos en cada letra presionada',
      'Recargar la página con cada tecla',
      'Calcular la validez con un valor $derived que se actualiza automáticamente'
    ],
    answer: 3,
    explanation: '$derived se recalcula cuando cambian sus dependencias reactivas, por lo que la validez del formulario se mantiene al día sin efectos manuales.'
  },

  // ==================== MC · Clase 8 (ids 22-23) ====================
  {
    id: 22, tema: 'Svelte', clase: 8, type: 'mc',
    question: '¿Cuál es el propósito de createEventDispatcher en la comunicación entre componentes?',
    options: [
      'Abrir una conexión directa con MySQL desde el navegador',
      'Permitir que un componente hijo despache eventos personalizados que el padre escucha con on:evento',
      'Generar automáticamente las rutas del proyecto',
      'Eliminar los estilos CSS de la página'
    ],
    answer: 1,
    explanation: 'createEventDispatcher devuelve una función dispatch que emite CustomEvents hacia el componente padre.'
  },
  {
    id: 23, tema: 'Svelte', clase: 8, type: 'mc',
    question: 'Si un hijo ejecuta dispatch("seleccionado", { cursoId: 10 }), ¿dónde lee el padre esos datos?',
    options: [
      'event.target.value',
      'event.data.payload',
      'event.detail',
      'event.body.cursoId'
    ],
    answer: 2,
    explanation: 'Los eventos personalizados de Svelte siguen el estándar CustomEvent del DOM: el payload viaja en la propiedad detail.'
  },

  // ==================== MC · Clase 9 (ids 24-25) ====================
  {
    id: 24, tema: 'Svelte', clase: 9, type: 'mc',
    question: 'En Svelte 5, ¿cómo se renderiza el contenido por defecto que el padre delega al hijo?',
    options: [
      'Escribiendo obligatoriamente <slot name="default" />',
      'Recibiendo children desde $props() y usando {@render children()}',
      'Empleando {@html children}',
      'Insertando una etiqueta <iframe>'
    ],
    answer: 1,
    explanation: 'En Svelte 5 los snippets sustituyen a los slots: children es la prop con el contenido del padre y {@render children()} lo inserta.'
  },
  {
    id: 25, tema: 'Svelte', clase: 9, type: 'mc',
    question: '¿Qué ventaja ofrecen los snippets o slots nombrados en un componente Modal?',
    options: [
      'Hacen el componente más pesado sin ningún beneficio',
      'Impiden que el componente reciba estilos CSS',
      'Solo pueden utilizarse una vez en toda la aplicación',
      'Permiten zonas independientes de inyección (cabecera, cuerpo y pie) manteniendo la estructura exterior'
    ],
    answer: 3,
    explanation: 'Las zonas nombradas permiten al padre personalizar cada región del contenedor sin modificar su diseño interno.'
  },

  // ==================== MC · Clase 10 (ids 26-27) ====================
  {
    id: 26, tema: 'Svelte', clase: 10, type: 'mc',
    question: '¿Por qué onMount es importante al usar APIs del navegador como window o localStorage?',
    options: [
      'Porque se ejecuta únicamente en el servidor y oculta credenciales',
      'Porque se ejecuta solo en el navegador, después de insertar el DOM, evitando errores durante el SSR',
      'Porque borra el contenido de la página para acelerar la carga',
      'Porque es obligatorio para declarar variables numéricas'
    ],
    answer: 1,
    explanation: 'Durante el SSR no existen window ni document; onMount difiere ese código al cliente, donde ya hay navegador.'
  },
  {
    id: 27, tema: 'Svelte', clase: 10, type: 'mc',
    question: 'En un $effect con setInterval, ¿cómo se evitan las fugas de memoria?',
    options: [
      'Svelte destruye los temporizadores automáticamente, sin código adicional',
      'Aumentando el periodo del temporizador a 10 horas',
      'Declarando el intervalo dentro de un bloque <style>',
      'Retornando una función de limpieza que ejecute clearInterval(id)'
    ],
    answer: 3,
    explanation: 'La función retornada por $effect es el cleanup: Svelte la ejecuta antes de re-ejecutar el efecto y al desmontar el componente.'
  },

  // ==================== MULTIPLE · Clase 1 (ids 28-30) ====================
  {
    id: 28, tema: 'Svelte', clase: 1, type: 'multiple',
    question: '¿Cuáles afirmaciones sobre el sistema de rutas de SvelteKit son correctas?',
    options: [
      'src/routes/acerca/+page.svelte responde a la ruta /acerca',
      '+layout.svelte envuelve a la ruta y a todas sus subrutas',
      '+server.js permite definir endpoints HTTP (GET, POST, etc.)',
      'SvelteKit exige un archivo index.html en la raíz del proyecto',
      '+page.svelte solo puede contener estilos, nunca lógica'
    ],
    answer: [0, 1, 2],
    explanation: 'El sistema de archivos dentro de src/routes define las rutas; +layout envuelve, +page renderiza y +server expone endpoints. No se requiere index.html.'
  },
  {
    id: 29, tema: 'Svelte', clase: 1, type: 'multiple',
    question: '¿Qué es cierto sobre goto() y la navegación en SvelteKit?',
    options: [
      'Se importa desde $app/navigation',
      'Permite navegación programática sin recargar toda la página',
      'goto("/ruta", { replaceState: true }) reemplaza la entrada actual del historial',
      'goto() solo puede invocarse dentro de onMount',
      'goto() está prohibido en aplicaciones con SSR'
    ],
    answer: [0, 1, 2],
    explanation: 'goto es la API de navegación del cliente; replaceState evita añadir una nueva entrada al historial del navegador.'
  },
  {
    id: 30, tema: 'Svelte', clase: 1, type: 'multiple',
    question: '¿Cuáles afirmaciones sobre las páginas de error en SvelteKit son correctas?',
    options: [
      '+error.svelte permite personalizar la vista de error de una ruta',
      'Se pueden lanzar errores con error(status, mensaje) de @sveltejs/kit',
      'Un +error.svelte en un directorio aplica a esa ruta y a sus descendientes',
      'El archivo debe llamarse obligatoriamente 404.svelte',
      'Los errores 500 no pueden personalizarse en SvelteKit'
    ],
    answer: [0, 1, 2],
    explanation: '+error.svelte se hereda por jerarquía de rutas y muestra cualquier error (incluidos 500) lanzado desde load o acciones.'
  },

  // ==================== MULTIPLE · Clase 2 (ids 31-32) ====================
  {
    id: 31, tema: 'Svelte', clase: 2, type: 'multiple',
    question: '¿Qué características debe tener un componente reutilizable tipo SubjectCard.svelte?',
    options: [
      'Recibir los datos de la materia mediante props',
      'Encapsular su marcado y sus estilos dentro del componente',
      'Poder instanciarse dentro de una lista en la vista principal',
      'Consultar la API directamente dentro del bloque <style>',
      'Estar acoplado a una única ruta para garantizar consistencia'
    ],
    answer: [0, 1, 2],
    explanation: 'La reutilización exige desacoplamiento: datos por props, presentación encapsulada y múltiples instancias posibles.'
  },
  {
    id: 32, tema: 'Svelte', clase: 2, type: 'multiple',
    question: '¿Qué elementos forman la anatomía de un componente .svelte?',
    options: [
      'Un bloque <script> con lógica y declaración de props',
      'Marcado HTML escrito en el mismo archivo',
      'Un bloque <style> con estilos de alcance limitado',
      'Un archivo .js separado obligatorio para cada componente',
      'Todo el marcado debe estar dentro de un bloque {#if}'
    ],
    answer: [0, 1, 2],
    explanation: 'Un componente Svelte concentra script, marcado y estilos en un solo archivo; no se requieren archivos auxiliares ni envolver todo en {#if}.'
  },

  // ==================== MULTIPLE · Clase 3 (ids 33-34) ====================
  {
    id: 33, tema: 'Svelte', clase: 3, type: 'multiple',
    question: '¿Qué afirmaciones sobre $props() en Svelte 5 son correctas?',
    options: [
      'Se usa en el componente hijo para declarar las props que recibe',
      'Con <script lang="ts"> permite anotar tipos, por ejemplo let { nombre }: { nombre: string } = $props()',
      'Admite valores por defecto, como let { color = "azul" } = $props()',
      'Debe invocarse en el componente padre antes de usar <Hijo />',
      'Todas las props son obligatorias y no admiten valores por defecto'
    ],
    answer: [0, 1, 2],
    explanation: '$props() se invoca en el hijo, devuelve las props entrantes y permite tipado y valores por defecto.'
  },
  {
    id: 34, tema: 'Svelte', clase: 3, type: 'multiple',
    question: '¿Cómo funciona el paso de props del padre al hijo?',
    options: [
      'El padre pasa datos como atributos: <SubjectCard nombre={materia.nombre} />',
      'El hijo declara esas props con $props()',
      'Un cambio en el padre se propaga al hijo de forma reactiva',
      'El hijo puede modificar el estado privado del padre sin permiso',
      'Las props solo aceptan cadenas literales escritas entre comillas'
    ],
    answer: [0, 1, 2],
    explanation: 'Las props fluyen hacia abajo y pueden ser cualquier valor de JavaScript; el hijo no debe mutar el estado del padre directamente.'
  },

  // ==================== MULTIPLE · Clase 4 (ids 35-36) ====================
  {
    id: 35, tema: 'Svelte', clase: 4, type: 'multiple',
    question: '¿Qué se puede afirmar sobre los estilos en Svelte?',
    options: [
      'Los estilos declarados en <style> se limitan al componente por defecto',
      'Las variables CSS globales suelen declararse en :root',
      ':global(...) permite seleccionar elementos fuera del componente',
      'Svelte exige un preprocesador para poder escribir CSS',
      'Los estilos encapsulados requieren !important para aplicarse'
    ],
    answer: [0, 1, 2],
    explanation: 'El CSS de Svelte es estándar y se encapsula automáticamente; :root centraliza variables y :global abre el alcance cuando hace falta.'
  },
  {
    id: 36, tema: 'Svelte', clase: 4, type: 'multiple',
    question: '¿Qué técnicas permiten un diseño responsive y consistente con CSS puro?',
    options: [
      'var(--color-primario) reutiliza un color definido centralmente',
      '@media (max-width: 640px) adapta el diseño a pantallas pequeñas',
      'Cambiar una variable en :root puede alterar toda la interfaz',
      'Las variables CSS solo funcionan con preprocesadores como SCSS',
      'Una media query debe escribirse obligatoriamente en un archivo separado'
    ],
    answer: [0, 1, 2],
    explanation: 'Las variables CSS y las media queries son estándar del navegador y pueden usarse dentro del <style> de cualquier componente.'
  },

  // ==================== MULTIPLE · Clase 5 (ids 37-38) ====================
  {
    id: 37, tema: 'Svelte', clase: 5, type: 'multiple',
    question: '¿Qué es cierto sobre $lib y el directorio src/lib?',
    options: [
      '$lib apunta a src/lib y evita rutas relativas como ../../',
      'En src/lib suelen vivir componentes, stores y utilidades compartidas',
      'Separar los datos de las vistas reduce el acoplamiento',
      '$lib solo funciona para importar archivos CSS',
      'Los datos de negocio deben estar siempre dentro de +page.svelte'
    ],
    answer: [0, 1, 2],
    explanation: '$lib es un alias estable hacia src/lib; permite organizar el código compartido y mantener las rutas centradas en la presentación.'
  },
  {
    id: 38, tema: 'Svelte', clase: 5, type: 'multiple',
    question: '¿Cuáles son buenas prácticas de organización en un proyecto SvelteKit?',
    options: [
      'src/routes contiene las rutas, páginas y layouts',
      'src/lib/data es un lugar adecuado para el banco de preguntas',
      'Los componentes compartidos se importan con $lib/components/...',
      'Conviene duplicar las utilidades en cada ruta para mayor independencia',
      'Los archivos de src/lib no pueden importarse desde src/routes'
    ],
    answer: [0, 1, 2],
    explanation: 'La estructura recomendada separa rutas y código compartido; duplicar utilidades y prohibir importaciones desde src/lib son ideas incorrectas.'
  },

  // ==================== MULTIPLE · Clase 6 (ids 39-40) ====================
  {
    id: 39, tema: 'Svelte', clase: 6, type: 'multiple',
    question: '¿Cuáles afirmaciones sobre localStorage y JSON son correctas?',
    options: [
      'localStorage.setItem("clave", JSON.stringify(objeto)) guarda el objeto como texto',
      'JSON.parse(localStorage.getItem("clave")) reconstruye la estructura original',
      'Los datos persisten aunque se cierre la pestaña o el navegador',
      'localStorage elimina automáticamente los objetos al recargar la página',
      'JSON.stringify convierte un texto en objeto'
    ],
    answer: [0, 1, 2],
    explanation: 'localStorage guarda solo cadenas: se serializa al escribir y se analiza al leer; su característica es la persistencia en el cliente.'
  },
  {
    id: 40, tema: 'Svelte', clase: 6, type: 'multiple',
    question: '¿Qué debe hacer un sistema de autoguardado de borradores con sincronización offline?',
    options: [
      'Guardar el borrador tras cada cambio (o con debounce) para no perder el progreso',
      'Almacenar en la cola el payload, el endpoint y la fecha de cada operación pendiente',
      'Procesar la cola al cargar la aplicación o al dispararse el evento online',
      'Escribir directamente en MongoDB desde el navegador para sincronizar',
      'Descartar definitivamente las respuestas cuando falla la red'
    ],
    answer: [0, 1, 2],
    explanation: 'El navegador persiste localmente y reenvía al servidor al reconectar; nunca accede a MongoDB directamente ni descarta datos por un error de red.'
  },

  // ==================== MULTIPLE · Clase 7 (ids 41-42) ====================
  {
    id: 41, tema: 'Svelte', clase: 7, type: 'multiple',
    question: '¿Qué es cierto sobre bind:value en Svelte?',
    options: [
      'Sincroniza el valor del input y la variable en ambas direcciones',
      'Funciona con inputs, textarea y select',
      'En Svelte 5 permite enlazar props $bindable() de componentes hijos',
      'Obliga a escribir manualmente un manejador oninput por cada tecla',
      'Solo funciona cuando el SSR está desactivado'
    ],
    answer: [0, 1, 2],
    explanation: 'bind:value cubre elementos de formulario y props enlazables, y elimina la necesidad de manejadores manuales.'
  },
  {
    id: 42, tema: 'Svelte', clase: 7, type: 'multiple',
    question: 'En un formulario reactivo con inputs modulares, ¿qué piezas intervienen?',
    options: [
      '$bindable() para exponer value desde CustomInput.svelte',
      '$derived para calcular esValido a partir de los campos',
      'disabled={!esValido} para bloquear el botón de envío',
      '$state es la runa correcta para declarar props enlazables',
      'La validación exige recargar la página para actualizarse'
    ],
    answer: [0, 1, 2],
    explanation: '$state declara estado local (no props enlazables) y la validación reactiva se actualiza sola, sin recargas.'
  },

  // ==================== MULTIPLE · Clase 8 (ids 43-44) ====================
  {
    id: 43, tema: 'Svelte', clase: 8, type: 'multiple',
    question: '¿Cómo funciona createEventDispatcher en la comunicación hijo → padre?',
    options: [
      'createEventDispatcher() devuelve una función dispatch y se invoca en el hijo',
      'dispatch("seleccionado", { id: 7 }) emite el evento con su payload',
      'El padre escucha con on:seleccionado={(e) => ...}',
      'El payload se lee en e.target.value',
      'El evento viaja automáticamente del padre hacia el hijo'
    ],
    answer: [0, 1, 2],
    explanation: 'El hijo despacha el CustomEvent y el padre lo captura con la directiva on:, leyendo los datos en e.detail.'
  },
  {
    id: 44, tema: 'Svelte', clase: 8, type: 'multiple',
    question: '¿Qué caracteriza a las callback props como estándar de Svelte 5?',
    options: [
      'Se declaran en $props(), por ejemplo let { onSelect } = $props()',
      'El hijo las ejecuta directamente: onSelect?.(id)',
      'Pueden tiparse con TypeScript como (id: number) => void',
      'Son obligatorias para que la aplicación funcione con SSR',
      'Necesitan createEventDispatcher para poder ejecutarse'
    ],
    answer: [0, 1, 2],
    explanation: 'Las callback props son funciones ordinarias pasadas como props: tipables, simples y sin depender del sistema CustomEvent del DOM.'
  },

  // ==================== MULTIPLE · Clase 9 (ids 45-46) ====================
  {
    id: 45, tema: 'Svelte', clase: 9, type: 'multiple',
    question: '¿Qué afirmaciones sobre snippets y slots son correctas en Svelte 5?',
    options: [
      'children se recibe desde $props() en el componente hijo',
      '{@render children()} inserta el contenido delegado por el padre',
      'Los snippets nombrados permiten zonas como header y footer',
      'En Svelte 5 está prohibido usar {#snippet}',
      'Los snippets solo pueden contener texto, nunca marcado HTML'
    ],
    answer: [0, 1, 2],
    explanation: 'Los snippets son bloques reutilizables de Svelte 5 que pueden contener cualquier marcado y sustituyen a los slots clásicos.'
  },
  {
    id: 46, tema: 'Svelte', clase: 9, type: 'multiple',
    question: 'Al construir un ModalCard reutilizable con snippets, ¿qué es cierto?',
    options: [
      'Se pueden recibir props header, children y footer como snippets',
      'Cada snippet se renderiza en su región con {@render nombre()}',
      'El componente mantiene la estructura visual y delega solo el contenido',
      'Los snippets nombrados están prohibidos en Svelte 5',
      'Un componente solo puede recibir un snippet en total'
    ],
    answer: [0, 1, 2],
    explanation: 'La inversión de control permite fijar la estructura en el contenedor e inyectar varias regiones de contenido desde el padre.'
  },

  // ==================== MULTIPLE · Clase 10 (ids 47-48) ====================
  {
    id: 47, tema: 'Svelte', clase: 10, type: 'multiple',
    question: '¿Qué ventajas ofrece onMount al trabajar con APIs del navegador?',
    options: [
      'Se ejecuta únicamente en el cliente, tras el montaje del DOM',
      'Evita ReferenceError de window o localStorage durante el SSR',
      'Puede retornar una función de limpieza para remover listeners',
      'Se ejecuta en el servidor antes de generar el HTML inicial',
      'SSR y CSR son sinónimos en SvelteKit'
    ],
    answer: [0, 1, 2],
    explanation: 'onMount corre solo en el navegador y puede devolver cleanup; SSR genera HTML en servidor y CSR lo hidrata en el cliente: no son lo mismo.'
  },
  {
    id: 48, tema: 'Svelte', clase: 10, type: 'multiple',
    question: '¿Qué previene las fugas de memoria en un $effect con temporizadores?',
    options: [
      '$effect se vuelve a ejecutar cuando cambian sus dependencias reactivas',
      'La función retornada es el cleanup, que corre antes de re-ejecutar y al desmontar',
      'clearInterval(id) dentro del cleanup evita temporizadores huérfanos',
      'El cleanup solo se ejecuta al cerrar el navegador',
      'Los event listeners nunca generan fugas de memoria'
    ],
    answer: [0, 1, 2],
    explanation: 'Sin cleanup, el intervalo sigue vivo tras cambiar de ruta; Svelte libera los recursos usando la función devuelta por el efecto.'
  },

  // ==================== OPEN · Clase 1 (id 49) ====================
  {
    id: 49, tema: 'Svelte', clase: 1, type: 'open',
    question: 'Explica la diferencia entre +page.svelte y +layout.svelte y cómo se anidan los layouts en src/routes.',
    answer: '+page.svelte renderiza el contenido de una ruta concreta; +layout.svelte envuelve a las páginas con estructura común y se anida jerárquicamente, de modo que el layout del directorio padre contiene a los layouts/páginas de sus subdirectorios.',
    rubric: 'Define +page.svelte como vista de la ruta y +layout.svelte como envoltorio común; menciona el anidamiento jerárquico y la delegación del contenido hijo. 5 pts.'
  },

  // ==================== OPEN · Clase 2 (id 50) ====================
  {
    id: 50, tema: 'Svelte', clase: 2, type: 'open',
    question: 'Describe la anatomía de SubjectCard.svelte y justifica por qué conviene separar la presentación del origen de datos.',
    answer: 'Un SubjectCard.svelte consta de un bloque <script> que declara props (nombre, créditos, estado), marcado que dibuja la tarjeta y un bloque <style> encapsulado. Al recibir los datos por props, el componente no depende de un array ni de una API concretas, por lo que sirve en cualquier vista y es fácil de probar.',
    rubric: 'Menciona script con props, marcado y estilos encapsulados; explica que desacoplar datos y vista favorece reutilización, pruebas y mantenimiento. 5 pts.'
  },

  // ==================== OPEN · Clase 3 (ids 51-52) ====================
  {
    id: 51, tema: 'Svelte', clase: 3, type: 'open',
    question: 'Explica cómo declarar y tipar props en Svelte 5 y cómo el padre se las pasa a un componente hijo.',
    answer: 'En el hijo se escribe <script lang="ts"> y let { titulo, puntos }: { titulo: string; puntos: number } = $props(). El padre instancia el componente con <SubjectCard titulo={materia.nombre} puntos={materia.creditos} />. El flujo es unidireccional y reactivo.',
    rubric: 'Incluye $props() en el hijo, anotación de tipos con lang="ts" y paso por atributos desde el padre; señala el flujo reactivo padre→hijo. 5 pts.'
  },
  {
    id: 52, tema: 'Svelte', clase: 3, type: 'open',
    question: '¿Qué ocurre cuando el padre actualiza una prop y para qué sirven los valores por defecto en $props()?',
    answer: 'La prop cambia en el hijo de forma reactiva y se vuelve a renderizar lo que depende de ella. En let { color = "azul" } = $props(), "azul" se usa solo si el padre no envía color. La prop es de entrada: el hijo no debe mutarla directamente.',
    rubric: 'Explica la reactividad ante cambios del padre, el uso del valor por defecto cuando falta el atributo y el carácter unidireccional de la prop. 5 pts.'
  },

  // ==================== OPEN · Clase 4 (id 53) ====================
  {
    id: 53, tema: 'Svelte', clase: 4, type: 'open',
    question: 'Explica el encapsulamiento de estilos en Svelte y cuándo necesitas :global o variables CSS en :root.',
    answer: 'Svelte añade una clase generada a los selectores de <style>, de modo que las reglas afecten únicamente a ese componente. :global(selector) se usa cuando hay que estilizar nodos externos (librerías, HTML inyectado). Las variables declaradas en :root, por ejemplo --color-primario, centralizan paleta y tamaños y se consumen con var(...).',
    rubric: 'Describe el prefijo/clase autogenerada, el papel de :global para contenido externo y el uso de :root + var() para centralizar estilos y facilitar temas. 5 pts.'
  },

  // ==================== OPEN · Clase 5 (ids 54-55) ====================
  {
    id: 54, tema: 'Svelte', clase: 5, type: 'open',
    question: 'Describe una estructura recomendada de src/lib y explica la ventaja del alias $lib frente a rutas relativas.',
    answer: 'Una estructura típica es src/lib/components (piezas reutilizables), src/lib/data (banco de preguntas o datos estáticos), src/lib/stores (estado compartido) y src/lib/utils (funciones auxiliares). El alias $lib permite importar desde cualquier ruta con $lib/data/banco.js en lugar de ../../lib/data/banco.js, y sigue funcionando si se mueve el archivo.',
    rubric: 'Menciona al menos tres carpetas de src/lib y explica que $lib evita rutas relativas frágiles y facilita refactorizaciones. 5 pts.'
  },
  {
    id: 55, tema: 'Svelte', clase: 5, type: 'open',
    question: '¿Cómo contribuye la separación entre datos y vistas a la organización del proyecto?',
    answer: 'Los datos se concentran en módulos de src/lib/data y las vistas en src/routes o componentes de presentación. Las vistas consumen funciones o stores sin saber de dónde salen los datos (archivo local, API, localStorage). Así se puede cambiar el origen sin rehacer la interfaz y se facilitan las pruebas.',
    rubric: 'Explica la separación en capas, el uso de una interfaz estable entre datos y vista y sus beneficios (mantenimiento, pruebas, reutilización). 5 pts.'
  },

  // ==================== OPEN · Clase 6 (id 56) ====================
  {
    id: 56, tema: 'Svelte', clase: 6, type: 'open',
    question: 'Explica cómo implementar el autoguardado de un borrador en localStorage y una cola de sincronización offline.',
    answer: 'Ante cada cambio (o con debounce) se guarda localStorage.setItem("borrador-" + id, JSON.stringify(estado)); al cargar se lee con JSON.parse(getItem(...)). La cola es un array de operaciones { payload, endpoint, fecha } persistido también con JSON. Se procesa al arrancar la app y en el evento online, eliminando cada entrada tras una respuesta correcta.',
    rubric: 'Incluye stringify/parse, una clave por borrador, la estructura de la cola con payload/endpoint/fecha y el procesamiento al reconectar. 5 pts.'
  },

  // ==================== OPEN · Clase 7 (ids 57-58) ====================
  {
    id: 57, tema: 'Svelte', clase: 7, type: 'open',
    question: 'Explica cómo crear un CustomInput.svelte reutilizable con $bindable() y usarlo desde el padre con bind:value.',
    answer: 'El hijo declara let { value = $bindable(""), etiqueta = "" } = $props() y en su input escribe bind:value={value}. El padre lo usa como <CustomInput etiqueta="Correo" bind:value={correo} />. Como la prop es enlazable, escribir en el input actualiza correo y cambiar correo actualiza el input.',
    rubric: 'Menciona $bindable() en el hijo, bind:value tanto en el input interno como en la etiqueta del componente y el enlace bidireccional resultante. 5 pts.'
  },
  {
    id: 58, tema: 'Svelte', clase: 7, type: 'open',
    question: 'Describe cómo implementar validación reactiva de un formulario con $derived.',
    answer: 'Los campos se guardan en variables $state. A partir de ellas se declara, por ejemplo, let esValido = $derived(correo.includes("@") && clave.length >= 8). El botón se inhabilita con disabled={!esValido}. Svelte recalcula esValido automáticamente cuando cambia correo o clave, sin manejadores ni recargas.',
    rubric: 'Incluye estado con $state, cómputo con $derived (o $derived.by), uso en disabled y actualización automática ante cambios. 5 pts.'
  },

  // ==================== OPEN · Clase 8 (ids 59-60) ====================
  {
    id: 59, tema: 'Svelte', clase: 8, type: 'open',
    question: 'Describe el ciclo completo de comunicación hijo → padre con createEventDispatcher y event.detail.',
    answer: 'En el hijo se importa createEventDispatcher, se crea const dispatch = createEventDispatcher() y se llama dispatch("seleccionado", { cursoId: 10 }). En el padre, <CursoList on:seleccionado={(e) => elegir(e.detail.cursoId)} /> captura el CustomEvent; el payload viaja en e.detail.',
    rubric: 'Menciona la importación y creación de dispatch, la emisión con nombre y payload, la directiva on: en el padre y la lectura desde e.detail. 5 pts.'
  },
  {
    id: 60, tema: 'Svelte', clase: 8, type: 'open',
    question: 'Compara createEventDispatcher con el uso de callback props en Svelte 5.',
    answer: 'createEventDispatcher emite CustomEvents que el padre escucha con on:evento y lee en e.detail; es el patrón clásico. Las callback props declaran una función en $props(), por ejemplo onSelect: (id: number) => void, y el hijo la invoca con onSelect?.(id). Son preferidas en Svelte 5 porque se tipan con TypeScript y no dependen del sistema de eventos del DOM.',
    rubric: 'Describe ambos mecanismos, la lectura en e.detail frente a la invocación directa, y justifica las callback props por tipado y simplicidad. 5 pts.'
  },

  // ==================== OPEN · Clase 9 (ids 61-62) ====================
  {
    id: 61, tema: 'Svelte', clase: 9, type: 'open',
    question: 'Explica la evolución de <slot /> a los Snippets en Svelte 5 y cómo {@render children()} reemplaza al slot por defecto.',
    answer: 'En Svelte 4 el contenido del padre se inyectaba con <slot /> o <slot name="header" />. En Svelte 5, ese contenido llega como props: children para el contenido por defecto y otras props para las zonas nombradas, declaradas con {#snippet nombre()}. El hijo las inserta con {@render children()} o {@render nombre()}, lo que permite inversión de control y pasar parámetros a los snippets.',
    rubric: 'Contrasta <slot /> con snippets, identifica children como contenido por defecto y explica {@render children()}. 5 pts.'
  },
  {
    id: 62, tema: 'Svelte', clase: 9, type: 'open',
    question: 'Diseña un ModalCard.svelte con snippets nombrados para cabecera, cuerpo y pie.',
    answer: 'En el ModalCard se declara let { header, children, footer } = $props() como Snippets opcionales. El marcado coloca <header>{@render header?.()}</header>, <section>{@render children?.()}</section> y <footer>{@render footer?.()}</footer>. El padre define cada bloque con {#snippet header()} ... {/snippet} al usar <ModalCard>.',
    rubric: 'Declara props de tipo Snippet, las renderiza con {@render ...()} en cada región y muestra cómo el padre las define. 5 pts.'
  },

  // ==================== OPEN · Clase 10 (ids 63-64) ====================
  {
    id: 63, tema: 'Svelte', clase: 10, type: 'open',
    question: 'Explica la diferencia entre SSR y CSR en SvelteKit y por qué onMount evita errores al acceder a window o localStorage.',
    answer: 'SSR genera el HTML en el servidor, donde no existen window, document ni localStorage. CSR ejecuta JavaScript en el navegador e hidrata ese HTML. Si se accede a APIs del navegador durante la renderización inicial, el SSR lanza ReferenceError. onMount difiere ese código hasta que el componente ya está montado en el cliente, donde esos objetos sí existen.',
    rubric: 'Define SSR y CSR, identifica la ausencia de APIs del navegador en servidor y explica que onMount se ejecuta solo en el cliente tras el montaje. 5 pts.'
  },
  {
    id: 64, tema: 'Svelte', clase: 10, type: 'open',
    question: 'Describe cómo usar $effect con un temporizador y su cleanup para evitar fugas de memoria.',
    answer: 'Dentro de un $effect se crea const id = setInterval(actualizar, 1000) y se retorna () => clearInterval(id). Svelte ejecuta esa función de limpieza antes de volver a correr el efecto por cambios de dependencias y al desmontar el componente. Sin el cleanup, el temporizador seguiría ejecutándose aunque el usuario cambiara de ruta, consumiendo CPU y memoria.',
    rubric: 'Menciona setInterval dentro del efecto, la función retornada con clearInterval, cuándo se ejecuta el cleanup y la consecuencia de omitirlo. 5 pts.'
  },

  // ==================== ASSOCIATION · Clase 1 (ids 65-66) ====================
  {
    id: 65, tema: 'Svelte', clase: 1, type: 'association',
    question: 'Relaciona cada archivo de SvelteKit con su función principal.',
    left: ['+page.svelte', '+layout.svelte', '+page.js', '+server.js', '+error.svelte'],
    right: [
      'Exporta load() para proveer datos a la ruta',
      'Define endpoints HTTP (GET, POST, etc.)',
      'Componente que renderiza la página de esa ruta',
      'Vista personalizada para los errores de esa ruta',
      'Envoltorio común para la ruta y sus subrutas'
    ],
    answer: [2, 4, 0, 1, 3]
  },
  {
    id: 66, tema: 'Svelte', clase: 1, type: 'association',
    question: 'Relaciona cada concepto de navegación y errores con su descripción.',
    left: ['goto()', 'redirect()', 'error()', 'replaceState', 'load()'],
    right: [
      'Opción de goto() que evita agregar una entrada al historial',
      'Redirige desde el servidor (load, actions, hooks)',
      'Navegación programática en el cliente',
      'Lanza una respuesta de error, por ejemplo 404',
      'Prepara los datos de una ruta antes del render'
    ],
    answer: [2, 1, 3, 0, 4]
  },

  // ==================== ASSOCIATION · Clase 2 (ids 67-68) ====================
  {
    id: 67, tema: 'Svelte', clase: 2, type: 'association',
    question: 'Relaciona cada parte de un componente Svelte con su responsabilidad.',
    left: ['<script>', 'marcado HTML', '<style>', 'props', 'composición'],
    right: [
      'Estilos con alcance limitado a este componente',
      'Datos entrantes que el padre suministra al hijo',
      'Lógica, estado y declaración de props',
      'Ensamblar componentes pequeños en una vista mayor',
      'Estructura visual que se renderiza en el DOM'
    ],
    answer: [2, 4, 0, 1, 3]
  },
  {
    id: 68, tema: 'Svelte', clase: 2, type: 'association',
    question: 'Relaciona cada buena práctica de componentes con su beneficio.',
    left: ['reutilización', 'encapsulamiento', 'anatomía', 'props', 'composición'],
    right: [
      'Un mismo componente sirve en varias vistas con datos distintos',
      'Los estilos de un componente no afectan a los demás',
      'Script, marcado y estilos conviven en un archivo .svelte',
      'Construir pantallas a partir de piezas independientes',
      'Los datos entran al componente desde el exterior'
    ],
    answer: [0, 1, 2, 3, 4]
  },

  // ==================== ASSOCIATION · Clase 3 (id 69) ====================
  {
    id: 69, tema: 'Svelte', clase: 3, type: 'association',
    question: 'Relaciona cada concepto de props con su descripción.',
    left: ['$props()', 'valor por defecto', '<script lang="ts">', 'prop padre→hijo', 'flujo unidireccional'],
    right: [
      'Permite anotar el tipo de las props con TypeScript',
      'El padre suministra datos al hijo mediante atributos',
      'Los cambios del padre se reflejan en el hijo, no al revés',
      'Runa de Svelte 5 para declarar props entrantes',
      'Valor usado si el padre no envía la prop, por ejemplo = 10'
    ],
    answer: [3, 4, 0, 1, 2]
  },

  // ==================== ASSOCIATION · Clase 4 (ids 70-71) ====================
  {
    id: 70, tema: 'Svelte', clase: 4, type: 'association',
    question: 'Relaciona cada mecanismo CSS de Svelte con su efecto.',
    left: ['<style> encapsulado', ':root', 'var(--x)', ':global(...)', '@media'],
    right: [
      'Permite que un selector afecte a elementos de otros componentes',
      'Declaración de variables CSS con alcance global',
      'Selectores con nombre autogenerado que aplican solo aquí',
      'Consume el valor de una variable CSS',
      'Regla condicional para adaptar el diseño según el ancho'
    ],
    answer: [2, 1, 3, 0, 4]
  },
  {
    id: 71, tema: 'Svelte', clase: 4, type: 'association',
    question: 'Relaciona cada concepto de estilos con su descripción.',
    left: ['estilo encapsulado', 'variable global', ':global', 'responsive', 'precedencia'],
    right: [
      'Cambia el valor de --color para todos los componentes',
      'Ajusta el diseño a distintos tamaños de pantalla',
      'Regla de Svelte que limita el CSS al componente',
      'Permite estilizar un nodo generado por otra librería',
      'Mecanismo CSS para priorizar una declaración'
    ],
    answer: [2, 0, 3, 1, 4]
  },

  // ==================== ASSOCIATION · Clase 5 (id 72) ====================
  {
    id: 72, tema: 'Svelte', clase: 5, type: 'association',
    question: 'Relaciona cada ubicación del proyecto con el contenido que le corresponde.',
    left: ['src/routes', 'src/lib', '$lib', 'src/lib/data', 'src/lib/components'],
    right: [
      'Alias para importar sin rutas relativas desde src/lib',
      'Directorio con archivos compartidos por toda la aplicación',
      'Directorio donde viven las páginas y los layouts',
      'Componentes reutilizables importables desde cualquier ruta',
      'Lugar adecuado para el banco de preguntas o datos estáticos'
    ],
    answer: [2, 1, 0, 4, 3]
  },

  // ==================== ASSOCIATION · Clase 6 (ids 73-74) ====================
  {
    id: 73, tema: 'Svelte', clase: 6, type: 'association',
    question: 'Relaciona cada método de persistencia con su efecto.',
    left: ['setItem', 'getItem', 'JSON.stringify', 'JSON.parse', 'removeItem'],
    right: [
      'Recupera la cadena almacenada bajo una clave',
      'Convierte un objeto o array en cadena para guardarlo',
      'Elimina una clave, por ejemplo al cerrar sesión',
      'Escribe una cadena bajo una clave determinada',
      'Reconstruye el objeto a partir de la cadena guardada'
    ],
    answer: [3, 0, 2, 4, 1]
  },
  {
    id: 74, tema: 'Svelte', clase: 6, type: 'association',
    question: 'Relaciona cada concepto de sincronización offline con su descripción.',
    left: ['offline', 'Sync Queue', 'payload', 'evento online', 'draft'],
    right: [
      'Datos de la operación pendiente de enviar',
      'Borrador local que se autoguarda mientras se edita',
      'Estado sin conexión en el que se retienen los cambios',
      'Momento en que se intenta vaciar la cola',
      'Array persistido de operaciones por enviar'
    ],
    answer: [2, 4, 1, 3, 0]
  },

  // ==================== ASSOCIATION · Clase 7 (id 75) ====================
  {
    id: 75, tema: 'Svelte', clase: 7, type: 'association',
    question: 'Relaciona cada runa o directiva con su función.',
    left: ['bind:value', '$state', '$derived', '$bindable', '$props'],
    right: [
      'Runa que declara una prop enlazable por el componente padre',
      'Directiva que sincroniza un input y una variable en dos vías',
      'Estado reactivo local del componente',
      'Valor calculado automáticamente a partir de otros valores reactivos',
      'Runa que recibe las props del componente'
    ],
    answer: [1, 2, 3, 0, 4]
  },

  // ==================== ASSOCIATION · Clase 8 (ids 76-77) ====================
  {
    id: 76, tema: 'Svelte', clase: 8, type: 'association',
    question: 'Relaciona cada mecanismo de comunicación con su descripción.',
    left: ['createEventDispatcher', 'dispatch()', 'event.detail', 'on:evento', 'callback prop'],
    right: [
      'Payload enviado por el hijo dentro del evento',
      'Función pasada como prop, estándar en Svelte 5',
      'Fábrica que crea la función de despacho',
      'Directiva del padre para escuchar el evento',
      'Emite el evento con su nombre y sus datos'
    ],
    answer: [2, 4, 0, 3, 1]
  },
  {
    id: 77, tema: 'Svelte', clase: 8, type: 'association',
    question: 'Relaciona cada flujo o mecanismo con su descripción.',
    left: ['flujo padre→hijo', 'flujo hijo→padre', 'props', 'eventos', 'bind:value'],
    right: [
      'Mecanismo clásico con dispatch y e.detail',
      'Datos que bajan mediante atributos del componente',
      'Enlace bidireccional con una prop $bindable',
      'Se logra con callback props o eventos personalizados',
      'Se logra pasando datos como atributos'
    ],
    answer: [4, 3, 1, 0, 2]
  },

  // ==================== ASSOCIATION · Clase 9 (id 78) ====================
  {
    id: 78, tema: 'Svelte', clase: 9, type: 'association',
    question: 'Relaciona cada mecanismo de contenido delegado con su descripción.',
    left: ['<slot />', 'named slot', 'children', '{#snippet}', '{@render children()}'],
    right: [
      'Contenido por defecto en Svelte 4',
      'Prop que contiene el contenido del padre en Svelte 5',
      'Bloque reutilizable con parámetros, propio de Svelte 5',
      'Inserta en el marcado el contenido de children',
      'Zona nombrada de inyección, por ejemplo header o footer'
    ],
    answer: [0, 4, 1, 3, 2]
  },

  // ==================== ASSOCIATION · Clase 10 (ids 79-80) ====================
  {
    id: 79, tema: 'Svelte', clase: 10, type: 'association',
    question: 'Relaciona cada concepto del ciclo de vida con su descripción.',
    left: ['onMount', '$effect', 'cleanup', 'clearInterval', 'SSR'],
    right: [
      'Se ejecuta en el cliente tras insertar el DOM',
      'Renderizado en servidor sin window ni document',
      'Función retornada que libera recursos',
      'Detiene un temporizador para evitar fugas',
      'Se vuelve a ejecutar cuando cambian sus dependencias'
    ],
    answer: [0, 4, 2, 3, 1]
  },
  {
    id: 80, tema: 'Svelte', clase: 10, type: 'association',
    question: 'Relaciona cada elemento de un temporizador reactivo con su papel.',
    left: ['setInterval', 'timeLeft', 'started', 'handleSubmit', 'return () => ...'],
    right: [
      'Bandera que habilita el conteo',
      'Función de limpieza del efecto al desmontar',
      'Crea el temporizador periódico',
      'Estado con los segundos restantes',
      'Se ejecuta automáticamente al llegar a cero'
    ],
    answer: [2, 3, 0, 4, 1]
  }
];

/** Copia desordenada (Fisher-Yates) sin mutar el arreglo original. */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Selecciona n preguntas de un tipo rotando entre las clases 1..10:
 * se elige un offset aleatorio y se recorre el ciclo de clases, tomando
 * una pregunta al azar de cada clase sin repetir ninguna.
 */
function selectForType(type, n) {
  const byClase = new Map();
  for (const q of questionBank) {
    if (q.type !== type) continue;
    if (!byClase.has(q.clase)) byClase.set(q.clase, []);
    byClase.get(q.clase).push(q);
  }

  const clases = [...byClase.keys()].sort((a, b) => a - b);
  const total = clases.reduce((sum, clase) => sum + byClase.get(clase).length, 0);
  if (n > total) {
    throw new Error(`Banco insuficiente en ${type}: se requieren ${n} preguntas y hay ${total}`);
  }

  const offset = Math.floor(Math.random() * clases.length);
  const chosen = [];
  const maxPasos = Math.max(n, 1) * clases.length + clases.length;

  for (let paso = 0; paso < maxPasos && chosen.length < n; paso++) {
    const pool = byClase.get(clases[(offset + paso) % clases.length]);
    if (pool.length === 0) continue;
    const idx = Math.floor(Math.random() * pool.length);
    chosen.push(pool.splice(idx, 1)[0]);
  }

  if (chosen.length < n) {
    throw new Error(`No fue posible completar ${n} preguntas de ${type} sin repetirlas`);
  }
  return chosen;
}

/**
 * Devuelve 30 preguntas por defecto: 10 mc + 8 multiple + 6 open +
 * 6 association, en ese orden de salida, equilibrando las clases dentro
 * de cada tipo y sin ids repetidos. Para otros valores de count se
 * escalan proporcionalmente los cuatro buckets (método del mayor resto).
 */
export function selectRandomQuestions(count = 30) {
  const types = ['mc', 'multiple', 'open', 'association'];
  if (!Number.isInteger(count) || count < types.length) {
    throw new Error(`Se requieren al menos ${types.length} preguntas (una por tipo); se solicitaron ${count}`);
  }

  const scaled = types.map((type) => {
    const exact = (examConfig.distribution[type] * count) / 30;
    const entero = Math.floor(exact);
    return { type, n: entero, fraction: exact - entero };
  });

  let restante = count - scaled.reduce((sum, bucket) => sum + bucket.n, 0);
  const porResto = [...scaled].sort((a, b) => b.fraction - a.fraction || b.n - a.n);
  let cursor = 0;
  while (restante > 0) {
    porResto[cursor % porResto.length].n++;
    cursor++;
    restante--;
  }

  const resultado = [];
  for (const { type, n } of scaled) {
    if (n > 0) resultado.push(...selectForType(type, n));
  }
  return resultado;
}

/** Conteo de preguntas por tipo en un arreglo cualquiera de preguntas. */
export function getBucketCounts(questions) {
  const counts = { mc: 0, multiple: 0, open: 0, association: 0 };
  for (const q of questions) {
    if (Object.prototype.hasOwnProperty.call(counts, q.type)) counts[q.type]++;
  }
  return counts;
}

/** Estadísticas globales del banco: total, por tipo y por clase. */
export function getBankStats() {
  const byType = { mc: 0, multiple: 0, open: 0, association: 0 };
  const byClase = {};
  for (let clase = 1; clase <= 10; clase++) byClase[clase] = 0;

  for (const q of questionBank) {
    byType[q.type]++;
    byClase[q.clase]++;
  }

  return { total: questionBank.length, byType, byClase };
}
