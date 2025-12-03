/*
Ejercicio 33

Crea un programa donde tengas un boton que cuente cuantas veces lo has pulsado.

Cuando llegue a 17 clicks, se muestre un mensaje de limite alcanzado

Si se sobrepasa el contador se resetea y el contador comienza de nuevo.
*/
let contador = 0;
let numeroClicks = document.querySelector("#numeroClicks");
let cuentaCliks = document.querySelector("#cuentaCliks");

cuentaCliks.addEventListener("click", () =>{
    contador++;
    numeroClicks.textContent = contador + " Clicks ";
    if(contador >= 17){
        numeroClicks.textContent = contador + " Numero de Clicks superado ";
        contador = 0;
    }
})