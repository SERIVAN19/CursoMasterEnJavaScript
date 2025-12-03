/**
 Ejercicio 32

 Crea una lista de la compra en la que el ususario pueda 
 añadir nuevos productos para comprar con un campo de texto y un boton.

 Cada vez que se añada un producto, este aparece en la lista
 con un boton para eliminarlo

 El usuario podra añadir tantos productos como quiera.
 Cada producto añadido tiene un boton para borrarlo de la lista.
 */
let nuevoProducto = document.querySelector("#nuevoProducto");
let btnAgregar = document.querySelector("#agregar");
let listaCompra = document.querySelector("#listaCompra");

btnAgregar.addEventListener("click", () => {
    let productoParaAgregar = nuevoProducto.value.trim();
    if(productoParaAgregar){

        //Crea el elemento li
        const productoFinal = document.createElement("li");
        productoFinal.textContent = productoParaAgregar;

        //Crear boton de eliminar
        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Borrar";
        btnEliminar.addEventListener("click",() => {
            productoFinal.remove();
        });
        productoFinal.appendChild(btnEliminar);

        //Añade el li l ul
        listaCompra.appendChild(productoFinal);
        nuevoProducto.value = "";
    }
});