const prompt = require('prompt-sync')();

let pinCorrecto = 1234;

let pinUsuario = Number(prompt("hola, escribe tu pin: "));

while (pinUsuario !== pinCorrecto) {
    console.log("su pin es incorrecto, por favor intente de nuevo");

    pinUsuario = Number(prompt(""));
    
}

console.log("felicidades estas dentro")