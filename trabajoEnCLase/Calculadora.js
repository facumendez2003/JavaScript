
let operacion
let valor1
let valor2

do {   
operacion = parseInt(prompt("1-suma/2-resta/3-producto/4-cociente/5-Potencia/0-salir"))
if (operacion == 0) {break}
valor1 = parseFloat(prompt("ingrese primer valor"))
valor2 = parseFloat(prompt("ingrese segundo valor"))

    if (operacion === 1) {
        alert(valor1 + "+"+ valor2 + `=`+ (valor1+valor2))
    } else {if (operacion === 2) {
        alert(valor1 + "-"+ valor2 + `=`+ (valor1-valor2))
    } else {if (operacion === 3) {
        alert(valor1 + "*"+ valor2 + `=`+ (valor1*valor2))
    } else {if (operacion === 4) {if (valor2 !== 0) {
         alert(valor1 + "/"+ valor2 + `=`+ (valor1/valor2))
    } else {
        alert("Error matematico \uD83D\uDE21")
    }
       
    } else {if (operacion === 5) {
        alert(valor1 + "**"+ valor2 + `=`+ (valor1**valor2))
    }
        
    }
        
    }
        
    }
        
    }
} while (operacion !== 0);