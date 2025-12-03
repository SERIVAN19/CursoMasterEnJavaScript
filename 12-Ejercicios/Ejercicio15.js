/*
Ejercicio 15
Muestra la suma y la media de los numeros insertados
hasta introducir un numero negativo y ahi mostrar el resultado.
*/
let numeros = 0;
let sumatoria = 0;
let contador = 0;

do {
    numeros = parseInt(prompt("Inserta numeros", 0));
    if (isNaN(numeros)) {
        numeros = 0;
    }else if (numeros > 0) {
        contador++;
        sumatoria += numeros;
    }
} while (numeros >= 0);

alert("La suma de los numeros es: "+sumatoria);
alert("La media de los numeros es: "+sumatoria/contador);
