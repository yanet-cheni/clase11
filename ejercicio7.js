/* Crea un programa que le pida al usuario dos números y una operación
matemática a realizar: suma, resta, multiplicación o división. Según la operación
ingresada, el programa deberá calcular y mostrar el resultado. Si el usuario
ingresa una operación inválida, el programa debe mostrar un mensaje de error.
Usa switch para resolverlo*/

const prompt = require ('prompt-sync')();

let numero1 = parseFloat(prompt ("Ingrese un número 1 "));
let numero2 = parseFloat(prompt ("Ingrese un número 2 "));

let operacion = prompt ("Ingrese la operacion que desee realizar: Suma, Resta, Multiplicacion o Division ");

let calculo ;

switch (operacion.toLowerCase()) {
    case "suma":
         calculo = numero1 + numero2
        break;
    case "resta" :
         calculo = numero1 - numero2
         break;
    case "multiplicacion" :
         calculo =  numero1 * numero2    
         break; 
    case "division" :
         calculo = numero1 / numero2
         break;

    default:
        calculo = "UNA OPERACIÓN INVÁLIDA"

        break;
}

console.log(operacion + " es " + calculo);

