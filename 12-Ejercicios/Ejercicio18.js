/*
Ejercicio 18
Tenemos una coleccion de numeros desde el 1 al 17
y el usuario tiene que adivinar cual es el numero
haz un programa para que pueda adivinar el numero.
*/
let elegido = 7;
let numero = parseInt(prompt("Por favor escribe un numero entre 1 y 17",1))
let intentos = 0;


while (numero > 0 && numero < 17) {
    intentos++;
    if (numero == elegido) {
        alert("el numero elegido es "+elegido);
        break;
    }else{
        numero = parseInt(prompt("Por favor escribe un numero entre 1 y 17",1))
        if(intentos == 3){
            alert("Intentos maximos superados");
            break;
        }
    }
    
}