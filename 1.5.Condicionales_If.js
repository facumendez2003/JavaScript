let valor1 = parseFloat(prompt("ingrese 1er valor."))
let valor2 =parseFloat(prompt("ingrese 2do valor."))
let divicion = Number
let potencia = BigInt

//Control de valor 0 para la division
if (valor2 != 0) {
    divicion =valor1 / valor2;
} else {
    document.writeln("error mathematico")
    // valor2 =parseFloat(prompt("ingrese 2do valor distinto de 0."))
    divicion =valor1 / valor2;
}
let suma = valor1+ valor2;
let resta =valor1- valor2;
let multiplicacion =valor1* valor2;

potencia =valor1 ** valor2;
let potenciaNegativa =valor1 **- valor2;
document.writeln(suma); document.writeln("<br>");
document.writeln( resta ); document.writeln("<br>");
document.writeln(multiplicacion); document.writeln("<br>");
document.writeln(divicion); document.writeln("<br>");
document.writeln(potencia); document.writeln("<br>");
document.writeln(potenciaNegativa); document.writeln("<br>");