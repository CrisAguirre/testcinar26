// Banco de preguntas — Parcial 2 de Algoritmos
// Niveles: 3 = Ciclos | 4 = Funciones | 5 = Arreglos/Vectores | 6 = Matrices 2D
// 60 preguntas teóricas (19 mc + 16 multiple + 13 open + 12 association) y 2 prácticas DFD.

export const questionBank = [
  // ============================================================
  // MC — Nivel 3: Ciclos (ids 1-5)
  // ============================================================
  {
    id: 1, tema: 3, type: 'mc',
    question: 'Al ejecutar un ciclo Mientras, ¿en qué momento se comprueba la condición?',
    options: [
      'Antes de cada ejecución del cuerpo',
      'Después de la última ejecución solamente',
      'Una única vez, al finalizar el algoritmo',
      'Solo cuando se trabaja con arreglos'
    ],
    answer: 0,
    explanation: 'En el ciclo Mientras la condición se evalúa al comienzo de cada vuelta. Si ya es falsa al inicio, el cuerpo no se ejecuta ni una sola vez.'
  },
  {
    id: 2, tema: 3, type: 'mc',
    question: 'Si c <- 3 y se ejecuta "Mientras c > 0 Hacer: c <- c - 1", ¿cuántas vueltas realiza el ciclo?',
    options: ['2', '3', '4', '5'],
    answer: 1,
    explanation: 'El cuerpo corre con c = 3, luego con c = 2 y luego con c = 1. Tras la tercera vuelta c queda en 0 y la condición c > 0 deja de cumplirse.'
  },
  {
    id: 3, tema: 3, type: 'mc',
    question: '¿Cuántos valores adopta la variable i en un ciclo "Para i <- 2 Hasta 8"?',
    options: ['6', '7', '8', '9'],
    answer: 1,
    explanation: 'Se recorren todos los enteros desde 2 hasta 8 inclusive: 8 - 2 + 1 = 7 valores.'
  },
  {
    id: 4, tema: 3, type: 'mc',
    question: '¿Qué ciclo asegura que su cuerpo se ejecute al menos una vez aunque la condición sea falsa desde el principio?',
    options: ['Repetir-Hasta (do-while)', 'Mientras (while)', 'Para (for) con paso cero', 'Un ciclo con centinela'],
    answer: 0,
    explanation: 'En Repetir-Hasta la condición se evalúa al final, por lo que el cuerpo ya se ejecutó una vez antes de la primera comprobación.'
  },
  {
    id: 5, tema: 3, type: 'mc',
    question: 'En un ciclo que lee edades hasta encontrar -1, ¿qué papel cumple ese -1?',
    options: [
      'Es el centinela: marca el fin de los datos y no se procesa',
      'Es el primer dato que debe acumularse',
      'Es el límite superior del contador',
      'Es la variable que incrementa el ciclo'
    ],
    answer: 0,
    explanation: 'El centinela es un valor convenido que se prueba en la condición para decidir cuándo parar. Nunca se cuenta ni se suma como si fuera un dato real.'
  },

  // ============================================================
  // MC — Nivel 4: Funciones (ids 6-10)
  // ============================================================
  {
    id: 6, tema: 4, type: 'mc',
    question: '¿Qué se denomina argumento de una función?',
    options: [
      'El valor concreto que se entrega al llamarla',
      'La variable declarada en la cabecera',
      'El nombre asignado a la función',
      'El tipo de dato que devuelve'
    ],
    answer: 0,
    explanation: 'En la llamada area(3, 4) los números 3 y 4 son argumentos; las variables de la cabecera que los reciben son los parámetros.'
  },
  {
    id: 7, tema: 4, type: 'mc',
    question: 'Si duplo(n) = n * 2, ¿cuánto vale duplo(5) + duplo(1)?',
    options: ['10', '11', '12', '16'],
    answer: 2,
    explanation: 'Cada llamada se evalúa por separado: duplo(5) = 10 y duplo(1) = 2. Por tanto 10 + 2 = 12.'
  },
  {
    id: 8, tema: 4, type: 'mc',
    question: '¿Qué instrucción permite entregar un valor desde una función al lugar que la invocó?',
    options: ['Retornar (return)', 'Leer (input)', 'Romper (break)', 'Declarar (var)'],
    answer: 0,
    explanation: 'Retornar finaliza la función y entrega su resultado al llamador. Break solo sale de un ciclo y Leer obtiene datos desde fuera.'
  },
  {
    id: 9, tema: 4, type: 'mc',
    question: 'Una variable declarada dentro de una función, ¿desde dónde puede consultarse?',
    options: [
      'Solo desde esa función',
      'Desde todo el programa sin restricciones',
      'Solo desde una función diferente',
      'Desde ningún lugar, porque se borra al declararla'
    ],
    answer: 0,
    explanation: 'Es una variable local: se crea al invocar la función y desaparece al terminar, por lo que otras funciones no pueden verla.'
  },
  {
    id: 10, tema: 4, type: 'mc',
    question: '¿Qué es el caso base en una función recursiva?',
    options: [
      'La condición que resuelve el caso más simple y detiene las llamadas',
      'El primer argumento de la llamada',
      'El valor que se retorna por defecto en toda función',
      'La cantidad máxima de parámetros admitidos'
    ],
    answer: 0,
    explanation: 'Sin caso base la función seguiría llamándose a sí misma sin límite. El caso base responde directamente a la instancia más pequeña del problema.'
  },

  // ============================================================
  // MC — Nivel 5: Arreglos (ids 11-15)
  // ============================================================
  {
    id: 11, tema: 5, type: 'mc',
    question: 'Un arreglo de 6 elementos con índice base 0, ¿qué índices son válidos?',
    options: ['1 a 6', '0 a 5', '0 a 6', '1 a 5'],
    answer: 1,
    explanation: 'Con base 0 el primero es V(0) y el último es V(5), ya que se recorre desde cero hasta tamaño - 1.'
  },
  {
    id: 12, tema: 5, type: 'mc',
    question: 'Dado V = [2, 6, 1, 9] con índice base 1, ¿qué valor guarda V(3)?',
    options: ['2', '6', '1', '9'],
    answer: 2,
    explanation: 'Con base 1: V(1) = 2, V(2) = 6, V(3) = 1 y V(4) = 9. La tercera posición contiene 1.'
  },
  {
    id: 13, tema: 5, type: 'mc',
    question: '¿Qué efecto tiene "Para i <- 1 Hasta n Hacer: V(i) <- V(i) + 1" sobre el arreglo V?',
    options: [
      'Incrementa en uno cada elemento de V',
      'Duplica la cantidad de elementos de V',
      'Copia V en otra variable',
      'Pone todos los elementos de V en cero'
    ],
    answer: 0,
    explanation: 'El ciclo visita cada posición y le suma 1 a su contenido. El tamaño del arreglo no cambia.'
  },
  {
    id: 14, tema: 5, type: 'mc',
    question: '¿Cuál es la secuencia correcta para intercambiar los valores de V(i) y V(j)?',
    options: [
      't <- V(i); V(i) <- V(j); V(j) <- t',
      'V(i) <- V(j); V(j) <- V(i)',
      't <- V(j); V(i) <- V(j); V(j) <- t',
      'V(i) <- V(j); t <- V(i); V(j) <- t'
    ],
    answer: 0,
    explanation: 'La variable temporal guarda V(i) antes de que se sobrescriba. Sin esa copia, el valor original se pierde y ambas posiciones quedan iguales.'
  },
  {
    id: 15, tema: 5, type: 'mc',
    question: 'En una búsqueda secuencial, ¿cuándo se puede afirmar que el dato no está en el arreglo?',
    options: [
      'Después de compararlo con todos los elementos',
      'Al encontrar el primer elemento del arreglo',
      'Cuando el arreglo tiene más de diez elementos',
      'Cuando el índice recorrido es par'
    ],
    answer: 0,
    explanation: 'La ausencia solo se confirma al agotar las comparaciones sin coincidencia; detenerse antes sería una conclusión prematura.'
  },

  // ============================================================
  // MC — Nivel 6: Matrices (ids 16-19)
  // ============================================================
  {
    id: 16, tema: 6, type: 'mc',
    question: 'Una matriz tiene 4 filas y 3 columnas. ¿Cuántos elementos guarda?',
    options: ['7', '12', '9', '16'],
    answer: 1,
    explanation: 'El total es filas × columnas = 4 × 3 = 12. La suma 4 + 3 = 7 sería incorrecta.'
  },
  {
    id: 17, tema: 6, type: 'mc',
    question: 'En la notación M(fila, columna), ¿qué representa el primer índice?',
    options: ['La fila', 'La columna', 'El total de celdas', 'El valor almacenado'],
    answer: 0,
    explanation: 'El primer índice identifica la fila y el segundo la columna; cambiar el orden cambia la celda referenciada.'
  },
  {
    id: 18, tema: 6, type: 'mc',
    question: '¿Cómo se recorre una matriz columna por columna?',
    options: [
      'Con un ciclo externo de columnas y un ciclo interno de filas',
      'Con un ciclo externo de filas y un ciclo interno de columnas',
      'Con un único ciclo sobre el número de filas',
      'Con dos ciclos secuenciales que no están anidados'
    ],
    answer: 0,
    explanation: 'Para fijar una columna j y recorrer todas las filas i se necesita el ciclo de columnas por fuera y el de filas por dentro.'
  },
  {
    id: 19, tema: 6, type: 'mc',
    question: 'En una matriz cuadrada de orden n, ¿qué expresión describe la diagonal secundaria?',
    options: ['M(i, i)', 'M(i, n - i + 1)', 'M(1, j)', 'M(i, 1)'],
    answer: 1,
    explanation: 'La diagonal secundaria va de la esquina superior derecha a la inferior izquierda: columna = n - i + 1. M(i, i) es la diagonal principal.'
  },

  // ============================================================
  // Multiple — Nivel 3: Ciclos (ids 20-23)
  // ============================================================
  {
    id: 20, tema: 3, type: 'multiple',
    question: '¿Qué componentes suelen estar presentes en un ciclo bien construido? Selecciona todas las opciones correctas.',
    options: [
      'Una condición de control',
      'Una inicialización adecuada',
      'Una actualización que acerque a la salida',
      'Una bandera obligatoria en todos los casos',
      'Una matriz bidimensional obligatoria'
    ],
    answer: [0, 1, 2],
    explanation: 'Condición, estado inicial y actualización son los tres elementos esenciales. La bandera y las matrices son opcionales según el problema.'
  },
  {
    id: 21, tema: 3, type: 'multiple',
    question: '¿Qué situaciones producen un ciclo infinito? Selecciona todas las opciones correctas.',
    options: [
      'No actualizar la variable de control',
      'Mantener la condición siempre verdadera',
      'Actualizar la variable en sentido opuesto al requerido',
      'Inicializar el contador antes de entrar al ciclo'
    ],
    answer: [0, 1, 2],
    explanation: 'Inicializar antes del ciclo es una práctica correcta. El problema aparece cuando la condición nunca puede volverse falsa.'
  },
  {
    id: 22, tema: 3, type: 'multiple',
    question: '¿Para qué tareas resulta adecuado un acumulador? Selecciona todas las opciones correctas.',
    options: [
      'Totalizar las ventas del día',
      'Sumar las notas de un curso',
      'Sumar los elementos de un vector',
      'Registrar cuántas vueltas da el ciclo'
    ],
    answer: [0, 1, 2],
    explanation: 'El acumulador guarda sumas de valores. Para registrar vueltas se usa un contador que suma una unidad en cada iteración.'
  },
  {
    id: 23, tema: 3, type: 'multiple',
    question: '¿Qué afirmaciones sobre Break y Continue son correctas? Selecciona todas las opciones correctas.',
    options: [
      'Break abandona el ciclo por completo',
      'Continue pasa directamente a la siguiente iteración',
      'Break y Continue producen exactamente el mismo efecto',
      'Continue detiene todo el algoritmo'
    ],
    answer: [0, 1],
    explanation: 'Break termina el ciclo; Continue solo interrumpe la iteración en curso. No son equivalentes y ninguno de los dos finaliza el programa.'
  },

  // ============================================================
  // Multiple — Nivel 4: Funciones (ids 24-27)
  // ============================================================
  {
    id: 24, tema: 4, type: 'multiple',
    question: '¿Qué ventajas aporta dividir un algoritmo en funciones? Selecciona todas las opciones correctas.',
    options: [
      'Reutilizar el mismo código en varios lugares',
      'Facilitar las pruebas de cada parte por separado',
      'Ocultar los detalles internos de una operación',
      'Hacer obligatorio el uso de variables globales',
      'Garantizar que no existan errores lógicos'
    ],
    answer: [0, 1, 2],
    explanation: 'La modularización mejora reutilización, pruebas y aislamiento, pero no exige globales ni sustituye la revisión de la lógica.'
  },
  {
    id: 25, tema: 4, type: 'multiple',
    question: '¿Qué partes forman una función? Selecciona todas las opciones correctas.',
    options: [
      'La cabecera con el nombre y los parámetros',
      'El cuerpo con las instrucciones de la tarea',
      'La instrucción de retorno, cuando corresponde',
      'Un ciclo Para obligatorio en su interior'
    ],
    answer: [0, 1, 2],
    explanation: 'Toda función tiene cabecera y cuerpo; el retorno existe cuando la función debe entregar un valor. El ciclo no es obligatorio.'
  },
  {
    id: 26, tema: 4, type: 'multiple',
    question: '¿De qué maneras puede una función entregar información al llamador? Selecciona todas las opciones correctas.',
    options: [
      'Retornando un valor',
      'Modificando un parámetro pasado por referencia',
      'Escribiendo en una variable global accesible',
      'Generando un ciclo infinito'
    ],
    answer: [0, 1, 2],
    explanation: 'Retornar es la vía más clara. Las otras dos son efectos secundarios que deben documentarse; un ciclo infinito no entrega información útil.'
  },
  {
    id: 27, tema: 4, type: 'multiple',
    question: '¿Cuáles son errores frecuentes al usar funciones? Selecciona todas las opciones correctas.',
    options: [
      'Olvidar retornar el valor que se esperaba',
      'Invertir el orden de los argumentos en la llamada',
      'Usar una variable local antes de inicializarla',
      'Declarar los parámetros en la cabecera'
    ],
    answer: [0, 1, 2],
    explanation: 'Declarar parámetros en la cabecera es lo correcto. Los otros tres son fallas típicas que producen resultados inesperados.'
  },

  // ============================================================
  // Multiple — Nivel 5: Arreglos (ids 28-31)
  // ============================================================
  {
    id: 28, tema: 5, type: 'multiple',
    question: '¿Qué operaciones son propias de un arreglo unidimensional? Selecciona todas las opciones correctas.',
    options: [
      'Recorrerlo con un ciclo',
      'Buscar un valor determinado',
      'Sumar sus elementos',
      'Transponer sus filas',
      'Calcular su diagonal principal'
    ],
    answer: [0, 1, 2],
    explanation: 'Recorrido, búsqueda y suma son operaciones básicas de un vector. La transposición y las diagonales corresponden a matrices 2D.'
  },
  {
    id: 29, tema: 5, type: 'multiple',
    question: '¿Qué afirmaciones sobre los índices de un arreglo son correctas? Selecciona todas las opciones correctas.',
    options: [
      'Con base 1 el primer elemento es V(1)',
      'Con base 0 el último elemento de tamaño N es V(N-1)',
      'Con base 1 el último elemento de tamaño N es V(N)',
      'Con base 0 el primer elemento es V(1)'
    ],
    answer: [0, 1, 2],
    explanation: 'La convención base 1 va de 1 a N y la base 0 va de 0 a N-1. Confundirlas es la causa más común de errores de índice.'
  },
  {
    id: 30, tema: 5, type: 'multiple',
    question: '¿Qué enunciados sobre la búsqueda son verdaderos? Selecciona todas las opciones correctas.',
    options: [
      'La búsqueda secuencial funciona aunque el arreglo esté desordenado',
      'La búsqueda binaria requiere datos previamente ordenados',
      'Conviene detenerse en cuanto se encuentra el valor',
      'La búsqueda binaria funciona igual sobre datos desordenados'
    ],
    answer: [0, 1, 2],
    explanation: 'La secuencial no impone orden; la binaria sí. Detenerse al encontrar evita comparaciones innecesarias.'
  },
  {
    id: 31, tema: 5, type: 'multiple',
    question: '¿Qué errores aparecen al recorrer arreglos? Selecciona todas las opciones correctas.',
    options: [
      'Iniciar el ciclo en el índice equivocado',
      'Terminar en N-1 cuando se usa base 1',
      'Acceder a una posición fuera del rango válido',
      'Emplear un ciclo Para cuando se conoce el tamaño'
    ],
    answer: [0, 1, 2],
    explanation: 'Usar Para es precisamente lo recomendable si se conoce el tamaño. Los otros tres son errores de índice.'
  },

  // ============================================================
  // Multiple — Nivel 6: Matrices (ids 32-35)
  // ============================================================
  {
    id: 32, tema: 6, type: 'multiple',
    question: '¿Qué formas de referenciar una matriz son válidas? Selecciona todas las opciones correctas.',
    options: [
      'M(i, j), indicando fila y columna',
      'B(f, c), con dos índices',
      'M(i), con un único índice',
      'Una lista enlazada simple de nodos'
    ],
    answer: [0, 1],
    explanation: 'Una matriz se identifica con dos índices. Un solo índice corresponde a un vector y la lista enlazada es otra estructura.'
  },
  {
    id: 33, tema: 6, type: 'multiple',
    question: '¿Qué se puede obtener recorriendo una matriz con ciclos anidados? Selecciona todas las opciones correctas.',
    options: [
      'La suma de todas las celdas',
      'La suma de cada una de las filas',
      'El elemento mayor de la matriz',
      'El número de filas de otra matriz'
    ],
    answer: [0, 1, 2],
    explanation: 'El recorrido con dos niveles permite acumular totales generales y por fila, y comparar para detectar el máximo.'
  },
  {
    id: 34, tema: 6, type: 'multiple',
    question: '¿Qué afirmaciones sobre las diagonales de una matriz cuadrada son correctas? Selecciona todas las opciones correctas.',
    options: [
      'La diagonal principal está dada por M(i, i)',
      'La diagonal secundaria está dada por M(i, n - i + 1)',
      'La diagonal principal está dada por M(i, n - i + 1)',
      'La diagonal secundaria está dada por M(i, i)'
    ],
    answer: [0, 1],
    explanation: 'La principal iguala fila y columna; la secundaria recorre la esquina superior derecha hacia la inferior izquierda.'
  },
  {
    id: 35, tema: 6, type: 'multiple',
    question: '¿Qué se necesita para visitar todas las celdas de una matriz? Selecciona todas las opciones correctas.',
    options: [
      'Dos ciclos anidados',
      'Un ciclo externo que controle las filas',
      'Un ciclo interno que controle las columnas',
      'Un único ciclo simple'
    ],
    answer: [0, 1, 2],
    explanation: 'Cada celda se identifica con el par (fila, columna), por lo que hacen falta dos niveles de repetición para cubrirlas todas.'
  },

  // ============================================================
  // Open — Nivel 3: Ciclos (ids 36-39)
  // ============================================================
  {
    id: 36, tema: 3, type: 'open',
    question: '¿Qué es la variable de control de un ciclo y qué cuidados requiere?',
    answer: 'Es la variable cuyo valor determina si la condición sigue siendo verdadera. Debe inicializarse antes de entrar al ciclo y actualizarse en cada iteración en la dirección que acerca la condición a su fin; si no se actualiza puede generarse un ciclo infinito.',
    rubric: '1 punto por definirla, 1 punto por mencionar la inicialización y 1 punto por la actualización correcta.'
  },
  {
    id: 37, tema: 3, type: 'open',
    question: 'Escribe en pseudocódigo un algoritmo que lea 10 notas y muestre cuántas son mayores o iguales a 6.',
    answer: 'cant <- 0; Para i <- 1 Hasta 10 Hacer: Leer nota; Si nota >= 6 Entonces cant <- cant + 1; Fin Si; Fin Para; Escribir cant.',
    rubric: '1 punto por inicializar el contador, 1 punto por el ciclo de 10 lecturas, 1 punto por la condición y 1 punto por imprimir el resultado.'
  },
  {
    id: 38, tema: 3, type: 'open',
    question: 'Explica en qué se diferencian un ciclo Para y un ciclo Mientras, e indica cuándo conviene cada uno.',
    answer: 'El ciclo Para se usa cuando se conoce de antemano la cantidad de iteraciones, por ejemplo recorrer 10 elementos, y gestiona automáticamente el avance del índice. El Mientras conviene cuando las vueltas dependen de un dato leído, como sumar valores hasta encontrar un centinela.',
    rubric: '1 punto por describir el Para, 1 punto por describir el Mientras y 1 punto por dar un ejemplo de uso adecuado para cada uno.'
  },
  {
    id: 39, tema: 3, type: 'open',
    question: 'Describe cómo funciona un ciclo con valor centinela al leer una lista de edades que termina con -1.',
    answer: 'Se lee la primera edad; mientras sea distinta de -1 se procesa y se lee la siguiente. El -1 se usa solo en la condición: no se cuenta ni se acumula. Así el algoritmo se adapta a cualquier cantidad de datos sin conocerla de antemano.',
    rubric: '1 punto por la lectura inicial, 1 punto por la condición con el centinela, 1 punto por volver a leer dentro del ciclo y 1 punto por no procesar el centinela.'
  },

  // ============================================================
  // Open — Nivel 4: Funciones (ids 40-42)
  // ============================================================
  {
    id: 40, tema: 4, type: 'open',
    question: '¿Qué es una función y qué beneficios aporta al diseño de un algoritmo?',
    answer: 'Es un bloque de instrucciones con nombre que realiza una tarea concreta y puede invocarse varias veces. Sus beneficios son la reutilización de código, la división del problema en partes más pequeñas, la posibilidad de probarlas por separado y la ocultación de detalles internos.',
    rubric: '1 punto por la definición, 1 punto por la reutilización, 1 punto por la modularización y 1 punto por las pruebas o el aislamiento.'
  },
  {
    id: 41, tema: 4, type: 'open',
    question: 'Para la función triplo(n) = n * 3, identifica el parámetro, el argumento en la llamada triplo(4) y el resultado obtenido.',
    answer: 'El parámetro es n, declarado en la cabecera. El argumento es 4, el valor concreto enviado en la llamada. Durante la ejecución n toma el valor 4 y la función retorna 4 * 3 = 12.',
    rubric: '1 punto por identificar el parámetro n, 1 punto por identificar el argumento 4 y 1 punto por el resultado 12.'
  },
  {
    id: 42, tema: 4, type: 'open',
    question: 'Explica qué es la recursión y para qué se necesita un caso base. Ilustra con el cálculo de factorial.',
    answer: 'La recursión ocurre cuando una función se llama a sí misma con un problema más pequeño. El caso base detiene las llamadas: en factorial(0) = 1. Sin él las llamadas continuarían indefinidamente. Así factorial(4) = 4 * factorial(3) = 4 * 3 * 2 * 1 = 24.',
    rubric: '1 punto por definir recursión, 1 punto por explicar el caso base, 1 punto por el ejemplo factorial y 1 punto por el resultado 24.'
  },

  // ============================================================
  // Open — Nivel 5: Arreglos (ids 43-45)
  // ============================================================
  {
    id: 43, tema: 5, type: 'open',
    question: 'Dado V = [4, 9, 2, 6], describe paso a paso cómo hallar el elemento mayor.',
    answer: 'Se inicializa mayor <- V(1) = 4. Se comparan los elementos restantes: 9 supera a 4 y mayor pasa a valer 9; 2 y 6 no superan a 9. Al terminar el recorrido, mayor = 9.',
    rubric: '1 punto por inicializar con el primer elemento, 1 punto por comparar cada elemento restante y 1 punto por actualizar y obtener 9.'
  },
  {
    id: 44, tema: 5, type: 'open',
    question: 'Explica el algoritmo de búsqueda secuencial y qué se hace si el valor buscado no aparece.',
    answer: 'Se recorren las posiciones desde la primera hasta la última comparando cada elemento con el buscado. Al encontrar una coincidencia se guarda la posición y se detiene la búsqueda. Si se agotan todas las comparaciones sin coincidencia, se informa que el dato no está presente.',
    rubric: '1 punto por el recorrido ordenado, 1 punto por la comparación elemento por elemento, 1 punto por detenerse al encontrar y 1 punto por el caso de no encontrarlo.'
  },
  {
    id: 45, tema: 5, type: 'open',
    question: '¿Por qué se necesita una variable temporal para intercambiar dos posiciones de un arreglo? Muestra las tres asignaciones.',
    answer: 'Sin la variable temporal, la primera asignación sobrescribe el valor original y este ya no se puede recuperar. La secuencia correcta es t <- V(i); V(i) <- V(j); V(j) <- t, de modo que ambos valores se conservan.',
    rubric: '1 punto por explicar la pérdida del valor, 1 punto por usar la variable temporal y 1 punto por el orden de las tres asignaciones.'
  },

  // ============================================================
  // Open — Nivel 6: Matrices (ids 46-48)
  // ============================================================
  {
    id: 46, tema: 6, type: 'open',
    question: '¿Qué es una matriz bidimensional y cómo se identifica cada celda?',
    answer: 'Es una colección de datos organizada como una tabla de filas y columnas. Cada celda se identifica con dos índices: M(fila, columna). En una matriz de n filas y m columnas con base 1, la fila va de 1 a n y la columna de 1 a m.',
    rubric: '1 punto por describir filas y columnas, 1 punto por los dos índices y 1 punto por indicar los rangos válidos.'
  },
  {
    id: 47, tema: 6, type: 'open',
    question: 'Explica cómo calcular e imprimir la suma de cada columna de una matriz.',
    answer: 'Se recorre cada columna j con el ciclo externo y se inicializa sumaCol <- 0 al comenzar esa columna. El ciclo interno recorre las filas i y acumula sumaCol <- sumaCol + M(i, j). Al terminar las filas se imprime sumaCol y se reinicia para la columna siguiente.',
    rubric: '1 punto por el ciclo externo de columnas, 1 punto por reiniciar el acumulador y 1 punto por el ciclo interno de filas con el acceso M(i,j).'
  },
  {
    id: 48, tema: 6, type: 'open',
    question: 'Describe cómo obtener el mayor elemento de una matriz y la fila y columna donde se encuentra.',
    answer: 'Se inicializa mayor <- M(1,1), fila <- 1 y col <- 1. Con dos ciclos anidados se recorren todas las celdas y, si M(i,j) > mayor, se actualizan mayor, fila y col. Al final se muestran el valor y sus dos coordenadas.',
    rubric: '1 punto por la inicialización con M(1,1), 1 punto por el recorrido anidado, 1 punto por actualizar valor y posición y 1 punto por mostrar el resultado.'
  },

  // ============================================================
  // Association — Nivel 3: Ciclos (ids 49-51)
  // ============================================================
  {
    id: 49, tema: 3, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: ['Ciclo Para', 'Ciclo Mientras', 'Ciclo Repetir-Hasta', 'Instrucción Break', 'Instrucción Continue'],
    right: [
      'Se ejecuta al menos una vez',
      'Repite un número conocido de veces',
      'Abandona el ciclo por completo',
      'Comprueba la condición antes de cada vuelta',
      'Salta directamente a la siguiente vuelta'
    ],
    answer: [1, 3, 0, 2, 4]
  },
  {
    id: 50, tema: 3, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: [
      'suma <- suma + x',
      'cont <- cont + 1',
      'Mientras x <> 0',
      'Para i <- 1 Hasta 5',
      'Repetir ... Hasta listo'
    ],
    right: [
      'Se ejecuta cinco veces',
      'Acumula un valor en una variable',
      'Cuenta los elementos procesados',
      'El cuerpo se ejecuta al menos una vez',
      'Se repite hasta leer el centinela 0'
    ],
    answer: [1, 2, 4, 0, 3]
  },
  {
    id: 51, tema: 3, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: ['Centinela', 'Acumulador', 'Contador', 'Bandera', 'Variable de control'],
    right: [
      'Guarda un total parcial',
      'Indica el final de los datos',
      'Registra cuántos datos se procesaron',
      'Se actualiza en cada vuelta',
      'Señala si ocurrió un determinado evento'
    ],
    answer: [1, 0, 2, 4, 3]
  },

  // ============================================================
  // Association — Nivel 4: Funciones (ids 52-54)
  // ============================================================
  {
    id: 52, tema: 4, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: ['Parámetro', 'Argumento', 'Retorno', 'Recursión', 'Ámbito'],
    right: [
      'Valor entregado al llamador',
      'La función se llama a sí misma',
      'Variable declarada en la cabecera',
      'Región donde es visible una variable',
      'Valor real enviado en la llamada'
    ],
    answer: [2, 4, 0, 1, 3]
  },
  {
    id: 53, tema: 4, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: ['Caso base', 'Paso recursivo', 'Procedimiento', 'Efecto secundario', 'Variable local'],
    right: [
      'Llamada con datos más pequeños',
      'Función que no devuelve valor',
      'Condición que detiene la recursión',
      'Se declara dentro de la función',
      'Cambia un estado fuera de la función'
    ],
    answer: [2, 0, 1, 4, 3]
  },
  {
    id: 54, tema: 4, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: [
      'f(x) = x + 2 ; f(3)',
      'g(a,b) = a * b ; g(2,4)',
      'h(x) = x - 1 ; h(5)',
      'p(x) = x * x ; p(3)',
      'area(b,a) = b * a ; area(3,4)'
    ],
    right: ['9', '5', '12', '8', '4'],
    answer: [1, 3, 4, 0, 2]
  },

  // ============================================================
  // Association — Nivel 5: Arreglos (ids 55-57)
  // ============================================================
  {
    id: 55, tema: 5, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: ['Arreglo', 'Índice', 'Recorrido', 'Búsqueda secuencial', 'Acumulación'],
    right: [
      'Visitar cada una de las posiciones',
      'Posición de un elemento dentro del arreglo',
      'Colección de datos del mismo tipo',
      'Sumar valores en una variable',
      'Comparar con cada elemento hasta hallarlo'
    ],
    answer: [2, 1, 0, 4, 3]
  },
  {
    id: 56, tema: 5, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: [
      'V(1) de V=[3,8,2,7]',
      'V(4) de V=[3,8,2,7]',
      'Suma de los elementos',
      'Mayor elemento',
      'Cantidad de elementos'
    ],
    right: ['8', '20', '3', '4', '7'],
    answer: [2, 4, 1, 0, 3]
  },
  {
    id: 57, tema: 5, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: [
      'Base 1, tamaño 6',
      'Base 0, tamaño 6',
      'Intercambiar dos elementos',
      'Búsqueda exitosa',
      'Agregar un dato al final'
    ],
    right: [
      'Índices de 0 a 5',
      'Requiere una variable temporal',
      'Índices de 1 a 6',
      'Se detiene al hallar la coincidencia',
      'Se agrega en la última posición'
    ],
    answer: [2, 0, 1, 3, 4]
  },

  // ============================================================
  // Association — Nivel 6: Matrices (ids 58-60)
  // ============================================================
  {
    id: 58, tema: 6, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: ['Matriz', 'Fila', 'Columna', 'Diagonal principal', 'Diagonal secundaria'],
    right: [
      'Elementos con la misma j',
      'M(i, n - i + 1)',
      'Tabla organizada en filas y columnas',
      'Elementos con la misma i',
      'M(i, i)'
    ],
    answer: [2, 3, 0, 4, 1]
  },
  {
    id: 59, tema: 6, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: ['Suma total', 'Suma por filas', 'Diagonal principal', 'Diagonal secundaria', 'Primera columna'],
    right: [
      'Suma de A(i,i)',
      'Suma de A(i,1)',
      'Suma de A(i,j) para toda i y toda j',
      'Suma de A(i,n-i+1)',
      'Para cada i, sumar A(i,j) en todas las j'
    ],
    answer: [2, 4, 0, 3, 1]
  },
  {
    id: 60, tema: 6, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: [
      'Matriz 2 × 4',
      'Matriz cuadrada 3 × 3',
      'A(2,3) en matriz 3 × 4',
      'Recorrido por columnas',
      'Elemento mayor'
    ],
    right: [
      'Tiene 8 elementos',
      'Ciclo externo de columnas e interno de filas',
      'Fila 2, columna 3',
      'Igual número de filas que de columnas',
      'Comparar cada celda con el mejor valor'
    ],
    answer: [0, 3, 2, 1, 4]
  },

  // ============================================================
  // DFD — Ejercicio práctico (id 101). Será la pregunta 20.
  // ============================================================
  // Pregunta 20 — ejercicio práctico DFD (uno de dos juegos, asignado por estudiante).
  // Enunciados tomados de:
  // src/Docs/trimb26/.../Programacion de Juegos/Numero magico.dfd
  // src/Docs/trimb26/.../Programacion de Juegos/Torres de Hanoi.dfd
  // ============================================================
  {
    id: 101, tema: 3, type: 'dfd', variant: 'numero-magico',
    question: 'Juego del número mágico: desarrolla en el editor DFD un algoritmo que genere aleatoriamente un número entero entre 1 y 100 y permita al usuario adivinarlo. El programa debe preguntar por el valor hasta que sea acertado, indicando «Muy grande» o «Muy pequeño» según corresponda, y al final mostrar cuántos intentos empleó.',
    instructions: '1) Generar Numero <- random(100) y disponer un ciclo mientras la condición de acierto sea falsa (bandera sw = 0). 2) Leer cada intento del usuario con «Ingrese un número entre 1 y 100». 3) Si valor = Numero, escribir «Perfecto!, lo adiviné en », intento, « intentos» y terminar. 4) Si valor < Numero, escribir «Muy pequeño»; si valor > Numero, escribir «Muy grande». 5) Incrementar el contador intento en cada lectura. Usa nombres claros para las variables y comenta cada bloque del algoritmo.'
  },
  {
    // Referencia pedagógica: NO se sortea en el parcial (no ejecutable en el editor).
    id: 102, tema: 4, type: 'dfd', variant: 'torres-hanoi',
    question: 'Juego de las Torres de Hanoi: desarrolla en el editor DFD una función recursiva MoverTorre(origen, destino, auxiliar, n) que permita al usuario elegir con cuántos discos desea ver la solución y muestre cada movimiento desde el poste origen hasta el poste destino, usando el poste auxiliar.',
    instructions: '1) Preguntar «¿Con cuantos discos desea usted ver la solución del problema de las torres de Hanoi?» y leer Cuántos. 2) Definir la función MoverTorre(O, D, A, n) con parámetros O = poste origen, D = poste destino, A = poste auxiliar y n = cantidad de discos. 3) Si n > 0: llamar MoverTorre(O, A, D, n-1), escribir «Mover disco de », O, « hasta », D y llamar MoverTorre(A, D, O, n-1). 4) Invocar MoverTorre(1, 3, 2, Cuántos) desde el programa principal. Usa nombres claros para las variables y comenta cada bloque del algoritmo.'
  }
];

