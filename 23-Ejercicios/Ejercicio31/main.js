/*
Ejercicio 31

Crea un ejercicio con tres luces (rojo, amarillo, verde)
Haz los circulos del semaforo con HTML y CSS.

Cuando un peaton quiere cruzar la calle debe pulsar un boton.
crea un boton para cambiar el color de las luces del semaforo
secuencialmente (de rojo a verde pasando por amarillo)

Entonces el semaforo siempre empieza en rojo.
Cuando haces click en el boton, pasara al amarillo.
al hacer click otra vez, pasa a verde.
*/
let boton = document.querySelector("#btnSemaforo");
let luces = document.querySelectorAll(".luz");
let indice =0;

boton.addEventListener("click", ()=>{
    //retirar las luces activas
    luces.forEach(luz => luz.classList.remove("activa"));
    //Encender una luz
    luces[indice].classList.add("activa");
    //Cambiar el indice para la siguiente luz
    indice++;

    if(indice >= 3){
        indice = 0;
    }
})