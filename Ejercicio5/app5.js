function mostrarAlerta() {
    alert("¡Botón clickeado!");
}

const botonClick = document.querySelector("#clickMe");
const botonQuitar = document.querySelector("#removeEvent");

botonClick.addEventListener("click", mostrarAlerta);

botonQuitar.addEventListener("click", function() {
    botonClick.removeEventListener("click", mostrarAlerta);
    alert("Evento eliminado. Ahora el primer botón no hace nada.");
});