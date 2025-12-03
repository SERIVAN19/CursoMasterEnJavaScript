//Condicional If
//Si A es igual a B entonces haz algo

//Ejemplo 1
let estaLloviendo =  false;

if (estaLloviendo) {
    alert("Llevar paraguas")
} else {
    alert("salir sin paraguas")
}

//Ejemplo 2 hamburguesa con cebolla si o no
let conCebolla =  false;

if (conCebolla) {
    alert("Si, con cebolla");
} else {
    alert("no, sin cebolla");
}

//Ejemplo 3 alumno mator de edad
let nombre =  "Sergio";
let edad = 81;

if (edad >= 18) {
    alert("Puede tomar el curso en programacion");
    if (edad < 20) {
        alert("es adolescente");
    }else if(edad >= 70){
        alert("Eres un anciano");
    }else{
        "Es un adulto";
    }
} else {
    alert("no, puede tomar el curso en programacion");
}

//Buen tiempo
let buenTiempo = true;

if(buenTiempo){
    console.log("Puedo salir al parque...")
}else{
    console.log("No puedo salir al parque...")
}

//Ejercicio 5
let year = 2007;
if (year >= 2000 && year <=2030) {
    console.log("Estamos en la era moderna");
} else if(year > 2030){
    console.log("Estamos en la era posmoderna");
}else{
    console.log("Estamos en la era antigua");
}

//Ejercicio 5

if (year == 2007 || year == 2017) {
    console.log("Termnia en 7");
}else{
    console.log("No termnia en 7");
}