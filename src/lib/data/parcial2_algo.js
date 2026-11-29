// Banco de preguntas — Parcial 2 de Algoritmos
// Niveles: 3 = Ciclos | 4 = Funciones | 5 = Arreglos/Vectores | 6 = Matrices 2D
// 40 MC + 25 multiple + 20 open + 15 association + 1 dfd = 101 preguntas.

export const questionBank = [
  // ============================================================
  // MC — Nivel 3: Ciclos (ids 1-10)
  // ============================================================
  {
    id: 1, tema: 3, type: 'mc',
    question: '¿Qué es un ciclo o bucle en algoritmia?',
    options: [
      'Una estructura que repite un bloque de instrucciones mientras se cumpla una condición',
      'Una instrucción que se ejecuta una sola vez y luego termina',
      'Un tipo de variable que almacena varios valores a la vez',
      'Una función que nunca devuelve un resultado'
    ],
    answer: 0,
    explanation: 'El ciclo permite repetir un conjunto de instrucciones sin escribirlas varias veces. La repetición se controla mediante una condición o un número conocido de iteraciones.'
  },
  {
    id: 2, tema: 3, type: 'mc',
    question: 'Si x comienza en 1 y se ejecuta "Mientras x < 5: x <- x + 1", ¿cuántas veces se ejecuta el cuerpo del ciclo?',
    options: ['3 veces', '4 veces', '5 veces', '6 veces'],
    answer: 1,
    explanation: 'El cuerpo se ejecuta con x = 1, 2, 3 y 4 (4 veces). Cuando x llega a 5 la condición x < 5 es falsa y el ciclo termina.'
  },
  {
    id: 3, tema: 3, type: 'mc',
    question: '¿Qué indica un valor centinela en un ciclo que lee datos?',
    options: [
      'Que se ha leído un valor especial que marca el final de los datos',
      'Que el contador debe llegar obligatoriamente a 100',
      'Que el acumulador debe reiniciarse en cero',
      'Que el número de iteraciones debe ser par'
    ],
    answer: 0,
    explanation: 'El centinela es un valor convenido (por ejemplo 0 o -1) que no forma parte de los datos y se usa para saber cuándo detener la lectura.'
  },
  {
    id: 4, tema: 3, type: 'mc',
    question: '¿Cuál es la diferencia principal entre un ciclo Mientras (while) y uno Repetir-Hasta (do-while)?',
    options: [
      'El Repetir-Hasta ejecuta el cuerpo al menos una vez antes de evaluar la condición',
      'El Mientras siempre ejecuta el cuerpo al menos una vez',
      'Ambos son exactamente equivalentes en cualquier situación',
      'El Repetir-Hasta solo se puede usar con arreglos'
    ],
    answer: 0,
    explanation: 'En el while la condición se evalúa antes de entrar, por lo que el cuerpo puede no ejecutarse. En el do-while la condición se evalúa al final, garantizando al menos una ejecución.'
  },
  {
    id: 5, tema: 3, type: 'mc',
    question: 'En un ciclo "Para i <- 1 Hasta 10", ¿cuál es el valor de i en la última iteración?',
    options: ['9', '10', '11', '0'],
    answer: 1,
    explanation: 'El ciclo Para recorre los valores desde 1 hasta 10 inclusive; por tanto la última iteración corresponde a i = 10.'
  },
  {
    id: 6, tema: 3, type: 'mc',
    question: '¿Qué es un acumulador en un algoritmo?',
    options: [
      'Una variable que guarda una suma o resultado que se actualiza en cada iteración',
      'Una variable que cuenta únicamente el número de vueltas',
      'Una constante que no cambia durante la ejecución',
      'Una matriz de dos dimensiones'
    ],
    answer: 0,
    explanation: 'El acumulador sigue el patrón acum <- acum + dato. Parte de un valor inicial (normalmente 0) y va guardando el resultado parcial de cada iteración.'
  },
  {
    id: 7, tema: 3, type: 'mc',
    question: '¿Qué instrucción permite abandonar anticipadamente un ciclo?',
    options: ['Romper / Break', 'Continuar / Continue', 'Leer / Input', 'Escribir / Print'],
    answer: 0,
    explanation: 'Break sale del ciclo por completo. Continue, en cambio, solo salta el resto de la iteración actual y pasa a la siguiente.'
  },
  {
    id: 8, tema: 3, type: 'mc',
    question: 'Si suma <- 0 y se ejecuta "Para i <- 1 Hasta 4: suma <- suma + i", ¿cuál es el valor final de suma?',
    options: ['6', '8', '10', '12'],
    answer: 2,
    explanation: 'Se suma 1 + 2 + 3 + 4 = 10. El acumulador empieza en 0 y en cada vuelta incorpora el valor de i.'
  },
  {
    id: 9, tema: 3, type: 'mc',
    question: '¿Qué ocurre si la condición de un ciclo Mientras es siempre verdadera y la variable de control nunca se modifica?',
    options: [
      'Se produce un ciclo infinito',
      'El ciclo se ejecuta exactamente una vez',
      'El algoritmo termina con un error de sintaxis',
      'La variable se reinicia automáticamente'
    ],
    answer: 0,
    explanation: 'Si la condición nunca se vuelve falsa, el programa queda atrapado repitiendo el cuerpo: es un ciclo infinito. Se evita actualizando la variable de control dentro del ciclo.'
  },
  {
    id: 10, tema: 3, type: 'mc',
    question: '¿Cuál es la estructura correcta para sumar números hasta leer 0 como centinela?',
    options: [
      'Leer x; Mientras x <> 0 Hacer: suma <- suma + x; Leer x; Fin Mientras',
      'Mientras x <> 0 Hacer: Leer x; suma <- suma + x; Fin Mientras',
      'Leer x; Mientras x = 0 Hacer: suma <- suma + x; Leer x; Fin Mientras',
      'Para i <- 1 Hasta 0 Hacer: Leer x; suma <- suma + x; Fin Para'
    ],
    answer: 0,
    explanation: 'Primero se lee un valor antes de entrar al ciclo y al final de cada iteración se lee el siguiente. Así el centinela se usa solo en la condición y nunca se suma.'
  },

  // ============================================================
  // MC — Nivel 4: Funciones (ids 11-20)
  // ============================================================
  {
    id: 11, tema: 4, type: 'mc',
    question: '¿Qué es un parámetro formal de una función?',
    options: [
      'La variable declarada en la cabecera que recibe el valor enviado por el llamador',
      'El valor que la función entrega al terminar',
      'El nombre asignado a la función',
      'Una variable global obligatoria'
    ],
    answer: 0,
    explanation: 'El parámetro formal se declara junto al nombre de la función y actúa como una variable local que toma el valor del argumento en cada llamada.'
  },
  {
    id: 12, tema: 4, type: 'mc',
    question: '¿Cuál es la diferencia entre un parámetro y un argumento?',
    options: [
      'El parámetro se declara en la función; el argumento es el valor real pasado en la llamada',
      'Ambos términos significan siempre lo mismo',
      'El argumento se declara en la cabecera y el parámetro se pasa en la llamada',
      'El parámetro es el resultado devuelto por la función'
    ],
    answer: 0,
    explanation: 'En "area(3, 4)", los valores 3 y 4 son argumentos; las variables "base" y "altura" declaradas en la función son los parámetros.'
  },
  {
    id: 13, tema: 4, type: 'mc',
    question: '¿Qué sucede con una función que ejecuta acciones pero no incluye una instrucción Retornar?',
    options: [
      'Realiza su acción y no entrega un valor al llamador',
      'Devuelve 0 automáticamente en todos los lenguajes',
      'Produce un error de compilación siempre',
      'Devuelve el último valor calculado en su cuerpo'
    ],
    answer: 0,
    explanation: 'Ese tipo de función se comporta como un procedimiento: se llama por sus efectos (por ejemplo imprimir o modificar datos) y no por un valor de retorno.'
  },
  {
    id: 14, tema: 4, type: 'mc',
    question: 'Si f(x) = x * 2, ¿cuánto vale f(3) + f(4)?',
    options: ['12', '14', '7', '24'],
    answer: 1,
    explanation: 'f(3) = 6 y f(4) = 8; por tanto 6 + 8 = 14. Cada llamada evalúa la función con un argumento distinto.'
  },
  {
    id: 15, tema: 4, type: 'mc',
    question: '¿Qué es la recursión en algoritmia?',
    options: [
      'Una función que se llama a sí misma con datos cada vez más simples',
      'Un ciclo Para dentro de otro ciclo Para',
      'Una variable que se modifica dentro de un ciclo',
      'Un arreglo que se ordena de menor a mayor'
    ],
    answer: 0,
    explanation: 'La recursión resuelve un problema dividiéndolo en subproblemas del mismo tipo, usando llamadas a la propia función hasta llegar a un caso base.'
  },
  {
    id: 16, tema: 4, type: 'mc',
    question: '¿Qué es el caso base en una función recursiva?',
    options: [
      'La condición que detiene las llamadas recursivas',
      'El primer parámetro de la función',
      'El valor que se retorna por defecto en cualquier función',
      'La cantidad máxima de parámetros permitidos'
    ],
    answer: 0,
    explanation: 'Sin caso base la recursión nunca termina. El caso base resuelve directamente la instancia más pequeña del problema.'
  },
  {
    id: 17, tema: 4, type: 'mc',
    question: '¿Cuál es el alcance de una variable local declarada dentro de una función?',
    options: [
      'Solo es visible dentro de esa función',
      'Es visible en todo el programa sin excepción',
      'Solo es visible dentro del ciclo que la contiene',
      'Solo es visible desde otra función diferente'
    ],
    answer: 0,
    explanation: 'La variable local se crea cuando se llama a la función y se destruye al terminar; por eso dos funciones pueden usar el mismo nombre sin conflictos.'
  },
  {
    id: 18, tema: 4, type: 'mc',
    question: '¿Cuál es la principal ventaja de dividir un problema en funciones?',
    options: [
      'Permite reutilizar código y hace cada parte más fácil de entender',
      'Hace que el programa sea necesariamente más largo',
      'Elimina por completo la necesidad de usar variables',
      'Evita tener que emplear ciclos'
    ],
    answer: 0,
    explanation: 'La modularización mejora la legibilidad, facilita las pruebas de cada parte y permite llamar la misma función desde muchos lugares.'
  },
  {
    id: 19, tema: 4, type: 'mc',
    question: '¿Qué es un efecto secundario en una función?',
    options: [
      'Modificar un estado externo, como una variable global, además de calcular un resultado',
      'Retornar más de un valor',
      'Recibir parámetros en la cabecera',
      'Tener un caso base en la recursión'
    ],
    answer: 0,
    explanation: 'Un efecto secundario es cualquier cambio observable fuera de la función (escribir en pantalla, modificar una variable global, alterar un archivo). Conviene documentarlo.'
  },
  {
    id: 20, tema: 4, type: 'mc',
    question: 'Si F(a, b) = a + b y G(x) = x * 2, ¿cuánto vale G(F(2, 3))?',
    options: ['7', '10', '8', '5'],
    answer: 1,
    explanation: 'Primero F(2, 3) = 5; luego G(5) = 10. La composición evalúa la función interna antes de usar su resultado como argumento de la externa.'
  },

  // ============================================================
  // MC — Nivel 5: Arreglos / Vectores (ids 21-30)
  // ============================================================
  {
    id: 21, tema: 5, type: 'mc',
    question: 'En pseudocódigo tipo DFD, ¿cómo se accede al elemento de posición i del arreglo A?',
    options: ['A(i)', 'A[i]', 'A{i}', 'i(A)'],
    answer: 0,
    explanation: 'DFD utiliza paréntesis: A(i). En lenguajes como JavaScript o C se usan corchetes: A[i]. En ambos casos i es el índice.'
  },
  {
    id: 22, tema: 5, type: 'mc',
    question: 'Un arreglo de N elementos con índice base 1, ¿qué rango de índices válidos tiene?',
    options: ['De 1 a N', 'De 0 a N', 'De 1 a N - 1', 'De 0 a N - 1'],
    answer: 0,
    explanation: 'Con base 1 el primero es A(1) y el último es A(N). Con base 0, en cambio, los índices irían de 0 a N - 1.'
  },
  {
    id: 23, tema: 5, type: 'mc',
    question: '¿Qué significa recorrer un arreglo?',
    options: [
      'Visitar cada uno de sus elementos, normalmente con un ciclo desde el primer hasta el último índice',
      'Borrar todos sus elementos',
      'Cambiar el tipo de dato de cada elemento',
      'Crear una copia exacta del arreglo'
    ],
    answer: 0,
    explanation: 'El recorrido es la operación base para sumar, buscar, contar o encontrar el mayor: se usa un ciclo Para desde 1 hasta N (o desde 0 hasta N-1).'
  },
  {
    id: 24, tema: 5, type: 'mc',
    question: 'Dado el arreglo A = [4, 7, 2, 9], ¿cuál es su elemento mayor?',
    options: ['4', '7', '2', '9'],
    answer: 3,
    explanation: 'Comparando los cuatro valores, el mayor es 9, que ocupa la cuarta posición del arreglo.'
  },
  {
    id: 25, tema: 5, type: 'mc',
    question: 'Si A = [3, 5, 8] y s <- 0, ¿cuál es el valor de s tras ejecutar "Para i <- 1 Hasta 3: s <- s + A(i)"?',
    options: ['13', '15', '16', '8'],
    answer: 2,
    explanation: 's = 0 + 3 + 5 + 8 = 16. El acumulador va incorporando cada elemento del arreglo en una vuelta del ciclo.'
  },
  {
    id: 26, tema: 5, type: 'mc',
    question: '¿Qué es una búsqueda secuencial en un arreglo?',
    options: [
      'Comparar el valor buscado con cada elemento desde el inicio hasta encontrarlo o agotar el arreglo',
      'Dividir el arreglo por la mitad en cada paso sin importar el orden',
      'Ordenar el arreglo antes de mirar el último elemento',
      'Restar todos los elementos para obtener el buscado'
    ],
    answer: 0,
    explanation: 'La búsqueda secuencial no requiere que el arreglo esté ordenado: recorre las posiciones en orden y se detiene al encontrar una coincidencia.'
  },
  {
    id: 27, tema: 5, type: 'mc',
    question: 'En una búsqueda secuencial, ¿qué indica que el valor buscado no está en el arreglo?',
    options: [
      'Haber recorrido todas las posiciones sin encontrar coincidencia',
      'Encontrar el primer elemento del arreglo',
      'Que el arreglo esté ordenado de mayor a menor',
      'Que el índice recorrido sea par'
    ],
    answer: 0,
    explanation: 'Solo se puede afirmar que el dato no existe después de compararlo con todos los elementos del arreglo.'
  },
  {
    id: 28, tema: 5, type: 'mc',
    question: '¿Qué ocurre al acceder a A(0) en un arreglo de tamaño 5 con índice base 1?',
    options: [
      'Se accede a una posición fuera del rango válido: es un error lógico',
      'Se obtiene el primer elemento',
      'Se obtiene el último elemento',
      'El arreglo se amplía automáticamente'
    ],
    answer: 0,
    explanation: 'Con base 1, los índices válidos son 1, 2, 3, 4 y 5. A(0) está fuera de ese rango y puede producir un error o un dato inesperado.'
  },
  {
    id: 29, tema: 5, type: 'mc',
    question: '¿Cuál es la diferencia entre un arreglo y una variable simple?',
    options: [
      'El arreglo almacena varios valores bajo un mismo nombre y se accede a ellos por índice',
      'La variable simple puede almacenar miles de valores',
      'El arreglo no permite guardar números',
      'No existe ninguna diferencia'
    ],
    answer: 0,
    explanation: 'Una variable simple guarda un único dato; un arreglo guarda una colección de datos del mismo tipo y los distingue mediante índices.'
  },
  {
    id: 30, tema: 5, type: 'mc',
    question: '¿Cuál es la forma correcta de intercambiar los valores de A(i) y A(j)?',
    options: [
      't <- A(i); A(i) <- A(j); A(j) <- t',
      'A(i) <- A(j); A(j) <- A(i)',
      'A(j) <- A(i); A(i) <- A(j)',
      'A(i) <- A(i) + A(j); A(j) <- A(i) - A(j)'
    ],
    answer: 0,
    explanation: 'Se necesita una variable temporal que guarde A(i) antes de sobrescribirlo. Sin ella, el valor original se pierde y ambas posiciones quedan iguales.'
  },

  // ============================================================
  // MC — Nivel 6: Matrices 2D (ids 31-40)
  // ============================================================
  {
    id: 31, tema: 6, type: 'mc',
    question: '¿Qué es una matriz bidimensional?',
    options: [
      'Una tabla de filas y columnas cuyos elementos se acceden con dos índices',
      'Una lista de un solo índice',
      'Una función con dos parámetros',
      'Un ciclo con dos condiciones'
    ],
    answer: 0,
    explanation: 'Una matriz se indexa como A(fila, columna). Es la estructura natural para representar tablas, tableros y datos organizados en dos dimensiones.'
  },
  {
    id: 32, tema: 6, type: 'mc',
    question: 'En una matriz A de 3 filas y 4 columnas con índices base 1, ¿cuál es el último índice de columna válido?',
    options: ['3', '4', '5', '12'],
    answer: 1,
    explanation: 'La columna va de 1 a 4. El número 12 es la cantidad total de elementos (3 × 4), no un índice.'
  },
  {
    id: 33, tema: 6, type: 'mc',
    question: '¿Cuántos elementos tiene una matriz de 5 filas y 6 columnas?',
    options: ['11', '24', '30', '36'],
    answer: 2,
    explanation: 'El total de elementos es filas × columnas = 5 × 6 = 30. La suma 5 + 6 = 11 sería incorrecta.'
  },
  {
    id: 34, tema: 6, type: 'mc',
    question: '¿Cómo se recorre una matriz fila por fila?',
    options: [
      'Con dos ciclos anidados: el externo recorre filas y el interno recorre columnas',
      'Con un único ciclo Para de 1 hasta el total de elementos',
      'Con un ciclo Mientras que solo aumenta la columna',
      'Ordenando primero cada fila'
    ],
    answer: 0,
    explanation: 'Para cada fila i se ejecuta un ciclo interno que va con j desde 1 hasta el número de columnas, visitando A(i, j).'
  },
  {
    id: 35, tema: 6, type: 'mc',
    question: 'En una matriz cuadrada A de orden n, ¿qué posiciones forman la diagonal principal?',
    options: ['A(i, i) para i = 1..n', 'A(i, n - i + 1)', 'A(1, j) para j = 1..n', 'A(i, 1)'],
    answer: 0,
    explanation: 'La diagonal principal tiene igual índice de fila y de columna. La expresión A(i, n-i+1) corresponde a la diagonal secundaria.'
  },
  {
    id: 36, tema: 6, type: 'mc',
    question: 'En una matriz cuadrada de orden 4, ¿qué posición de la fila 2 pertenece a la diagonal secundaria?',
    options: ['A(2, 2)', 'A(2, 3)', 'A(3, 2)', 'A(2, 4)'],
    answer: 1,
    explanation: 'La diagonal secundaria es A(i, n - i + 1). Con i = 2 y n = 4: columna = 4 - 2 + 1 = 3, es decir A(2, 3).'
  },
  {
    id: 37, tema: 6, type: 'mc',
    question: '¿Qué calcula este algoritmo sobre una matriz A de 3 × 3? "suma <- 0; Para i <- 1 Hasta 3: Para j <- 1 Hasta 3: suma <- suma + A(i,j)"',
    options: [
      'La suma de todos los elementos de A',
      'La suma de la diagonal principal',
      'La suma de la primera fila',
      'El mayor elemento de A'
    ],
    answer: 0,
    explanation: 'Los dos ciclos anidados combinan todas las parejas (i, j), por lo que visitan cada celda exactamente una vez.'
  },
  {
    id: 38, tema: 6, type: 'mc',
    question: '¿Qué calcula "suma <- 0; Para i <- 1 Hasta n: suma <- suma + A(i,1)"?',
    options: [
      'La suma de la primera columna de A',
      'La suma de la primera fila de A',
      'La suma de la diagonal principal',
      'El promedio de toda la matriz'
    ],
    answer: 0,
    explanation: 'El índice de columna se mantiene fijo en 1 mientras la fila varía: se recorre la primera columna de arriba abajo.'
  },
  {
    id: 39, tema: 6, type: 'mc',
    question: '¿Qué es una matriz cuadrada?',
    options: [
      'Una matriz con el mismo número de filas que de columnas',
      'Una matriz con una sola fila',
      'Una matriz cuyos elementos son todos pares',
      'Una matriz que no se puede recorrer'
    ],
    answer: 0,
    explanation: 'En una matriz cuadrada de orden n hay n filas y n columnas, por lo que tiene sentido hablar de diagonales principal y secundaria.'
  },
  {
    id: 40, tema: 6, type: 'mc',
    question: '¿Cuántas visitas realiza un recorrido completo de una matriz de n filas y m columnas?',
    options: ['n + m', 'n × m', 'n²', '2n'],
    answer: 1,
    explanation: 'El ciclo externo se ejecuta n veces y el interno m veces por cada fila: en total n × m visitas, una por cada celda.'
  },

  // ============================================================
  // Multiple — Nivel 3: Ciclos (ids 41-47)
  // ============================================================
  {
    id: 41, tema: 3, type: 'multiple',
    question: '¿Cuáles son elementos característicos de un ciclo bien diseñado? Selecciona todas las opciones que correspondan.',
    options: [
      'Una condición de control',
      'La inicialización de la variable de control',
      'La actualización de la variable de control en cada iteración',
      'Una variable global obligatoria',
      'Una matriz de dos dimensiones'
    ],
    answer: [0, 1, 2],
    explanation: 'Todo ciclo necesita una condición, un estado inicial y una actualización que acerque la condición a su fin. Ni las variables globales ni las matrices son obligatorias.'
  },
  {
    id: 42, tema: 3, type: 'multiple',
    question: '¿Cuáles de estas estructuras son ciclos? Selecciona todas las opciones que correspondan.',
    options: ['Mientras (while)', 'Para (for)', 'Repetir-Hasta (do-while)', 'Según (switch)', 'Retornar (return)'],
    answer: [0, 1, 2],
    explanation: 'Mientras, Para y Repetir-Hasta repiten instrucciones. Según es una estructura de selección múltiple y Retornar sale de una función.'
  },
  {
    id: 43, tema: 3, type: 'multiple',
    question: '¿Qué situaciones pueden provocar un ciclo infinito? Selecciona todas las opciones que correspondan.',
    options: [
      'Olvidar actualizar la variable de control',
      'Usar una condición que nunca cambia de valor',
      'Actualizar la variable en dirección contraria a la condición (por ejemplo sumar cuando se requiere restar)',
      'Inicializar el contador antes de entrar al ciclo',
      'Emplear un acumulador'
    ],
    answer: [0, 1, 2],
    explanation: 'Inicializar antes del ciclo y usar acumuladores son prácticas correctas; el problema aparece cuando la condición nunca puede volverse falsa.'
  },
  {
    id: 44, tema: 3, type: 'multiple',
    question: '¿Para qué se utiliza habitualmente un acumulador? Selecciona todas las opciones que correspondan.',
    options: [
      'Sumar una serie de números leídos',
      'Calcular el total de ventas de una jornada',
      'Contar cuántas vueltas da el ciclo',
      'Guardar la suma de los elementos de un arreglo'
    ],
    answer: [0, 1, 3],
    explanation: 'El acumulador guarda sumas o totales. Contar vueltas es tarea de un contador (cnt <- cnt + 1), no de un acumulador de valores.'
  },
  {
    id: 45, tema: 3, type: 'multiple',
    question: '¿Qué afirmaciones sobre Break y Continue son correctas? Selecciona todas las opciones que correspondan.',
    options: [
      'Break termina el ciclo y continúa con la instrucción siguiente',
      'Continue salta al resto de la iteración actual y pasa a la siguiente',
      'Break y Continue producen exactamente el mismo efecto',
      'Continue finaliza todo el programa'
    ],
    answer: [0, 1],
    explanation: 'Break abandona el ciclo; Continue solo interrumpe la iteración en curso. No son equivalentes y no detienen el programa.'
  },
  {
    id: 46, tema: 3, type: 'multiple',
    question: '¿Qué enunciados sobre el ciclo centinela son verdaderos? Selecciona todas las opciones que correspondan.',
    options: [
      'El valor centinela se lee antes de entrar al ciclo',
      'El centinela se compara en la condición para decidir si se continúa',
      'Se vuelve a leer un valor al final de cada iteración',
      'El centinela siempre debe ser el número 0',
      'El centinela se suma al acumulador'
    ],
    answer: [0, 1, 2],
    explanation: 'El centinela puede ser cualquier valor convenido (-1, 999, una cadena) y jamás se procesa como dato, por lo que no se acumula.'
  },
  {
    id: 47, tema: 3, type: 'multiple',
    question: '¿Qué se debe verificar para que un ciclo "Para i <- 1 Hasta N" se comporte correctamente? Selecciona todas las opciones que correspondan.',
    options: [
      'Que N esté definido antes de iniciar el ciclo',
      'Que i avance de uno en uno en cada vuelta',
      'Que i se reinicie a 1 dentro del cuerpo en cada vuelta',
      'Que el cuerpo modifique N en cada iteración'
    ],
    answer: [0, 1],
    explanation: 'El ciclo Para conoce sus límites de antemano y gestiona automáticamente el incremento de i. Reiniciar i dentro del cuerpo generaría un ciclo infinito.'
  },

  // ============================================================
  // Multiple — Nivel 4: Funciones (ids 48-53)
  // ============================================================
  {
    id: 48, tema: 4, type: 'multiple',
    question: '¿Qué afirmaciones sobre parámetros y argumentos son correctas? Selecciona todas las opciones que correspondan.',
    options: [
      'Los parámetros se declaran en la cabecera de la función',
      'Los argumentos son los valores concretos enviados en la llamada',
      'Los argumentos se declaran en la cabecera de la función',
      'Los parámetros son siempre variables globales'
    ],
    answer: [0, 1],
    explanation: 'La cabecera define los parámetros; la llamada proporciona los argumentos. Los parámetros son locales a la función.'
  },
  {
    id: 49, tema: 4, type: 'multiple',
    question: '¿Cuáles son ventajas de usar funciones? Selecciona todas las opciones que correspondan.',
    options: [
      'Permiten reutilizar el mismo código en distintos lugares',
      'Dividen un problema grande en partes manejables',
      'Permiten ocultar los detalles internos de una operación',
      'Obligan a declarar todas las variables como globales',
      'Eliminan automáticamente los errores lógicos'
    ],
    answer: [0, 1, 2],
    explanation: 'La modularización favorece la reutilización, la legibilidad y el aislamiento, pero no sustituye la revisión lógica ni exige variables globales.'
  },
  {
    id: 50, tema: 4, type: 'multiple',
    question: '¿Qué debe tener una función recursiva correctamente definida? Selecciona todas las opciones que correspondan.',
    options: [
      'Un caso base que detenga la recursion',
      'Una llamada a sí misma con valores que se acerquen al caso base',
      'Un ciclo Para obligatorio en su cuerpo',
      'Una variable global acumuladora obligatoria'
    ],
    answer: [0, 1],
    explanation: 'La recursión se controla con el caso base y con una llamada que reduce el problema. Ni se requiere un ciclo ni una variable global.'
  },
  {
    id: 51, tema: 4, type: 'multiple',
    question: '¿De qué formas puede una función comunicar información al llamador? Selecciona todas las opciones que correspondan.',
    options: [
      'Mediante la instrucción Retornar (return) de un valor',
      'Modificando un parámetro pasado por referencia',
      'Escribiendo en una variable global accesible',
      'Mediante un ciclo infinito'
    ],
    answer: [0, 1, 2],
    explanation: 'Retornar es la forma habitual y más clara; las otras dos son efectos secundarios que deben usarse con cuidado y documentarse.'
  },
  {
    id: 52, tema: 4, type: 'multiple',
    question: '¿Qué afirmaciones sobre el alcance (scope) de variables son correctas? Selecciona todas las opciones que correspondan.',
    options: [
      'Una variable local solo existe dentro de la función donde se declara',
      'Una variable global puede ser visible desde varias funciones',
      'Una variable local es visible en todo el programa',
      'Dos funciones pueden usar el mismo nombre para variables locales sin conflicto'
    ],
    answer: [0, 1, 3],
    explanation: 'Las variables locales están aisladas unas de otras; las globales, en cambio, pueden ser accedidas desde múltiples funciones.'
  },
  {
    id: 53, tema: 4, type: 'multiple',
    question: '¿Qué errores son frecuentes al trabajar con funciones? Selecciona todas las opciones que correspondan.',
    options: [
      'Olvidar Retornar un valor cuando la función debe entregarlo',
      'Pasar los argumentos en un orden distinto al de los parámetros',
      'Usar una variable local antes de inicializarla',
      'Declarar los parámetros en la cabecera de la función'
    ],
    answer: [0, 1, 2],
    explanation: 'Declarar parámetros en la cabecera es la práctica correcta; los otros tres son fallas típicas que producen resultados inesperados.'
  },

  // ============================================================
  // Multiple — Nivel 5: Arreglos (ids 54-59)
  // ============================================================
  {
    id: 54, tema: 5, type: 'multiple',
    question: '¿Qué operaciones son típicas sobre arreglos unidimensionales? Selecciona todas las opciones que correspondan.',
    options: [
      'Recorrer sus elementos',
      'Buscar un valor determinado',
      'Sumar o acumular sus elementos',
      'Transponer una matriz',
      'Calcular la diagonal principal'
    ],
    answer: [0, 1, 2],
    explanation: 'Recorrido, búsqueda y acumulación son operaciones básicas de un vector. La transposición y las diagonales pertenecen a matrices 2D.'
  },
  {
    id: 55, tema: 5, type: 'multiple',
    question: '¿Qué enunciados sobre los índices de un arreglo son correctos? Selecciona todas las opciones que correspondan.',
    options: [
      'Con base 1, el primer elemento es A(1)',
      'Con base 0, el último elemento de un arreglo de tamaño N es A(N-1)',
      'Con base 1, el último elemento es A(N-1)',
      'Los índices siempre deben ser negativos'
    ],
    answer: [0, 1],
    explanation: 'Con base 1 el rango es 1..N; con base 0 es 0..N-1. Confundir ambas convenciones es la causa más común de errores de índice.'
  },
  {
    id: 56, tema: 5, type: 'multiple',
    question: '¿Qué se necesita para intercambiar correctamente dos elementos de un arreglo? Selecciona todas las opciones que correspondan.',
    options: [
      'Una variable temporal que guarde uno de los valores',
      'Asignar el segundo valor a la primera posición y luego el valor guardado a la segunda',
      'Sumar ambos valores sin guardar nada',
      'Crear obligatoriamente un arreglo nuevo de mayor tamaño'
    ],
    answer: [0, 1],
    explanation: 'El intercambio necesita un espacio temporal. Sin él, la primera asignación destruye el valor original y no se puede recuperar.'
  },
  {
    id: 57, tema: 5, type: 'multiple',
    question: '¿Cuáles son formas válidas de buscar un valor en un arreglo? Selecciona todas las opciones que correspondan.',
    options: [
      'Búsqueda secuencial recorriendo desde el inicio',
      'Búsqueda binaria, que requiere un arreglo ordenado',
      'Detenerse en cuanto se encuentra la coincidencia',
      'Búsqueda binaria sobre datos desordenados sin ordenarlos primero'
    ],
    answer: [0, 1, 2],
    explanation: 'La búsqueda secuencial funciona siempre; la binaria exige orden. Detenerse al encontrar evita trabajo innecesario.'
  },
  {
    id: 58, tema: 5, type: 'multiple',
    question: '¿Qué errores son comunes al recorrer arreglos? Selecciona todas las opciones que correspondan.',
    options: [
      'Comenzar el ciclo en el índice equivocado',
      'Terminar en N-1 cuando se usa base 1 y perder el último elemento',
      'Acceder a un índice fuera del rango permitido',
      'Utilizar un ciclo Para para el recorrido'
    ],
    answer: [0, 1, 2],
    explanation: 'Usar un ciclo Para es precisamente lo recomendable cuando se conoce el tamaño. Los otros tres son errores de índice.'
  },
  {
    id: 59, tema: 5, type: 'multiple',
    question: '¿Qué afirmaciones sobre los arreglos son verdaderas? Selecciona todas las opciones que correspondan.',
    options: [
      'Sus elementos suelen ser del mismo tipo de dato',
      'Se accede a cada elemento mediante un índice',
      'Cambian de tamaño automáticamente en todos los lenguajes',
      'No pueden ser recorridos mediante ciclos'
    ],
    answer: [0, 1],
    explanation: 'Un arreglo agrupa datos homogéneos bajo un mismo nombre. El redimensionamiento depende del lenguaje y el recorrido con ciclos es estándar.'
  },

  // ============================================================
  // Multiple — Nivel 6: Matrices (ids 60-65)
  // ============================================================
  {
    id: 60, tema: 6, type: 'multiple',
    question: '¿Cuáles de estas son formas de referenciar elementos de una matriz? Selecciona todas las opciones que correspondan.',
    options: [
      'A(i, j), donde i es la fila y j la columna',
      'Una tabla organizada en N filas y M columnas',
      'A(i) con un único índice',
      'Una lista enlazada simple'
    ],
    answer: [0, 1],
    explanation: 'Una matriz necesita dos índices: fila y columna. Un solo índice corresponde a un vector y la lista enlazada es otra estructura distinta.'
  },
  {
    id: 61, tema: 6, type: 'multiple',
    question: '¿Qué se puede calcular recorriendo una matriz? Selecciona todas las opciones que correspondan.',
    options: [
      'La suma de todos sus elementos',
      'La suma de cada una de sus filas',
      'El elemento mayor de la matriz',
      'El número de columnas de una matriz diferente'
    ],
    answer: [0, 1, 2],
    explanation: 'Un recorrido con ciclos anidados permite acumular totales generales, totales por fila y comparar para hallar el máximo.'
  },
  {
    id: 62, tema: 6, type: 'multiple',
    question: '¿Qué afirmaciones sobre las diagonales de una matriz cuadrada son correctas? Selecciona todas las opciones que correspondan.',
    options: [
      'La diagonal principal está formada por A(i, i)',
      'La diagonal secundaria está formada por A(i, n-i+1) en una matriz de orden n',
      'La diagonal principal está formada por A(i, n-i+1)',
      'La diagonal secundaria está formada por A(i, i)'
    ],
    answer: [0, 1],
    explanation: 'La principal iguala fila y columna; la secundaria recorre la esquina superior derecha hacia la inferior izquierda.'
  },
  {
    id: 63, tema: 6, type: 'multiple',
    question: '¿Qué enunciados sobre el recorrido de matrices son correctos? Selecciona todas las opciones que correspondan.',
    options: [
      'Se suelen emplear dos ciclos anidados',
      'El ciclo externo normalmente controla las filas',
      'El ciclo interno normalmente controla las columnas',
      'Un único ciclo visita todos los elementos de la matriz'
    ],
    answer: [0, 1, 2],
    explanation: 'Cada celda se identifica con un par (fila, columna), por lo que hacen falta dos niveles de repetición para visitarlas todas.'
  },
  {
    id: 64, tema: 6, type: 'multiple',
    question: '¿Qué algoritmos requieren ciclos anidados sobre una matriz? Selecciona todas las opciones que correspondan.',
    options: [
      'Sumar todos los elementos de la matriz',
      'Calcular la suma de cada fila',
      'Multiplicar dos matrices cuadradas',
      'Contar los elementos de un vector unidimensional'
    ],
    answer: [0, 1, 2],
    explanation: 'Sumar, totalizar filas y multiplicar matrices necesitan recorrer combinaciones de filas y columnas; un vector usa un solo ciclo.'
  },
  {
    id: 65, tema: 6, type: 'multiple',
    question: '¿Qué debe controlarse para no salirse de los límites de una matriz? Selecciona todas las opciones que correspondan.',
    options: [
      'Que el índice de fila esté entre 1 y el número de filas',
      'Que el índice de columna esté entre 1 y el número de columnas',
      'Que la fila siempre sea igual al número de columnas',
      'Que los ciclos terminen en n + 1'
    ],
    answer: [0, 1],
    explanation: 'Cada dimensión tiene su propio límite. Terminar en n + 1 o igualar filas y columnas son ideas incorrectas que generan accesos inválidos.'
  },

  // ============================================================
  // Open — Nivel 3: Ciclos (ids 66-70)
  // ============================================================
  {
    id: 66, tema: 3, type: 'open',
    question: 'Explica con tus palabras qué es un ciclo centinela y para qué se utiliza.',
    answer: 'Es un ciclo que repite acciones hasta leer un valor especial (el centinela) que indica el fin de los datos. Se usa cuando no se conoce de antemano cuántos valores se van a procesar; el centinela se lee antes del ciclo, se prueba en la condición y se vuelve a leer al final de cada iteración.',
    rubric: '1 punto por definir el valor centinela, 1 punto por explicar la lectura antes/dentro del ciclo y 1 punto por mencionar que se usa cuando se desconoce la cantidad de datos.'
  },
  {
    id: 67, tema: 3, type: 'open',
    question: 'Escribe en pseudocódigo un algoritmo que lea enteros positivos hasta que se ingrese 0 y muestre la suma de los valores leídos (el 0 no debe sumarse).',
    answer: 'suma <- 0; Leer x; Mientras x <> 0 Hacer: suma <- suma + x; Leer x; Fin Mientras; Escribir suma.',
    rubric: '1 punto por inicializar el acumulador, 1 punto por la lectura inicial, 1 punto por la condición con el centinela, 1 punto por acumular y volver a leer dentro del ciclo y 1 punto por imprimir el resultado.'
  },
  {
    id: 68, tema: 3, type: 'open',
    question: 'Explica la diferencia entre un acumulador y un contador, e incluye un ejemplo de cada uno.',
    answer: 'Un acumulador guarda una suma o resultado que varía con cada dato (por ejemplo suma <- suma + x para totalizar ventas). Un contador registra cuántas veces ocurre algo (por ejemplo cnt <- cnt + 1 para contar cuántos números se leyeron). La diferencia está en qué se agrega: el dato en el acumulador y la unidad en el contador.',
    rubric: '1 punto por definir acumulador, 1 punto por su ejemplo, 1 punto por definir contador y 1 punto por su ejemplo.'
  },
  {
    id: 69, tema: 3, type: 'open',
    question: '¿Qué es un ciclo infinito y qué precauciones permiten evitarlo?',
    answer: 'Es un ciclo cuya condición nunca llega a ser falsa, de modo que el programa no termina. Se evita inicializando la variable de control, actualizándola dentro del ciclo en la dirección adecuada y comprobando que la condición pueda cambiar; también conviene usar un centinela o un contador de seguridad.',
    rubric: '1 punto por definir el ciclo infinito y 1 punto por cada precaución correcta mencionada (inicialización, actualización, condición alcanzable), hasta 4 puntos.'
  },
  {
    id: 70, tema: 3, type: 'open',
    question: 'Describe qué hacen las instrucciones Break y Continue dentro de un ciclo y en qué se diferencian.',
    answer: 'Break interrumpe el ciclo por completo y la ejecución continúa en la instrucción siguiente al ciclo. Continue solo salta el resto del cuerpo de la iteración actual y pasa a la siguiente comprobación de la condición. Break reduce el número de iteraciones; Continue no las reduce, solo omite parte de una de ellas.',
    rubric: '1 punto por definir Break, 1 punto por definir Continue y 1 punto por explicar claramente la diferencia de alcance entre ambos.'
  },

  // ============================================================
  // Open — Nivel 4: Funciones (ids 71-75)
  // ============================================================
  {
    id: 71, tema: 4, type: 'open',
    question: '¿Qué es una función y cuáles son sus partes principales?',
    answer: 'Es un bloque de instrucciones con nombre que realiza una tarea concreta y puede invocarse varias veces. Sus partes son la cabecera (nombre y lista de parámetros), el cuerpo (instrucciones que implementan la tarea) y, cuando corresponde, la instrucción de retorno que entrega el resultado al llamador.',
    rubric: '1 punto por la definición de función reutilizable, 1 punto por la cabecera, 1 punto por el cuerpo y 1 punto por el retorno.'
  },
  {
    id: 72, tema: 4, type: 'open',
    question: 'Explica con un ejemplo la diferencia entre parámetro y argumento.',
    answer: 'El parámetro es la variable declarada en la cabecera de la función; el argumento es el valor concreto que se pasa al llamarla. Por ejemplo, en "double(x) = x * 2" el parámetro es x, y en la llamada "double(7)" el argumento es 7, que se convierte en el valor de x durante esa ejecución.',
    rubric: '1 punto por definir parámetro, 1 punto por definir argumento y 1 punto por el ejemplo correcto que relacione ambos.'
  },
  {
    id: 73, tema: 4, type: 'open',
    question: '¿Qué es la recursión y por qué es indispensable un caso base?',
    answer: 'Es una técnica en la que una función se llama a sí misma con datos cada vez más pequeños. El caso base es la condición que resuelve directamente el caso más simple y detiene las llamadas; sin él la función se llamaría indefinidamente y agotaría la memoria o produciría un desbordamiento.',
    rubric: '1 punto por definir recursión, 1 punto por definir caso base y 1 punto por explicar qué ocurre si falta.'
  },
  {
    id: 74, tema: 4, type: 'open',
    question: 'Dada la función area(base, altura) = base * altura / 2, explica paso a paso cómo obtener el área de un triángulo con base 6 y altura 4.',
    answer: 'Se invoca la función con los argumentos 6 y 4 en ese orden: area(6, 4). Dentro de la función, base toma el valor 6 y altura el valor 4; se calcula 6 * 4 / 2 = 24 / 2 = 12 y se retorna 12.',
    rubric: '1 punto por la llamada correcta con el orden de argumentos, 1 punto por la sustitución de parámetros y 1 punto por el resultado 12.'
  },
  {
    id: 75, tema: 4, type: 'open',
    question: '¿Qué es el alcance de una variable y por qué es importante al diseñar funciones?',
    answer: 'Es la región del programa en la que una variable es visible y puede usarse. Una variable local solo existe dentro de la función que la declara, mientras que una global puede verse desde varias funciones. Es importante porque evita colisiones de nombres, facilita el aislamiento de cada función y hace más predecible el comportamiento del algoritmo.',
    rubric: '1 punto por definir alcance, 1 punto por contrastar local y global y 1 punto por explicar su importancia en el diseño.'
  },

  // ============================================================
  // Open — Nivel 5: Arreglos (ids 76-80)
  // ============================================================
  {
    id: 76, tema: 5, type: 'open',
    question: '¿Qué es un arreglo unidimensional y cómo se recorre?',
    answer: 'Es una estructura que guarda varios elementos del mismo tipo bajo un único nombre, distinguiéndolos por un índice. Se recorre con un ciclo Para cuyo contador va desde el primer índice hasta el último; en cada vuelta se accede al elemento correspondiente con A(i) o A[i].',
    rubric: '1 punto por definir la colección con índice, 1 punto por el ciclo Para y 1 punto por el acceso al elemento en cada iteración.'
  },
  {
    id: 77, tema: 5, type: 'open',
    question: 'Describe el algoritmo de búsqueda secuencial en un arreglo.',
    answer: 'Se recorren las posiciones del arreglo desde la primera hasta la última, comparando cada elemento con el valor buscado. Si hay coincidencia se guarda el índice y se detiene la búsqueda. Si terminan todas las comparaciones sin coincidencia, se informa que el valor no está presente.',
    rubric: '1 punto por el recorrido ordenado, 1 punto por la comparación elemento por elemento, 1 punto por detenerse al encontrar y 1 punto por el caso de no encontrarlo.'
  },
  {
    id: 78, tema: 5, type: 'open',
    question: 'Dado A = [5, 2, 8, 1], describe paso a paso cómo hallar el elemento mayor.',
    answer: 'Se inicializa mayor <- A(1) = 5. Se recorre desde la segunda posición: A(2)=2 no supera 5; A(3)=8 sí lo supera, entonces mayor <- 8; A(4)=1 no supera 8. Al terminar el recorrido, mayor = 8.',
    rubric: '1 punto por inicializar con el primer elemento, 1 punto por comparar cada elemento restante y 1 punto por actualizar y obtener 8.'
  },
  {
    id: 79, tema: 5, type: 'open',
    question: 'Explica por qué se necesita una variable temporal para intercambiar dos elementos de un arreglo.',
    answer: 'Si se escribe A(i) <- A(j) primero, el valor original de A(i) se pierde y ya no se puede copiar a A(j). La variable temporal guarda A(i) antes de sobrescribirlo: t <- A(i); A(i) <- A(j); A(j) <- t. Así ambos valores se conservan.',
    rubric: '1 punto por explicar la pérdida del valor, 1 punto por la variable temporal y 1 punto por el orden correcto de las tres asignaciones.'
  },
  {
    id: 80, tema: 5, type: 'open',
    question: '¿Cómo se usa un acumulador para sumar los elementos de un arreglo? Ilustra con un ejemplo.',
    answer: 'Se inicializa suma <- 0 y se recorre el arreglo con un ciclo Para. En cada vuelta se hace suma <- suma + A(i). Por ejemplo, para A = [3, 5, 8] se obtiene 0 + 3 + 5 + 8 = 16, que es el resultado final impreso después del ciclo.',
    rubric: '1 punto por inicializar el acumulador en 0, 1 punto por la actualización dentro del ciclo y 1 punto por el resultado correcto del ejemplo.'
  },

  // ============================================================
  // Open — Nivel 6: Matrices (ids 81-85)
  // ============================================================
  {
    id: 81, tema: 6, type: 'open',
    question: '¿Qué es una matriz bidimensional y cómo se indexa?',
    answer: 'Es una colección de datos organizada en filas y columnas, como una tabla. Cada elemento se identifica con dos índices: A(fila, columna). En una matriz de n filas y m columnas, la fila va de 1 a n y la columna de 1 a m si se usa base 1.',
    rubric: '1 punto por describir la estructura de filas y columnas, 1 punto por los dos índices y 1 punto por los rangos válidos.'
  },
  {
    id: 82, tema: 6, type: 'open',
    question: 'Explica cómo recorrer una matriz fila por fila.',
    answer: 'Se usan dos ciclos anidados. El ciclo externo recorre las filas con i desde 1 hasta n. Dentro de cada fila, el ciclo interno recorre las columnas con j desde 1 hasta m y procesa el elemento A(i, j). Al terminar el ciclo interno se pasa a la fila siguiente.',
    rubric: '1 punto por los dos ciclos anidados, 1 punto por identificar cuál controla filas y cuál columnas y 1 punto por el acceso A(i,j).'
  },
  {
    id: 83, tema: 6, type: 'open',
    question: '¿Cómo calcular la suma de los elementos de la diagonal principal de una matriz cuadrada?',
    answer: 'Se inicializa suma <- 0 y se ejecuta un único ciclo Para con i desde 1 hasta n. En cada vuelta se acumula A(i, i), porque en la diagonal principal fila y columna coinciden. Al final se muestra suma.',
    rubric: '1 punto por inicializar el acumulador, 1 punto por usar un solo ciclo con i y 1 punto por acumular A(i,i).'
  },
  {
    id: 84, tema: 6, type: 'open',
    question: 'Explica cómo obtener e imprimir la suma de cada fila de una matriz.',
    answer: 'Se recorre cada fila i con el ciclo externo y se inicializa sumaFila <- 0 al comenzar esa fila. El ciclo interno recorre las columnas j y acumula sumaFila <- sumaFila + A(i, j). Al terminar el ciclo interno se imprime sumaFila y se reinicia para la fila siguiente.',
    rubric: '1 punto por reiniciar el acumulador por fila, 1 punto por el ciclo interno de columnas y 1 punto por imprimir antes de pasar a la siguiente fila.'
  },
  {
    id: 85, tema: 6, type: 'open',
    question: '¿Cómo hallar el elemento mayor de una matriz y su posición?',
    answer: 'Se inicializa mayor <- A(1,1), filaMayor <- 1 y colMayor <- 1. Se recorren todas las celdas con dos ciclos anidados; si A(i,j) > mayor, se actualizan mayor, filaMayor y colMayor. Al final se muestran el valor y sus coordenadas.',
    rubric: '1 punto por la inicialización con A(1,1), 1 punto por el recorrido con ciclos anidados, 1 punto por actualizar valor y posición y 1 punto por mostrar el resultado.'
  },

  // ============================================================
  // Association — Nivel 3: Ciclos (ids 86-89)
  // ============================================================
  {
    id: 86, tema: 3, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: ['Ciclo Para (for)', 'Ciclo Mientras (while)', 'Ciclo Repetir-Hasta', 'Instrucción Break', 'Instrucción Continue'],
    right: [
      'Salta directamente a la siguiente iteración',
      'Repite un número conocido de veces',
      'Abandona el ciclo por completo',
      'Evalúa la condición antes de cada vuelta',
      'Ejecuta el cuerpo al menos una vez'
    ],
    answer: [1, 3, 4, 2, 0]
  },
  {
    id: 87, tema: 3, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: ['Variable de control', 'Condición', 'Acumulador', 'Contador', 'Valor centinela'],
    right: [
      'Cuenta cuántas veces ocurre algo',
      'Marca el final de la entrada de datos',
      'Guarda una suma parcial',
      'Se actualiza en cada iteración',
      'Decide si el ciclo continúa'
    ],
    answer: [3, 4, 2, 0, 1]
  },
  {
    id: 88, tema: 3, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: [
      'Para i <- 1 Hasta 5',
      'Mientras x <> 0',
      'Repetir ... Hasta x >= 5',
      'suma <- suma + x',
      'cont <- cont + 1'
    ],
    right: [
      'Acumula valores en una variable',
      'Se ejecuta exactamente 5 veces',
      'Cuenta los datos procesados',
      'Se repite hasta leer el centinela 0',
      'El cuerpo se ejecuta al menos una vez'
    ],
    answer: [1, 3, 4, 0, 2]
  },
  {
    id: 89, tema: 3, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: ['Ciclo infinito', 'Centinela', 'Acumulador', 'Contador', 'Iteración'],
    right: [
      'Una sola ejecución del cuerpo del ciclo',
      'Variable que guarda una suma',
      'Valor que marca el final de los datos',
      'Ciclo que nunca termina',
      'Variable que cuenta los datos'
    ],
    answer: [3, 2, 1, 4, 0]
  },

  // ============================================================
  // Association — Nivel 4: Funciones (ids 90-93)
  // ============================================================
  {
    id: 90, tema: 4, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: ['Parámetro', 'Argumento', 'Retorno', 'Procedimiento', 'Recursión'],
    right: [
      'Valor entregado por la función al llamador',
      'Función que no devuelve valor',
      'Variable declarada en la cabecera',
      'Función que se llama a sí misma',
      'Valor real pasado en la llamada'
    ],
    answer: [2, 4, 0, 1, 3]
  },
  {
    id: 91, tema: 4, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: ['Caso base', 'Paso recursivo', 'Variable local', 'Variable global', 'Efecto secundario'],
    right: [
      'Se declara dentro de la función',
      'Condición que detiene la recursión',
      'Llamada a sí misma con datos menores',
      'Modificar estado fuera de la función',
      'Visible desde varias funciones'
    ],
    answer: [1, 2, 0, 4, 3]
  },
  {
    id: 92, tema: 4, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: [
      'f(x) = x * 2 ; f(3)',
      'g(a,b) = a + b ; g(2,5)',
      'h(x) = x + 1 ; h(4)',
      'p(x) = x * x ; p(3)',
      'area(b,a) = b * a / 2 ; area(4,6)'
    ],
    right: ['12', '5', '9', '6', '7'],
    answer: [3, 4, 1, 2, 0]
  },
  {
    id: 93, tema: 4, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: ['Cabecera', 'Cuerpo', 'Llamada', 'Argumento', 'Retorno'],
    right: [
      'Instrucción de retorno con el resultado',
      'Donde se declaran los parámetros',
      'Valor concreto que se envía',
      'Bloque de instrucciones de la función',
      'Acción de invocar la función'
    ],
    answer: [1, 3, 4, 2, 0]
  },

  // ============================================================
  // Association — Nivel 5: Arreglos (ids 94-97)
  // ============================================================
  {
    id: 94, tema: 5, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: ['Arreglo', 'Índice', 'Recorrido', 'Búsqueda secuencial', 'Acumulación'],
    right: [
      'Posición de un elemento dentro del arreglo',
      'Comparar el valor buscado elemento por elemento',
      'Colección de elementos del mismo tipo',
      'Visitar todos los elementos',
      'Sumar elementos en una variable'
    ],
    answer: [2, 0, 3, 1, 4]
  },
  {
    id: 95, tema: 5, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: ['A(2) de A=[4,7,2,9]', 'A(3) de A=[4,7,2,9]', 'Suma de todos', 'Mayor elemento', 'Cantidad de elementos'],
    right: ['9', '4', '7', '22', '2'],
    answer: [2, 4, 3, 0, 1]
  },
  {
    id: 96, tema: 5, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: ['Base 1, tamaño 5', 'Base 0, tamaño 5', 'Búsqueda encontrada', 'Búsqueda no encontrada', 'Intercambio A(i), A(j)'],
    right: [
      'Requiere una variable temporal',
      'Índices de 0 a 4',
      'Se recorrió todo sin coincidencia',
      'Índices de 1 a 5',
      'Se detiene al encontrar el valor'
    ],
    answer: [3, 1, 4, 2, 0]
  },
  {
    id: 97, tema: 5, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: ['Suma de arreglo', 'Máximo', 'Contar pares', 'Búsqueda', 'Ordenar por burbuja'],
    right: [
      'Comparar cada elemento con el buscado',
      'Intercambiar elementos adyacentes',
      'Acumulador con el valor de cada elemento',
      'Contador con la condición x mod 2 = 0',
      'Comparar con el mejor valor hasta ahora'
    ],
    answer: [2, 4, 3, 0, 1]
  },

  // ============================================================
  // Association — Nivel 6: Matrices (ids 98-100)
  // ============================================================
  {
    id: 98, tema: 6, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: ['Matriz', 'Fila', 'Columna', 'Diagonal principal', 'Diagonal secundaria'],
    right: [
      'A(i, n-i+1) en una matriz cuadrada',
      'Conjunto de elementos con la misma i',
      'A(i, i)',
      'Tabla organizada en filas y columnas',
      'Conjunto de elementos con la misma j'
    ],
    answer: [3, 1, 4, 2, 0]
  },
  {
    id: 99, tema: 6, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: ['Suma total', 'Suma por filas', 'Diagonal principal', 'Diagonal secundaria', 'Primera columna'],
    right: [
      'Suma de A(i,j) para toda i y toda j',
      'Suma de A(i,i)',
      'Suma de A(i,1)',
      'Suma de A(i,n-i+1)',
      'Suma de A(i,j) para cada fila i fija'
    ],
    answer: [0, 4, 1, 3, 2]
  },
  {
    id: 100, tema: 6, type: 'association',
    question: 'Relaciona los elementos de la columna A con los de la columna B',
    left: ['Matriz 2 × 3', 'Matriz cuadrada 3 × 3', 'A(2,3) en matriz 3 × 4', 'Recorrido fila por fila', 'Elemento mayor'],
    right: [
      'Tiene 6 elementos',
      'Se compara cada A(i,j) con el mejor',
      'Ciclo externo de filas y ciclo interno de columnas',
      'Fila 2, columna 3',
      'Igual número de filas que de columnas'
    ],
    answer: [0, 4, 3, 2, 1]
  },

  // ============================================================
  // DFD — Ejercicio práctico (id 101). Será la pregunta 20.
  // ============================================================
  {
    id: 101, tema: 6, type: 'dfd',
    question: 'Ejercicio práctico: desarrolla en el editor DFD un algoritmo que lea una matriz cuadrada de orden N y calcule e imprima la suma de los elementos de la diagonal principal y de la diagonal secundaria.',
    instructions: '1) Leer N por teclado. 2) Leer los N × N elementos de la matriz A usando dos ciclos anidados (fila i, columna j) y guardarlos en A(i,j). 3) Inicializar sumaPrincipal <- 0 y sumaSecundaria <- 0. 4) Con un ciclo Para i <- 1 Hasta N, acumular sumaPrincipal <- sumaPrincipal + A(i,i) y sumaSecundaria <- sumaSecundaria + A(i, N-i+1). 5) Si N es impar, recordar que el elemento central A((N+1)/2, (N+1)/2) se cuenta en ambas diagonales: restarlo una vez de una de las sumas para no duplicarlo. 6) Mostrar ambos resultados con Escribir. Usa nombres claros para las variables y comenta cada bloque del algoritmo.'
  }
];

