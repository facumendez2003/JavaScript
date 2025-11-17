let valor1 = parseFloat(prompt("ingrese 1er valor."));
let valor2 =parseFloat(prompt("ingrese 2do valor."));

if (valor1 === valor2) {
    document.writeln("Usted ingreso valores iguales");
} else {
     document.writeln("Usted ingreso valores distintos");
     document.writeln("<br>")
     if (valor1 > valor2) {
    document.writeln( valor1 +" es mas grande que "+ valor2);
} else {
    document.writeln( valor2 +" es mas grande que "+ valor1);
}
};
document.writeln("<br>")
document.writeln("<br>")
document.writeln("<h3>"+"fin del programa!! "+"</h3>")



// = es asignacion de valor
// == es comparacion leve de valor (numero)
// === es comparacion estricta de valor y tipo (cadena/numero)


/*operadores de comparacion 
> mayor que 
>= mayor o igual que
< menor que 
<= menor igual que 
!= desigual que
&& y (and)
|| o (or) */