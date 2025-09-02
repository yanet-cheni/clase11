/*Los números pueden ser pares o impares. Escribe un programa que le pida al
usuario un número y determine si es par o impar. Muestra un mensaje
explicativo indicando qué significa cada caso.*/

const prompt = require ('prompt-sync')();

let numero = parseFloat(prompt ("Ingrese un número "));

let mensaje = numero % 2 == 0 ? "Es un número PAR " : "Es un número IMPAR ";

console.log(mensaje);