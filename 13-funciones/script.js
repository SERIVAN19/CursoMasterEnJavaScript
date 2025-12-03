//Funciones
//Una funcion agrupa una serie de instrucciones para poder usarlas varias veces
//Es una agrupacion reutilizable de un conjunto de instrucciones

function saludo(nombre, apelldio = "Vergara") {
    let sal = " Hola mundo!" + nombre + apelldio;
    return "Soy la funcion y soy ejecutada desde JS" + sal;
}
alert(saludo)


let mensaje = saludo(" Sergio ", "Bueno");
saludo(" Ivan ", "Ardila");
saludo(" Albeiro ", "Almeida");
saludo(" Weber ");


alert(mensaje);

console.log("******************************************")
//fUNCION DENTRO DE OTRA FUNCION
//Funcion operaciones
function operaciones(num1, num2) {
    let resultados = {                       //Objeto
        "Suma":(num1+num2),
        "Resta":(num1-num2),
        "Mult":(num1*num2),
        "Division":(num1/num2)
    };
    return resultados;
}
//Funcion porConsola
function porConsola(num1, num2) {
    let resultados = operaciones(num1,num2);     //Instancia del objeto
    console.log("Suma "+ resultados.Suma);
    console.log("Resta "+ resultados.Resta);
    console.log("Multiplicacion "+ resultados.Mult);
    console.log("Division "+ resultados.Division);
    return true;
}
//Funcion porPantalla
function porPantalla(num1, num2) {
    let result = operaciones(num1,num2);
    document.write("<h2> Suma: " + result.Suma + "</h2>");
    document.write("<h2> Resta: " + result.Resta + "</h2>");
    document.write("<h2> Multiplicacion: " + result.Mult + "</h2>");
    document.write("<h2> Division: " + result.Division + "</h2>");
    return true;
}

function calculadora(num1, num2, mostrar = false) {
    if(mostrar == false){
        porConsola(num1,num2);
    }else{
        porPantalla(num1, num2);
    }
    return true;
}

calculadora(5, 8);
calculadora(7, 9, true)


//Parametros REST
function misPeliculas(pelicula1, pelicula2, ...RestoPeliculas){
    document.write(pelicula1);
    document.write(pelicula2);
    document.write(RestoPeliculas); 
    return true;
}
misPeliculas("Batman ","Super Man"," titanic","AntMan" )


//Operador SPREAD
let numeros = [1,2,3,4];
let misNumeros=[...numeros, 5,6,7,8,9,10];   //Uso de SPREAD USANDO ...
console.log(misNumeros);
let misPelisFav = [" Matrix revolution"," Terminator Salvation"];
misPeliculas(...misPelisFav, "Toy Story");