let arreglonumerico = [] //definido sin contenido
arreglonumerico = [2,4,6,8,10]
// document.writeln(arreglonumerico)

arreglonumerico.push(12)
document.writeln(arreglonumerico, "<br>" )

arreglonumerico.push(14,16,18,20)
document.writeln(arreglonumerico)

let cantidad = arreglonumerico.length
document.writeln("<br> cantidad de elemntos ", cantidad)

for (let index = 0; index < arreglonumerico.length; index++) {
    const element = arreglonumerico[index];
    document.writeln("<br> la posicion ", index, " contiene el valor", element)
}