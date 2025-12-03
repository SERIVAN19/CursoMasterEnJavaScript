/*Ejercicio 28
1. Pide 6 numeros por pantalla y colocalos en un array
2. Muestra el array entero (todos sus elementos)
en el cuerpo de la pagina y en la consola
3. Ordenalo y muestralo
4. Invierte su orden y muestralo
5. Muestra cuantos elementos tiene el array
6. Busca uno de los valores que introducido el usuario,
que nos diga si lo encuentra y su indice
7. Refactoriza todo lo posible usando funciones
*/

// 1. Solicitar 6 numeros
let numeros = [];
for(let i=0;i<6;i++){
    Number(numeros.push(prompt("Por favor introduce 6 numeros")));
}
document.write("<h2>"+numeros+"</h2>");
console.log(numeros);

// 2. Mostrar array entero
function mostrar(coleccion){
    document.write("<ul>")
    coleccion.forEach(element => {
        document.write("<li>"+element+"</li>")
    });
    document.write("</ul>")
    return coleccion;
}
console.log(mostrar(numeros));

//3. Ordenar y mostrar
numeros.sort((a, b) => a-b);
mostrar(numeros);


// 4. Invierte el orden y muestralo
numeros.reverse();
mostrar(numeros);


// 5. Muestra cuantos elementos tiene el array
document.write("<p>"+"Elememntos en el array: "+numeros.length+"</p>");

// 6. Buscar uno de los valores que ha introducido el usuario
let busqueda = Number(prompt("digita un numero a buscar dentro del array"));
document.write("<p>"+"Verificar si el elemento esta en el array, retorna el indice: "+numeros.includes(busqueda)+"</p>");