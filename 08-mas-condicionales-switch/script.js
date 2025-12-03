//Condicional switch
let miDesatuno = 0;
switch (miDesatuno) {
    case 1:
        alert("Huevos rancheros");
        break;
    case 2:
        alert("caldeo de costilla");
        break;
    case 3:
        alert("caldeo de huevo");
        break;
    default:
        alert("Opcion no valida");
}

let miAlmuerzo = "Lengua";
switch (miAlmuerzo) {
    case "Lengua":
        alert("Lengua en salsa");
        break;
    case "Pata":
        alert("Pata de res");
        break;
    case "Sobrebarriga":
        alert("Sobrebarriga");
        break;
    default:
        alert("Opcion no valida");
}

//Condicional ternario
let nombre ="Sergio";
let edad = 17;
let resultado =(edad >= 18)? "Es mayor de edad":"Menor de edad";
alert(resultado);

//Diferencia entre var y ler (alcance y bloque)

if ("hola" == "hola") {
    var curso = "Master en CSS3 Avanzado";
}

