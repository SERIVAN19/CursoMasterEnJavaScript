/*
Ejercicio 17
Mostrar todos los numeros impares que hay entre dos numeros que nos da el usuario

*/
let numero1 = parseInt(prompt("ingresa el primer numero "));
let numero2 = parseInt(prompt("ingresa el segundo numero numero "));
while (numero1<numero2) {
    numero1++;
    if (numero1 % 2 != 0) {
        console.log(numero1)
    }
}

/**
console.log("===============FOR=================")
for ( numero1 ; numero1 < numero2; numero1++) {
    if (numero1 % 2 != 0) {
        console.log(numero1)
    } 
}
     */2