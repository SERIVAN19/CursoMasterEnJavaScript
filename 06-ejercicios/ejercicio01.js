/**
 Ejercicio 1:
 Calcula cuantas horas le llevaria llegar a la luna en una nave espacial y 
 guarda el resultado en una variable

 la distancia desde la tierra hasta la luna es de 384.400 kilometros

 la velocidad de la nave es de 1225 Kilometros por hora.
 */

 let disTierraLuna = 384400;
 let velNave = 1225;
 let horas = disTierraLuna/velNave;
 alert("Horas hasta la luna "+Math.ceil(horas));
 alert("Dias hasta la luna "+ Math.ceil(horas/24));
 