let arregloNombres = []
arregloNombres.push = prompt()

let cantidad = arregloNombres.length
for (let index = 0; index < arregloNombres.length; index++) {
    const element = arregloNombres[index];
    document.writeln("en la posicion ", index, `se encuentra el nombre`, element)
}