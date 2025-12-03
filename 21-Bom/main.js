//BOM - Browser Object Model

//Alertas y dialogos
//alert("Hiii!");
//prompt("Ingresa tu edad");

//Window
console.log(window);
console.log(window.innerWidth);//Ancho de la ventana
console.log(window.innerHeight);//Alto de la ventana
console.log(window.closed, window.navigator);//Ancho de la ventana


//Navigator
console.log(navigator.appName);
if(navigator.onLine){
    console.log("Estas en linea")
}else{
    console.log("No estas en linea, conectate a internet")
};


//Location
console.log(location.href);
console.log(location.hostname);

//History
history.back();

//Screen
console.log(screen.width, screen.height);
//ventanas emergentes
let miWeb = window.open("https://www.w3schools.com/", "w3schools"
    ,"width=600,height=500,left=450,top=150"
);