/* Vamos a trabajar con números y aprender a clasificarlos. Escribe un programa
que le pida al usuario un número cualquiera. El programa deberá analizar si el
número ingresado es positivo, negativo o cero. Utiliza estructuras if para
resolverlo y muestra un mensaje explicativo en cada caso. */

const prompt = require('prompt-sync')();

let numero = parseFloat(prompt("Ingrese un número "));

let resultado = "";

if (numero == 0){
    resultado = "El número que ingreso es el " + numero;
} else if ( numero < 0){
    resultado = "El número que ingreso es negativo"
} else {
    resultado = "El número que ingreso en positivo"
}

console.log(resultado);