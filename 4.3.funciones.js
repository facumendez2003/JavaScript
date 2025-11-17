let valor1= Number;
let resultado= Number;
let valor2= Number;

CargarValores();
//defino cada una de las funciones
function CargarValores(){
valor1 = parseFloat(prompt("ingrese valor 1" ));
valor2 = parseFloat(prompt("Ingrese valor 2" ));
}

function suma(num1,num2){
   
    resultado = num1+num2;
   return resultado;}

function resta(num1,num2){
   
   resultado = num1-num2;
   return resultado;}

   function cociente(num1,num2){
   
 resultado = num1/num2;
   return resultado;}
   function producto(num1, num2){
   
  resultado = num1*num2;
   return resultado;}
   function potencia(num1,num2){
   
    resultado= num1**num2;
   return resultado;}


//imprimo los resultados de c/funcion
   function imprimirValores (){
      document.writeln(`la suma da `, res1);
   document.writeln(`<br> la resta da `, res2);
   document.writeln(`<br> el cociente es `, res3.toFixed(2));
   document.writeln(`<br> el producto da `, res4);
   document.writeln(`<br> la potencia da `, res5);
   }

   //invoco las funciones
   let res1 = suma(valor1,valor2);
   let res2 = resta(valor1,valor2);
   let res3 = cociente(valor1,valor2);
   let res4 = producto(valor1,valor2);
   let res5 = potencia(valor1,valor2);

   
 
   imprimirValores();