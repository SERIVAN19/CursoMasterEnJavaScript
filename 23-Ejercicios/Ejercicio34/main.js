let pequena = document.querySelector("#pequena");
let mediana = document.querySelector("#mediana");
let grande = document.querySelector("#grande");

pequena.addEventListener("click",() => {
    window.open("https://www.w3schools.com/", "w3schools"
    ,"width=400,height=400,left=450,top=150");
});

mediana.addEventListener("click",() => {
    window.open("https://www.w3schools.com/", "w3schools"
    ,"width=600,height=600,left=450,top=150");
});
grande.addEventListener("click",() => {
    window.open("https://www.w3schools.com/", "w3schools"
    ,"width=1920,height=1080,left=450,top=150");
});