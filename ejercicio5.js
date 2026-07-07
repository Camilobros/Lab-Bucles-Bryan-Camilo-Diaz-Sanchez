let usuarios = [
    { nombre: "Ana", movimientos: [100, -50, 20] },
    { nombre: "Luis", movimientos: [-20, 300, -100] },
    { nombre: "Carlos", movimientos: [5, 10, -5] }
];

for (let i = 0; i < usuarios.length; i++) {
    let usuarioActual = usuarios[i];
    
    let totalUsuario = 0;

    
    for (let j = 0; j < usuarioActual.movimientos.length; j++) {
        totalUsuario += usuarioActual.movimientos[j];
    }

    console.log("El total de " + usuarioActual.nombre + " es: " + totalUsuario);
}