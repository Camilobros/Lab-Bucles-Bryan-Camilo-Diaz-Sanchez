const prompt = require('prompt-sync')();

let opcionUsuario = 0;

do {console.log("Elige una opcion");
    console.log("1) ver saldo");
    console.log("2) Enviar dinero");
    console.log("3) Recargar");
    console.log("4) salir");
    opcionUsuario = Number(prompt("prueba "));
    

    if (opcionUsuario === 1) { 
        console.log("\nsu saldo es de $10\n");      
    }
    else if(opcionUsuario === 2) { 
        console.log("\nEnviando dinero\n");     
    }
    else if(opcionUsuario === 3) { 
        console.log("\nRecargando\n");     
    }

} while (opcionUsuario != 4)
        
console.log("gracias por su visita")

