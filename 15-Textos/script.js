//Longitud
let nombre = "Sergio Ivan bueno a";
document.writeln(nombre.length+ "<br>");

//Conversion a texto
let numero = 1255; // numero
document.writeln(typeof numero.toString() + "<br>");// convertido a string

//Convertir texto a mayusculas
let web = "sergio.bueno.com";
let webMayus = web.toUpperCase();
document.writeln(webMayus + "<br>");

//Convertir a minusculas
let plato = "PIZZA";
let platoMinus = plato.toLowerCase();
console.log(platoMinus);

//Conseguir una letra concreta
let frase = "Soy muy guay del paraguay";
console.log(frase.charAt(6));

//Comprobar si una cadena tiene dentro otra
let eslogan = "rojo de mi vida, este campeonato dame una alegria";
if (eslogan.includes("vida")) {
    console.log("la palaabra existe")
}else{
    console.log("la palaabra no existe")
}

//Buscar la posicion de una palabra
let mensaje= "estas aprendiendo javascript como un autentico loco";
console.log(mensaje.indexOf("autentico"));
console.log(mensaje.charAt(37));//Comprobar
console.log(mensaje.charAt(38));//Comprobar
console.log(mensaje.charAt(39));//Comprobar

//Extraer parte de un texto
let curso ="Master en java script";
console.log(curso.slice(0,6));// Extrae la palabra master basado en los indices


//Remplazar parte de un texto
//.replace   reemplaza una aparicion
//.replaceALL sustituye todas las aparciones
let pantalla = "Dos tontos muy tontos";
console.log(pantalla.replace("tontos","listos"));// parametro a reemplazar , parametro reemplazado


//Trim o eliminar espacios en blanco
let email="        sergio.bueno@grrenbook.com      "
console.log(email)
console.log(email.trim());//quita espacios en blanco

//Separar cadena por partes en un array
let listacompra = "huevos,hamburguesa,platanos,lechuga";
let listaArray = listacompra.split(",");// se basa en la coma para separar 
console.log(listaArray);

//Extraer parte de un texto
let cursoDos = "Master en react";
console.log(cursoDos.substring(10));

//Concatenar cadenas o unir textos
let ciudad =  "Bucaramanga";
let departamento = "Santander";
let capitalDepartamento = ciudad + " es la capital de "+departamento;
let otraFrase = `mi ciudad es ${ciudad} y esta en ${departamento}`;
otraFrase ="".concat("la nejor ciudad es ", ciudad," y esta en ",departamento);
console.log(otraFrase);
console.log(capitalDepartamento);

//Saber si una frase coienza con una palabra especifica
let fraseDos = "Bienvenido a mi nuevo curso de programacion";
console.log(fraseDos.startsWith("Hola"));

//Saber si una frase acaba con una palabra especifica
let fraseTres = "Bienvenido a mi nuevo curso de programacion";
console.log(fraseDos.endsWith("programacion"));

//Repetir palabras
let mensajito = "JavaScript mola mucho \n";
console.log(mensajito.repeat(2));

//Buscar texto en una cadena
let micadena = "Pablito clavo un clavito";
console.log(micadena.search("clavo"));
console.log(micadena.match("clavo"));