// Configuración del examen (20 preguntas: 19 teóricas + 1 práctica DFD).
export const examConfig = {
  title: 'Parcial 2 - Algoritmos',
  duration: 120 * 60,
  maxScore: 20,
  passingScore: 12,
  totalQuestions: 20,
  theoryCount: 19,
  theoryQuestions: 19, // alias usado por $lib/examP2
  dfdCount: 1,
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

export function selectRandomQuestions(count = 20) {
  const dfdQuestion = questionBank.find((q) => q.type === 'dfd');
  if (!dfdQuestion) throw new Error('No hay pregunta práctica DFD en el banco');
  if (count <= 0) return [];

  const theoryCount = count - 1; // se reserva la última posición para el DFD
  if (theoryCount === 0) return [dfdQuestion];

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
    const poolSize = poolOf(t).length;
    if (diff > 0 && plan[t] < poolSize) {
      plan[t]++;
      diff--;
    } else if (diff < 0 && plan[t] > 0) {
      plan[t]--;
      diff++;
    }
    i++;
    guard++;
  }
  if (diff !== 0) throw new Error('No es posible distribuir las preguntas solicitadas por tipo');

  // Orden fijo del examen: mc → multiple → open → association → dfd (pregunta 20).
  const selected = [];
  for (const t of THEORY_TYPES) selected.push(...pickBalanced(t, plan[t]));
  selected.push(dfdQuestion);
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
