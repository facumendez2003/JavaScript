document.writeln("<h2>" + "Sistema de " + "Calificaciones" + "</h2>");

let nota;


do {
    nota = parseFloat(prompt("ingrese su nota"));
    if (nota >=1 && nota <= 6) {
        alert("desaprobado")
    } else {if (nota === 7) {
        alert("aprobado")
    } else {if (nota === 8 || nota === 9) {
        alert("sobresaliente")
    } else {if (nota > 10) {
        alert("exelente")
    } else {if (nota < 0) {
        alert("nota no valida")
    }}
        
    }
        
    }
        
    }
} while (nota !== 0);