// Configuración del examen (20 preguntas: 19 teóricas + 1 práctica DFD).
export const examConfig = {
  title: 'Parcial 2 - Algoritmos',
  duration: 120 * 60,
  maxScore: 20,
  passingScore: 12,
  totalQuestions: 21,
  theoryCount: 19,
  theoryQuestions: 19,
  dfdCount: 1,
  bonusDfdCount: 1,
  dfdVariants: ['numero-magico', 'torres-hanoi'],
  bankSize: 60,
  // Puntajes: teóricas 10 en total (10/19 c/u), Número mágico 10, Hanoi opcional 15.
  scoring: { theoryTotal: 10, theoryEach: 10 / 19, magicPoints: 10, hanoiPoints: 15, maxTotal: 35 },
  distribution: { mc: 6, multiple: 5, open: 4, association: 4 }
};

const THEORY_TYPES = ['mc', 'multiple', 'open', 'association'];

function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function poolOf(type) {
  return questionBank.filter((q) => q.type === type);
}

/**
 * Ejercicio práctico (pregunta 20): siempre «Numero magico», porque es el único
 * de los dos juegos que el editor DFD puede EJECUTAR paso a paso (`random()`,
 * `while`, decisiones). Torres de Hanoi se conserva en el banco como referencia,
 * pero el parser ignora la definición de funciones y el executor no corre
 * llamadas/recursión, por lo que no se entrega en el parcial.
 * El parámetro `seed` se conserva por compatibilidad con la firma pública.
 */
