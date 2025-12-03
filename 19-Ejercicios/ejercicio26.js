/**Ejercicio 26
 * Dado un array de palabras, cuenta cuantas letras tiene
 * cada palabra y crea un nuevo array que contenga solo
 * esos numeros
 */
function cuentaLetras(dstos){
    let nuevosDatos = dstos.map(elemento => elemento.length);
    return nuevosDatos;
}

const frutas =["naranja","manzana","sandia","cereza"];

document.write("<h2>"+cuentaLetras(frutas)+"</h2>");