alert("a continuacion elija que aplicacion quiera ocupar")
let eleccion
function cargaScript (Sist.deCalific.js){
    
}
do {
    eleccion = parseInt(prompt("1-Sist. de Calific./2-Calculadora/3-Actividades del dia/0-Salir"))
    if (eleccion == 0) {
        break
    } else { if (eleccion == 1) {
        cargaScript("Sist.deCalific.js")
    } else {if (eleccion == 2) {
       cargaScript("Calculadora.js")
    } else {if (eleccion == 3) {
         cargaScript("ActividadDelDia.js")
    }
        
    }
        
    }

    }
    
} while (eleccion !== 0);


        
    