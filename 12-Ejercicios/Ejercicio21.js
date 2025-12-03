/*
Ejercicio 21
Calculadora:
solicita dos numeros por pantalla
si ingresas un numero mal, volver a solicitarlos
en una alerta y por la consola dar el resultado de
sumar, restar, multiplicar y dividir
*/
let n1;
let n2;
let suma;
let resta;
let multiplicacion;
let division;

while (n1 < 0 || n2<0 || isNaN(n1) || isNaN(n2)) {
    n1 = parseInt(prompt("Ingresa un primer numero"));
    n2 = parseInt(prompt("Ingresa un segundo numero")); 
}

suma = n1 + n2;
    resta = n1 - n2;
    multiplicacion = n1 * n2;
    division = n1 / n2;
alert("La suma es " +suma +"\n"
    +"La resta es " +resta +"\n"
    +"La multiplicacion es " +multiplicacion +"\n"
    +"La division es " +division +"\n"

);