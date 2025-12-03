const ancho = window.screen.width;
const altura = window.screen.height;

let ventana = document.querySelector("#ventana");
const arribaIzq = document.querySelector("#arribaIzq");
const arribaDer = document.querySelector("#arribaDer");
const abajoIzq = document.querySelector("#abajoIzq");
const abajoDer = document.querySelector("#abajoDer");

let miVentana = null;

ventana.addEventListener("click", () => {
    miVentana = window.open("", "Nueva ventana", "width=400,height=400");
});

arribaIzq.addEventListener("click", () => {
    if (miVentana) {
        window.moveTo(0, 0)
    }
});

arribaDer.addEventListener("click", () => {
    if (miVentana) {
        window.moveTo(ancho - miVentana.outerWidth, 0);
    }
});