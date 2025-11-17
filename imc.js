let peso, altura, imc;

peso = parseFloat(prompt("Ingrese su peso en kg"));
altura = parseFloat(prompt("Ingrese su estatura en mts"));

function calculoIMC(kg,m){
    imc = kg/m**2;
    return  imc;
}
imc = calculoIMC(peso, altura);

document.getElementById("peso").innerHTML = peso
document.getElementById("altura").innerHTML = altura
document.getElementById("imc").innerHTML =imc.toFixed(1)

if (imc < 18.5) {
       document.writeln("Usted tiene Bajo peso") 
} else {if (imc> 18.5 && imc < 24.9 ) {
    document.writeln("Usted tiene peso normal")
} else {if (imc> 25 && imc < 29.9) {
    document.writeln("Usted tiene sobrepeso")
} else {if (imc> 30 && imc < 34.9) {
    document.writeln("Usted tiene Obesidad ligera")
} else {if (imc> 35 && imc < 39.9) {
    document.writeln("Usted tiene Obesidad")
} else {if (imc> 40){
    document.writeln("Usted esta Zarpado en gordo")
}
    
}
    
}
    
}
    
}
    
}