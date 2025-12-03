//Operadores aritmeticos
let num1 = 12;
let num2 = 44;
let suma = num1+num2;
let resta = num1-num2;
let multiplicacion = num1*num2;
let division = num1/num2;
alert("La suma es: "+suma+"\n"+
    "La resta es: "+resta+"\n");
alert("La multiplicacion  es: "+multiplicacion+"\n"+
    "La division es: "+division+"\n"
);

//Operadores de asignacion
let numerito = 17;
//Numerito = 17 +3 = 20
numerito += 3;

// Operadores de comparacion
let numerazo = 31;
alert(numerazo == "31");
alert(numerazo === "31");
console.log(numerazo != 33);
console.log(numerazo > 5);
console.log(numerazo < 5);
console.log(numerazo <= 31);


//Operadores Logicos
let esMayorDeEdad = true;
let tieneEntrada= true;
alert(esMayorDeEdad&&tieneEntrada +" usando and && ");
alert(esMayorDeEdad||tieneEntrada +" usando or || ");
alert(!esMayorDeEdad);//Usando negacion

//Operadores de cadena
let mensaje1= "Hola";
let mensaje2= "Desde Java Script";
let mensaje_total = mensaje1+mensaje2;
mensaje_total += " Soy Sergio";
console.log(mensaje_total);

//Operadores de Incremento y decremento
let cifra = 1000;
cifra++;
console.log("cifra "+ cifra);
