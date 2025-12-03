//FUNCIONES ANONIMAS
//Es una funcion sin nombre
const saludo = function(nombre = ""){
    alert("Hola "+nombre);
}


//FUNCIONES DE CALLBACK
//Se pasan como parametro de otra funcion, para que la otra funcion las ejecute
let veces =0;
/*setInterval(function(){
    veces++;
    console.log("Se ha ejecutado el timeout "+veces+" veces")
},3000);//Repeticion en mili segundos
*/

//setInterval(saludo,2000);

//Funciones de callback avanzadas
function restame(n1, n2, mostrar, multiplicarportres){
    let resta = n1-n2;
    mostrar(resta);
    multiplicarportres(resta);
    return resta;
}
restame(20,5,function(resultado){
    document.write(resultado);
},
function (resultado) {
    document.write("<br>" + resultado*3);
});



//AMBITO DE LAS VARIABLES ( SCOPE )
//Global
let web = "sergio.com";
function mostrar(){
    alert(web);
    let nombre = "Sergio Ivan Bueno Ardila";
    alert(nombre);
}
mostrar();
console.log(nombre);
if(true){
    let saludo = "saludando desde javascript";
    console.log(saludo);
}
//console.log(saludo);   // mo se puede ver fuera del bloque



//HOISTING
console.log(coche);// si se declara con Var no se puede llamar antes de declararla
var coche ="Ferrari testarosa";
console.log(moto);// si se declara con let si se puede llamar antes de la declaracion
let moto = "ducati multiextrada";



//FUNCIONES FLECHA
//definir funcion
let nuevoCurso =  () => {
    console.log("100 proyectos de desarrollo web con html, css y javascript");
};
nuevoCurso();
//utilizar en un callback
setTimeout(()=>{
    console.log("estoy usando una funcion  flecha");
},2000);
