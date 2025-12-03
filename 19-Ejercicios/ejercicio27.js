/**Ejercicio 27
 * Crea un array de personajes de peliculas y clasificalos en
 * grupos (heroes, villanos, etc.).
 * Muestra un mjs para cada grupo.
 */
const personajes = ["V:Joker","H:Batman","V:Duende Verde","H:Spiderman","V:Sauron"];
let heroes = personajes.filter(personaje => personaje.startsWith("H:"));
let villanos = personajes.filter(personaje => personaje.startsWith("V:"));
console.log("Heroes: "+heroes+ " y los Villanos son: "+villanos);


console.log("Villanos: ");
villanos.forEach(villano => {
    console.log(villano.slice(2));
});