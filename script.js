// Ejercicio 1 - Obtener el primer elemento del array
// Enunciado: Dado un array, retorna el primer elemento del mismo.

let arrayEjercicio1 = [true, false, "Hola", "World"];

let primerElemento = arrayEjercicio1.shift();
console.log(primerElemento);

// Ejercicio 2 - Obtener el último elemento del array
// Enunciado: Dado un array, retorna el último elemento del mismo.

let arrayEjercicio2 = [false, true,"World", "Hello"];

let ultimoElemento1 = arrayEjercicio2.pop();
console.log(ultimoElemento1);

// Ejercicio 3 - Agregar un elemento al inicio del array
// Enunciado: Agrega un elemento al inicio de un array y devuelve el array actualizado.

let arrayEjercicio3 = ["Hello", "World", true, false];

arrayEjercicio3.unshift("!");
console.log(arrayEjercicio3);

// Ejercicio 4 - Eliminar el primer elemento del array
// Enunciado: Elimina el primer elemento de un array y devuelve el array resultane.

let arrayEjercicio4 = ["World", "Hello", true, false];

arrayEjercicio4.splice(0, 1);
console.log(arrayEjercicio4);

// Ejercicio 5 - Agregar un elemento al final del array
// Enunciado: Agrega un elemento al final de un array y devuelve el array actualizado.

let arrayEjercicio5 = ["Hello", "World", false, true];

arrayEjercicio5.push("!");
console.log(arrayEjercicio5);

// Ejercicio 6 - Eliminar el último elemento del array
// Enunciado: Eliminar el último elemento de un array y devuelve el array resultante

let arrayEjercicio6 = ["Hola", "Mundo", true, false];

let ultimoElemento2 = arrayEjercicio6.pop();
console.log(arrayEjercicio6);

// Ejercicio 7 - Combinar dos arrays
// Enunciado: Dado dos arrays, combínalos en uno solo y retorna el resultado

let arrayEjercicio71 = ["Hello", "World"];
let arrayEjercicio72 = ["Hola", "Mundo"];

let arrayCombinado = arrayEjercicio71.concat(arrayEjercicio72);
console.log(arrayCombinado);

// Ejercicio 8 - Encontrar si un array inlcuye un elemento
// Enunciado: Dado un array y un elemento, verifica si el array contiene ese elemento

let arrayEjercicio8 = ["Hello", "World", true];

console.log(arrayEjercicio8.includes(true));

// Ejercicio 9 - Buscar el índice de un elemento
// Enunciado: Dado un array y un elemento, encuentra el índice de la primera aparicón de dicho elemento.

let arrayEjercicio9 = ["Hello", "World"];

let elementoEncontrado = arrayEjercicio9.find(function (string) {
    return string = "Hello";
});

console.log(elementoEncontrado);

// Ejercicio 10 - Reemplazar un elemento en un array
// Enunciado: Dado un array, reemplaza un elemento en un índice específico por otro y devuelve el array modificado.

let arrayEjercicio10 = ["Hola", "Mundo"];

arrayEjercicio10.splice(1, 1, "Hello", "World");

console.log(arrayEjercicio10);

// Ejercicio 11 - Sumar todos los elementos de un array
// Enunciado: Dado un array de números, suma todos sus elementos y devuelve el resultado.

let arrayEjercicio11 = [2, 2, 3, 4, 5];

let arraySumado = arrayEjercicio11.reduce(function (acumulador, num) {
    return acumulador + num;
}, 0);
console.log(arraySumado);

// Ejercicio 12 - Multiplicar todos los elementos del array
// Enunciado: Dado un array de números, multiplica cada elemento por un valor específico y devuelve el nuevo array

let arrayEjercicio12 = [1, 2, 3, 4, 5];

arrayEjercicio12.forEach(function (num) {
    console.log(num * 7);
});

// Ejercicio 13 - Filtrar números mayores a un valor
// Enunciado: Dado un array de números y un valor, devuelve un nuevo array con los números que sean mayores a ese valor.

let arrayEjercicio13 = [3, 4, 5, 6, 7];

let mayoresQue5 = arrayEjercicio13.filter(function (num) {
    return num > 5;
});
console.log(mayoresQue5);

// Ejercicio 14 - Verificar si todos los elementos son mayores a un número
// Enunciado: Dado un array de números y un valor, verifica si todos los elementos del array son mayores a ese valor.

let arrayEjercicio14 = [4, 5, 6, 7, 8];

const todosMayoresDe5 = arrayEjercicio14.every(item => item > 3);
console.log(todosMayoresDe5);

// Ejercicio 15 - Obtener el primer elemento que cumple una condición
// Enunciado: Dado un array de números y un valor, encuentra el primer número que sea mayor al valor dado

let arrayEjercicio15 = [5, 6, 7, 8, 9];

let elementoEncontrado2 = arrayEjercicio15.find(function (num) {
    return num <8;
});
console.log(elementoEncontrado2);

// Ejercicio 16 - Imprimir cada elemento del array 
// Enunciado: Dado un array de números, recorre el array e imprime cada uno de sus elementos en la consola.

let arrayEjercicio16 = [6, 7, 8, 9];

arrayEjercicio16.forEach(function (num) {
    console.log(arrayEjercicio16);
});

// Ejercicio 17 - Crear un array con el doble de cada número
// Enunciado: Dado un array de números, genera un nuevo array en el que cada número sea el doble de su valor original

let arrayEjercicio17 = [7, 8, 9, 10];

let arrayPorDos = arrayEjercicio17.map(function (num) {
    return num * 2;
});
console.log(arrayPorDos);

// Ejercicio 18 - Convertir un array de nombres en mayúsculas
// Enunciado: Dado un array de nombres (strings), genera un nuevo array donde cada nombre esté en mayúsculas

let arrayEjercicio18 = ["alba", "maialen", "amaia"];

const arrayEnMayusculas = arrayEjercicio18.toString().toLocaleUpperCase();
console.log(arrayEnMayusculas);
