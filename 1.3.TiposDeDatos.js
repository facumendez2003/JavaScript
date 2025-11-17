//Definiendo tipos de datos de JS
//Tipo numerico
let valor1 = Number;
let valor2 = 19;

//tipo cadena
let cadena1 = String;
let cadena2 = "Hola Mundo!";

//Tipo logico
let logico1 = Boolean;
let logico2 = true;

//Tipo nulo
let nulo1 = null;
// let nulo2 = 

//Tipo Indefinido
let indefinido1 = undefined;
let indefinido2;

//tipo arreglo
const semana =["Lunes ", "martes ","Miercoles ","Jueves ","Viernes"]; //si son numeros 
const dias =[4,6,9,14,22];//arreglo vacios
const semana2 = ["Lunes",4,"Martes",6,"Miercoles",9];
const rejunte = ["Lunes ",4, true, undefined, "jueves",9,11];

//tipo fecha
let fecha1 = new Date(); //si no pongo fecha, toma fecha actual
let fecha2 =new Date("10/06/2025");

//imprimiendo Tipos Y/o contenidos
document.writeln(rejunte);
document.writeln("-->", typeof rejunte);
document.writeln("<br>");
document.writeln(dias);
document.writeln("-->", typeof dias);
document.writeln("<br>");
document.writeln(fecha1);
document.writeln("-->", typeof fecha1);
document.writeln("<br>");
document.writeln(fecha2);
document.writeln("-->", typeof fecha2);
document.writeln("<br>");
document.writeln("<h2>",fecha1, "</h2>");
