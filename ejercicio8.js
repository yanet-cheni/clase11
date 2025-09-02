/*Escribe un programa que le pida al usuario un número entero positivo y
muestre todos los múltiplos de ese número entre 1 y 100. Utiliza un ciclo for
para resolverlo.*/


const prompt = require ('prompt-sync')();

let numero = parseFloat(prompt ("Ingrese un número entero y positivo "));

console.log("Estos son los multiplos de " + numero)

for (let i = 1; i <= 100; i++) {
    
    let operacion = i * numero;
    if (operacion < 100){

        console.log(operacion)
    } else {
        break;
    }
    
    
}
