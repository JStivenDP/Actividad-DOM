const divInfo = document.getElementById("info");
console.log("Texto dentro del div info:", divInfo.textContent);

const parrafoDetalle = document.querySelector(".detalle");
parrafoDetalle.textContent = "Este es un detalle modificado";

const todosParrafos = document.querySelectorAll("p");
todosParrafos.forEach(parrafo => {
    parrafo.style.backgroundColor = "lightblue";
});