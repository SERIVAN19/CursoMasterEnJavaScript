/*
Ejercicio 12
Programa que pida dos numeros y nos diga cual es el mayor, el menor y si son igaules
Plus: si los numeros no son un numero o son nenores o iguales a cero, nos los vuelva a pedir
*/

let numero1 =prompt("Ingrese el primer numero ");
let numero2 =prompt("Ingrese el segundo numero ");

while(numero1 <= 0 || numero2 <=0 || isNaN(numero1) || isNaN(numero2)){
    numero1 =prompt("Ingrese el primer numero ");
    numero2 =prompt("Ingrese el segundo numero ");
}

if(numero1 > numero2){
    alert(numero1 + " Es mayor que "+ numero2)
}else if(numero1 === numero2){
    alert(numero1 + " Son iguales  "+ numero2)
}else{
    alert(numero2 + " Es mayor que "+ numero1)
}



