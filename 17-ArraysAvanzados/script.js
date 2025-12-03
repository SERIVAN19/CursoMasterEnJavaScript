let frameworks =["ANGULAR", "REACT", "VUE", "ASTRO","NODE","STELVE","SOLID","EXPRESS"];
//Acceso manual
console.log(frameworks[0])
console.log(frameworks[1])
console.log(frameworks[2])
console.log("=======================================================================")

//Acceso con un loop
let control = 0;
while (control<frameworks.length) {
    console.log(frameworks[control]);
    control++;
}

//Acceso con for
document.write("<ol>")
for (let index = 0; index < frameworks.length; index++) {
    document.write("<li>"+frameworks[index]+"</li>");
    
}
document.write("</ol>");


//Bucles para recorrer arrays
let actors = ["Arnold","Stallone","Banderas","Di Caprio","Tom"];
console.log("Listado de actores");

//recorrideno con un for
for (let i = 0; i < actors.length; i++) {
    //console.log(actors[i]);
}

//Bucle for OF
console.log("Listado de actores con for OF");
for(let actor of actors){
    //console.log(actor)
}

//Bucle for IN
console.log("Listado de actores con for IN");
for(let indice in actors){
    //console.log(indice,actors[indice])
}

//Bucle for each
console.log("Listado de actores con for each");
actors.forEach((actor,indice) => {
    //console.log(actor,indice)
});
//For each simplificado
actors.forEach(actor => {
    //console.log(actor)
});

//Bucle map
console.log("Listado de actores con bucle map");
let nuevosActores = actors.map(actor => {
    //console.log(actor);
    //return actor + " Hollywood "
});
document.write(nuevosActores);


//ARRAYS MULTIDIMENSIONALES
let categorias = ["Lucha","Deportes","Acción","Sandbox","Carreras"];
let titulos = ["Tekken","Fifa","Max Payne 3","GTA 6", "nfs"];
let videojuegos = [categorias,titulos];
console.log(videojuegos[1][1]);//Accediendo al juego
console.log(videojuegos[0][1]);//Accediendo a la categoria

//ARRAYS BIDIMENSIONALES
let tabla = [
    ["Producto","Cantidad","Precio"],
    ["Pc",          2,          350],
    ["SmartPhone",  4,          120],
    ["Impresora",  10,           57]
];
console.table(tabla); //IMPRIME UNA TABLA
//console.log(tabla[2][0],tabla[2][2]);

//Imprimiendo una tabla en el html
document.write("<table border=1>");
tabla.forEach(fila => {
    document.write("<tr>");
    fila.forEach(columna => {
        document.write("<td>"+columna+"</td>");
    });
    document.write("</tr>");
});
document.write("</table>");

//ARRAY TRIDIMENSIONAL
console.log("=======================================================================")
let cartaRestaurante = [
    ["Plato","Cantidad","Precio","Tamaño"],
    ["Pizaa",          2,          [8,10,14], ["Pequeño","Mediano","Grande"]],
    ["Burger",         4,          [9,11,15], ["Pequeño","Mediano","Grande"]],
    ["Paella",        10,          [7,9,13] , ["Pequeño","Mediano","Grande"]]
];
for(let menu of cartaRestaurante){
    for(let elemento of menu){
        console.log(elemento);
        if(Array.isArray(elemento)){
            for(let subElemento of elemento){
                console.log(subElemento);
            }
        }
    }
}