export function getDfdVariant(_seed = '') {
  return 'numero-magico';
}

// Selecciona `count` preguntas de un tipo equilibrando los temas de forma rotativa:
// en cada ronda se toman hasta 2 preguntas por tema. Nunca repite ids porque cada
// tema se baraja por separado y se recorren rangos de índices disjuntos.
function pickBalanced(type, count) {
  if (count <= 0) return [];
  const pool = poolOf(type);
  if (pool.length < count) {
    throw new Error(`No hay suficientes preguntas ${type}: se requieren ${count}, hay ${pool.length}`);
  }

  const temas = shuffle([...new Set(pool.map((q) => q.tema))]);
  const byTema = new Map(temas.map((t) => [t, shuffle(pool.filter((q) => q.tema === t))]));
  const picked = [];
  let round = 0;

  while (picked.length < count) {
    let advanced = false;
    for (const tema of temas) {
      if (picked.length >= count) break;
      const items = byTema.get(tema);
      const from = round * 2;
      const to = Math.min(from + 2, items.length);
      for (let i = from; i < to && picked.length < count; i++) {
        picked.push(items[i]);
        advanced = true;
      }
    }
    if (!advanced) break;
    round++;
  }

  if (picked.length < count) {
    throw new Error(`No hay suficientes preguntas ${type}: se requieren ${count}, hay ${pool.length}`);
  }
  return picked;
}

