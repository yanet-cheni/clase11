/* Vamos a programar un semáforo. Escribe un programa que le pida al usuario
ingresar un color del semáforo: rojo, amarillo o verde. Dependiendo del color
ingresado, el programa debe imprimir un mensaje con la acción
correspondiente:
• Rojo: "Alto, no puedes avanzar."
• Amarillo: "Precaución, prepárate para avanzar."
• Verde: "Avanza con seguridad."
Si el usuario ingresa un color inválido, el programa debe mostrar un
mensaje: "Color no reconocido, ingresa rojo, amarillo o verde."
Utiliza un switch para resolver este ejercicio.*/

const prompt = require ('prompt-sync')();

let opcion = prompt ("Ingrese el color ROJO, AMARILLO O VERDE ");

let color = "";

switch (opcion.toLowerCase()) {
    case "rojo":
         color = "Alto, no puedes avanzar."
        break;
    case "amarillo" :
         color = "Precaución, prepárate para avanzar."
         break;
    case "verde" :
        color =  "Avanza con seguridad."    
         break; 

    default:
        color = "Color no reconocido, ingresa rojo, amarillo o verde."

        break;
}

console.log(color);
