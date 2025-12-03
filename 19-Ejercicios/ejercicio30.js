/*Ejercicio 30
Calcula el factorial del un numero recibido por prompt
*/
let elFactorial = (numero) => {
    if(numero <= 1){
        return 1;
    }
    let factorial = 1;
    for(let i=2; i <= numero; i++){
        factorial = factorial * i;
    }
    return factorial;
}

//llamar la funcion
console.log(elFactorial(
    Number(prompt("Dime un numero y te digo su factorial", 0)))
);