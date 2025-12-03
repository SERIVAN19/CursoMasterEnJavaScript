/**
 * Ejercicio 24
 * Crea un array con 10 numeros aleatorios
 * del 1 al 100, luego pide al usuario que
 * adivine un numero
 * si acierta, muestra el mjs celebracion, si
 * no muestra el numero correcto
 */
let numeros = [11,30,34,46,57,64,72,89,91,98];
console.log(numeros);

let elije = prompt("Adivina el numero del 1 al 100");
if(numeros.includes(Number(elije))){
    alert("Adivinaste el numero "+ elije);
}else{
    alert("No adivinaste el numero "+ elije);
}