//Array es una lista ordenada de elementos
let nombres =["Sergio","Diego","Peluche"];  //Array

console.log(nombres.length);
for (let i = 0; i < nombres.length; i++) {
    const element = nombres[i];
    console.log(element);
}


let peliculas = new Array("IronMan","BatMan","SuperMan");  //Array
//Acceder a los elementos
console.log(peliculas[2]);
//Modificar elementos array
peliculas[2]= "El desperado";
console.log(peliculas[2]);

//Practica
let elemento = parseInt(prompt("¿Que usuario quieres del Array dame un numero?",0));
if(elemento >= nombres.length){
    alert("ese usuario no existe");
}else{
    alert("El ususario selecionado es "+nombres[elemento]);
};