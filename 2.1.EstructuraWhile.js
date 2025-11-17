document.writeln("<h3>"+ "Estuctura Repetitiva" + "<br>"+ "WHILE"+ "</h3>")

// estructura repetitiva While
/*let numero = 50
while (numero >= 1) {
    document.writeln("su numero vale "+ numero + "<br>");
    numero--;
}
document.writeln("fin")

document.writeln("<br>"+"<br>")
let dividendo = 1;
while (dividendo <=10) {
    document.writeln(dividendo + "/3 = "+ dividendo/3 + "y el resto = "+ dividendo%3+"<br>");
    dividendo++
} 

let edad = parseInt(prompt("Ingrese su edad"));
let altura = parseFloat(prompt("Ingrese su altura"));

if (edad > 16 && altura >= 1.60) {
    document.writeln("Puede pasar")
} else {
    document.writeln("No Puede pasar")
}
-----------------------------------------------------------------------------------
*/
let continuar;
do {
    let edad = parseInt(prompt("Ingrese su edad"));
    let altura = parseFloat(prompt("Ingrese su altura"));
    if (edad > 15 && altura > 1.50) {
         alert("Puede pasar")
    } else {
        alert("No Puede pasar")
    } 
    continuar = prompt("hay alguien mas? S/N");
} while (continuar == "S"||continuar == "s");