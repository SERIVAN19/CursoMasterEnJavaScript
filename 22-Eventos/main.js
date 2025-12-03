//Eventos


//**************   Eventos del mouse   ****************
//Click
let botoncito = document.querySelector("#botoncito");
botoncito.addEventListener("click", (evento) => {
    alert("Haz dado click al botoncito");
    console.log("Evento"+ evento);
});
console.log(botoncito);
//Evento dobñe click
let botonDoble = document.querySelector("#botonDoble");
botonDoble.addEventListener("dblclick", () =>{
    alert("Has dado dos clicks");
});



//***************   Eventos de mouse (raton)  **********
//Mouseover
let cajaTexto = document.querySelector("#cajaTexto");
cajaTexto.addEventListener("mouseover", () =>{
    console.log("Oh has pasado sobre mi");
});
//Mouseout
cajaTexto,addEventListener("mouseout", () =>{
    console.log("Has salido de mi espacio aereo jajaj");
});
//Mousemove
cajaTexto.addEventListener("mousemove", ()=>{
    console.error("te estas moviendo dentro del boton");
});


//***************    Eventos de teclado   ***************
//evento keydown
let camporTexto = document.querySelector("#campoTexto");
camporTexto.addEventListener("keydown", (evento) =>{
    console.log("Has presionado la tecla: "+ evento.key);
});
//evento keyup
camporTexto.addEventListener("keyup", (event)=>{
    console.log("acabas de soltar la letra: "+ event.key);
});
//keypress
camporTexto.addEventListener("keypress", (eve)=>{
    console.log("Mantienes pulsada la tecla: "+ eve.key);
});


//***************    Eventos de formulario   ***************
//Evento submit
let superFormulario = document.querySelector("#superFormulario");
superFormulario.addEventListener("submit", (evento)=>{
    evento.preventDefault();//Previene que se actualice toda la pagian al ejecutar el submit
    let nombre = document.querySelector("#nombre").value;
    let correo = document.querySelector("#correo").value;
    alert("Tu nombre es: "+nombre+" y tu correo es: "+correo);
});
//Evento imput
let inputNombre = document.querySelector("#nombre");
inputNombre.addEventListener("input", function(){
    console.log("El usuario ha escrito: " + this.value);
});
//Evento change 
let salectGenero = document.querySelector("#genero");
salectGenero.addEventListener("change", ()=>{
    console.warn("Has cambiado el select a: " +salectGenero.value);
});
//Evento focus
let campotEmail = document.querySelector("#correo");
campotEmail.addEventListener("focus", ()=>{
    console.log("Acabas de entra al campo de email");
});
//Evento focus
campotEmail.addEventListener("blur", ()=>{
    console.log("Acabas de salir al campo de email");
});



//*********** Eventos del documento y la ventaba **********/
document.addEventListener("DOMContentLoaded", ()=>{
    //Aqui hago todo mi codido de JS
    console.log("TODO EL DOM ESTE CARGADO");
});
//Evento load
window.addEventListener("load", ()=>{
    console.warn("Toda la web esta cargada");
});
//Evento resize
window.addEventListener("resize", ()=>{
    console.error("Vnetana redimensionada" + window.innerWidth +" "+window,innerHeight);
});
//Evento Scroll
window.addEventListener("scroll", ()=>{
    console.log("Estas en el pixel"+ window.scrollY+" * "+window.scrollX)
});




//Eventos del porta papeles
//Event copy
let portaPapeles = document.querySelector("#portapapeles");
portaPapeles.addEventListener("copy", ()=>{
    alert("Esta prohibido copiar");
});
//Event paste
portaPapeles.addEventListener("paste", ()=>{
    alert("Esta prohibido pegar texto");
});
//Event cut
portaPapeles.addEventListener("cut", ()=>{
    alert("Has cortado el texto");
});
//Event contextMenu (menu contextual)
portaPapeles.addEventListener("contextmenu", ()=>{
    console.warn("El ususario ha abierto el menu contextual");
});


//Dejar de escuchar eventos
let botoncito2 = document.querySelector("#botoncito2");
botoncito2.addEventListener("click", (evento) => {
    alert("Haz dado click al botoncito2");
});

setTimeout(() => {
    botoncito2.removeEventListener("click", );
    alert("Ya no puedes usar el botoncito2");
});


//Propagacion de eventos
let cajaPadre = document.querySelector("#cajaPadre");
let cajaHijo= document.querySelector("#cajaHijo");
cajaPadre.addEventListener("click", ()=>{
    alert("Has tocado el elemento padre");
});
cajaHijo.addEventListener("click", (event)=>{
    event.stopPropagation();
    alert("Has tocado el elemento hijo");
});
