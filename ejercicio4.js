//los pagos a comersio son los que son mayores a 10

let movimientos = [1,-9,2,8,3,-4,7,-5,0,20,20,0,40];


for(let i = 0; i < movimientos.length; i++){
    if(movimientos[i] === 0){
        continue;
    }else if (movimientos[i] > 10){
        console.log("¡Pago a comercio encontrado!");
        console.log("Valor: " + movimientos[i]);
        console.log("Posición: " + i);
        break;
    }
}

