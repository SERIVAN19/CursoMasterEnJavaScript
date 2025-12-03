//Bucle while
let i=0;
while(i<=10){
    console.log(i)
    i++;   
}


let year = 1990;
let objetivo = 2177;
let interferncia = 2117;
while(year <= 2177){
    console.log("Estamos ahora en el año: "+year);
    if(year === interferncia){
        break;
    }
    year++;
}



//Do while
let j =10;
do {
    console.log(j)
    j++;
} while (j<=5);