// Crear Array
let vacio = new Array(4);
console.log(vacio);

let dispositivos = ["pc","laptop","tablet","smartwatch","Nintendo","Headset"];
//Longitud de un arrray
console.log(dispositivos.length);
//Aladir elementos
dispositivos.push("ps5");
//Eliminar ultimo elemento
dispositivos.pop();
//Agregar elementos al principio de un array
dispositivos.unshift("ps4");
//Elimina el primer elemento de un array
dispositivos.shift();
//Busqueda de elementos en un array, retorna el index
let indice =dispositivos.indexOf("laptop");
console.log("Indice: "+indice);
//Busqueda para ver si existe, retorna un boolean
let existe =  dispositivos.includes("tablet");
console.log("Existe? : "+existe);
//Filtrar array
let dispositivosConA = dispositivos.filter(dispositivo =>{
    let resultado = false;
    if(dispositivo.includes("a")){
        resultado = true;
    }
    return resultado;
})
console.log("Dispositivos con a: "+ dispositivosConA);
console.log(dispositivos);



//Reduce
console.log("Reduce ---------------------------");
let reducir = dispositivos.reduce((total, actual) => total + ", "+ actual);
console.log(reducir)

//Ordenar
let productos = ["Almanaque","Batidora","cenicero","freidora","alacena","cocina"]
productos.sort();
console.log(productos);

//Revertir
productos.reverse();
console.log(productos);

//Combinar arrays
let union = dispositivos.concat(productos);
console.log("Union " +union);

//Convertir en cadena
let etiquetas = dispositivos.join(", ");
console.log(etiquetas);

//Copiar porcionde array
let misGadgetsFavs = dispositivos.slice(3,5);
console.log("Mis favoritods "+ misGadgetsFavs);

//Busqueda
let buscar = dispositivos.find(dispositivo => dispositivo.length > 5);
console.log(buscar);

//find index
let buscarIndice =  dispositivos.findIndex(dispositivo => dispositivo.length > 5);
console.log("Buscar Indice: "+ buscarIndice);

//Some
let letrasE = dispositivos.some(dispositivo => dispositivo.includes("e"));
console.log("letrasE: " +letrasE);

//Aplanar
let anios = [
    [1990, 1991, 1992],
    [2001, 2002, 2005],
    [2010, 2011, 2015, [2020, 2021, 2024, [2025, 2026, 2027]]]
];
let plana = anios.flat();
console.log("Plana: " + plana);

//CopyWithim
let fechas = ["19-02-1991 ","20-03-1995 ","25-03-2000 ","20-05-2020 "];
fechas.copyWithin(0,3);
console.log("Fechas: "+fechas);

//Convertir string en array
let nombre = "Sergio"
let arrayString = Array.from(nombre);
console.log(arrayString);

//Desestructuracion
let[uno, dos, tres] = [1,2,3];
console.log("Desestructuracion: "+ uno);


//Expandir arrays
let array1 = [1,2,3];
let array2 = [4,5,6];
let arrayCompleto = [...array1, ...array2];
console.log("Array completo: "+ arrayCompleto);

//Array a String
console.log(dispositivos.toString());

//String a array
let frase = "Bienvenido al curso de javascript";
let arregloPalabras = frase.split(" ");//separa por medio del espacio
console.log("String a array "+arregloPalabras);

//Pasar a SEO slug
let slug = arregloPalabras.join(" ").toLowerCase();
console.log("slug: "+ slug);