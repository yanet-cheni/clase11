/*Escribe un programa que le pida al usuario dos números enteros (inicio y fin). El
programa debe mostrar todos los números pares que se encuentran entre esos
dos valores, incluyendo los límites si son pares. Utiliza un ciclo for para recorrer
los números entre el inicio y el fin. Si el número inicial es mayor que el final, el
programa debe mostrar un mensaje indicando que los valores son inválidos.*/

const prompt = require ('prompt-sync')();

let numero1 = parseFloat(prompt ("Ingrese un número Entero para el Inicio: "));
let numero2 = parseFloat(prompt ("Ingrese un número Entero para el Final: "));

if (numero1 < numero2){
    for (let i = numero1; i <= numero2; i++) {
        let mensaje = i % 2 == 0 ? i + " Es un número PAR " : i + " Es un número IMPAR ";
    console.log(mensaje);
    }
}else{
    console.log("LOS VALORES SON INVÁLIDOS");
}