export function selectRandomQuestions(count = 21) {
  const mandatoryDfd = questionBank.find((q) => q.type === 'dfd' && q.variant === 'numero-magico');
  const bonusDfd = questionBank.find((q) => q.type === 'dfd' && q.variant === 'torres-hanoi');
  if (!mandatoryDfd || !bonusDfd) throw new Error('Faltan los ejercicios DFD en el banco');
  if (count <= 0) return [];

  // 19 teóricas + pregunta 20 (Número mágico, obligatoria) + pregunta 21 (Hanoi, opcional)
  const theoryCount = count - 2;
  if (theoryCount <= 0) return [mandatoryDfd, bonusDfd];

  const base = examConfig.distribution;
  const baseTotal = THEORY_TYPES.reduce((sum, t) => sum + base[t], 0);
  const totalAvailable = THEORY_TYPES.reduce((sum, t) => sum + poolOf(t).length, 0);
  if (theoryCount > totalAvailable) {
    throw new Error(`No hay suficientes preguntas teóricas: se requieren ${theoryCount}, hay ${totalAvailable}`);
  }

  // Distribución proporcional, con ajuste hasta completar exactamente theoryCount.
  const factor = theoryCount / baseTotal;
  const plan = {};
  for (const t of THEORY_TYPES) plan[t] = Math.round(base[t] * factor);

  let diff = theoryCount - THEORY_TYPES.reduce((sum, t) => sum + plan[t], 0);
  const order = shuffle(THEORY_TYPES);
  let i = 0;
  let guard = 0;
  while (diff !== 0 && guard < 1000) {
    const t = order[i % order.length];
    if (diff > 0) {
      if (plan[t] < poolOf(t).length) {
        plan[t]++;
        diff--;
      }
    } else if (plan[t] > 0) {
      plan[t]--;
      diff++;
    }
    i++;
    guard++;
  }
  if (diff !== 0) throw new Error('No es posible distribuir las preguntas solicitadas por tipo');
  for (const t of THEORY_TYPES) {
    if (plan[t] > poolOf(t).length) {
      throw new Error(`No hay suficientes preguntas ${t}: se requieren ${plan[t]}, hay ${poolOf(t).length}`);
    }
  }

  // Orden fijo: mc → multiple → open → association → DFD obligatorio (P20) → DFD opcional (P21).
  const selected = [];
  for (const t of THEORY_TYPES) selected.push(...pickBalanced(t, plan[t]));
  selected.push(mandatoryDfd, bonusDfd);
  return selected;
}

// Estadísticas para verificar el banco: totales por tipo y por tema.
export function getBankStats() {
  const byType = {};
  const byTema = {};
  for (const q of questionBank) {
    byType[q.type] = (byType[q.type] || 0) + 1;
    byTema[q.tema] = (byTema[q.tema] || 0) + 1;
  }
  return { total: questionBank.length, byType, byTema };
}
