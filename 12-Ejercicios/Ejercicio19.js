/*
Ejercicio 19
Muestra todos los numeros divisores de un numero
que se introduce en un prompt
*/
let numero = parseInt(prompt("Uusario por favor introduce un numero"));
for (let index = 0; index <= numero; index++) {
    if (numero % index == 0) {
        console.log(index);
    }
}
