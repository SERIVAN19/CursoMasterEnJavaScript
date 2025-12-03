/*Ejercicio 29
Crea una funcion que reciba una palabra y devuelva
 cuantas vocales contiene
 */
function misVocales(palabra){
    const vocales = "aeiouAEIOU";
    let contador = 0;
    for(let letra of palabra){
        if(vocales.includes(letra)){
            contador++;
        }
    }
    return contador;
}

let palabra = prompt("Por favor introduce una palabra");
//Llamada a la funcion
console.log(misVocales(palabra));