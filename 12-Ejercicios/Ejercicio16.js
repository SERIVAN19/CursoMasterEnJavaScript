/*
Ejercicio 16
Escribe un programa que muestre la tabla de multiplicar del
 numero que te diga el usuario.
*/
let numUsuario = parseInt(prompt("Ingresa un numero para calcular la tabla de multiplicar", 1))
for (let i = 0; i <= 10; i++) {
    console.log("La tabla del: "+numUsuario+" * "+ i +" = "+(numUsuario*i))  
}