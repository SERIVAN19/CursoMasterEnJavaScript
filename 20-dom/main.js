//DOM -Document object model
//GetElementById - selecciona elementos por su ID
let caja = document.getElementById("caja");

//Modificar caracteristicas de un elemento seleccionado
caja.innerHTML ="<H2> Sergio </H2>";
/*
caja.style.color = "red";//Modificando estilos css
caja.style.background = "orange";
caja.style.textAlign = "center";
*/
caja.classList.add("cajita");
console.log(caja.innerHTML);


//getElementByClassName - permite seleccionar multiples elementos con una clase
let articulos = document.getElementsByClassName("articulo");
console.log(articulos);
for(let i = 0; i<articulos.length;i++){

    articulos[i].classList.add("articuloBase");
    //Añadir mas HTML
    articulos[i].innerHTML += "<a href='https://www.google.com'>enlace</a>";

    //Añadir un nodo al DOM
    let enlace = document.createElement("a");
    enlace.setAttribute("href", "https://victorrobles.es");
    enlace.setAttribute("target","_blank");
    enlace.style.color="green";
    let textoEnlace = document.createTextNode("Sigue leyendo");
    enlace.append(textoEnlace);
    articulos[i].append(enlace);

    if(i === 0){
        articulos[i].classList.add("articuloAmarillo");
    }
    if(i === (articulos.length)-1){
        articulos[i].classList.add("articuloUltimo");
        articulos[i].innerHTML = "<h2> Keep going </h2>";
    }
}

//GetElementByTagName
let etiquetasArticulo = document.getElementsByTagName("article");
etiquetasArticulo[2].style.backgroundColor ="orange";
console.log("Etiqueta articulo" +etiquetasArticulo);


//RECOMENDABLE: QuerySelector
let seccionArticulos = document.querySelector("#articulos");
seccionArticulos.style.background = "green";
seccionArticulos.style.padding = "20px";
console.log(seccionArticulos);
//Query selector y clases
let primerArticulo = document.querySelector(".articulo");
primerArticulo.style.borderRadius = "100%";


//RECOMENDABLE: QuerySelectorALL
let articuloss = document.querySelectorAll(".articulo")//todos 
articuloss.forEach(articulo => {
    console.log("Articuloss: "+ articulo);
});

//Modificaciones
const tarjeta = document.querySelector("#tarjeta");
console.log(tarjeta);

tarjeta.textContent = "Contenido nuevo de mi tarjeta";
tarjeta.innerHTML = "<strong> Contenido en HTML DE MI TARJETA </strong>";
tarjeta.setAttribute("data-id", 12);//Agregar id
tarjeta.setAttribute("class","class1 class2 class3");//Agregar clases
tarjeta.style.backgroundColor = "orangered";

tarjeta.classList.add("destacar2");//Agregar clase
tarjeta.classList.remove("destacar");//Eliminar clase
tarjeta.classList.toggle("small");

const titular = document.createElement("h2");
titular.textContent = "sta es la tarjeta";

tarjeta.append(titular);//Agregando un elemento