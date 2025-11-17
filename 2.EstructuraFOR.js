document.writeln("<h3>"+ "Estuctura Repetitiva" + "<br>"+ "FOR"+ "</h3>")
//ciclo FOR
/*for (let indice = 1; indice < 11; indice++) {
    document.writeln("El indice vale"+ indice+"<br>") 
    
}
document.writeln("Fin del bucle"+"<br>")*/

let valor1 = parseFloat(prompt("ingrese Multiplicador."))
let valor2 =parseFloat(prompt("ingrese valor inicial."))
let valor3 = parseFloat(prompt("ingrese valor Final."))
for (let multiplicador =valor2; multiplicador <= valor3; multiplicador++) {
    document.writeln(valor1+ "*" +multiplicador+ "="+ valor1*multiplicador + "<br>")
    
}