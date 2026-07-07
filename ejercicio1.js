let movimientos = [10,-20,20,-5,-10,30];

let total = 0;
let cantidadDeRetiros = 0;

for (let i = 0; i < movimientos.length; i++) {
     total += movimientos[i];
    if(movimientos[i] < 0){
        cantidadDeRetiros += movimientos[i]
    }
}

console.log(total)
console.log(cantidadDeRetiros)