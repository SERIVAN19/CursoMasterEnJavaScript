/*
Ejercicio 14
Un DJ no sabe que genero poner en la fiesta 
preguntale al usuario que genero quiere (pop, rock o rap)
segun lo que prefiea devuelve un mjs diferente
*/
let genero = prompt("que genero desas oir? (pop, rock o rap ")
switch(genero){
    case "rap":
        alert("sonando rap")
        break;
    case "pop":
        alert("sonando pop")
        break;
    case "rock":
        alert("sonando rock")
        break;
    default:
        alert("Opcion no valida")
}



