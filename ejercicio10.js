/* Crea un programa donde la computadora seleccione un número al azar entre 1
y 10. Luego, pide al usuario que adivine el número hasta 3 intentos. Si el usuario
acierta en cualquiera de los intentos, muestra un mensaje de felicitación y detén
los intentos restantes. Si no acierta después de los 3 intentos, muestra el
número secreto. Usa un for para resolver este ejercicio.*/

const prompt = require ('prompt-sync')();

let numRandom = Math.random() * 10;

let numRedondeado = Math.ceil(numRandom);
let empecemos ="Juguemos a ver si adivinas el Número";
console.log(empecemos);
//console.log(numRedondeado);
let reiteracion = 3;

let mensaje ="";


for (let i = 0; i <= reiteracion ; i++) {

    let numDelUsuario = parseInt(prompt("Ingrese un número "));

    if (numDelUsuario === numRedondeado){
        mensaje = "FELICITACIONES GANASTE";
        break;
    } 
    if (i === reiteracion -1 ) {
        console.log("PERDISTE EL NÚMERO ES " + numRedondeado);
        break;
    }
    }
    
console.log(mensaje);

