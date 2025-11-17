let ejecuciones = 0;
let hora
do {
    hora = parseInt(prompt("Ingrese Hora del Dia Deseada"))
    if (hora > 7 && hora < 12) {
        alert("ir al gimnasio")
    } else {if (hora > 12 && hora < 14) {
        alert("Anda dormir la siesta")
    } else {if (hora > 14 && hora < 20) {
        alert("Laburar")
    } else {if (hora > 20 && hora < 24) {
        alert("jugar a la compu")
    } else {
        alert("DORMIR")
    }
        
    }
        
    }
        
    }ejecuciones++
    
} while (ejecuciones < 3);