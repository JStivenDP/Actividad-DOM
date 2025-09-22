const inputTarea = document.getElementById("nuevaTarea");
const botonAgregar = document.getElementById("agregarTarea");
const listaTareas = document.getElementById("listaTareas");

function agregarTarea() {
    const texto = inputTarea.value.trim();
    
    if (texto === "") {
        alert("Por favor, escribe una tarea");
        return;
    }
    
    const tareaDiv = document.createElement("div");
    tareaDiv.className = "tarea";
    
    const textoTarea = document.createElement("span");
    textoTarea.textContent = texto;
    textoTarea.className = "texto-tarea";
    
    const botonCompletar = document.createElement("button");
    botonCompletar.innerHTML = "✓";
    botonCompletar.className = "completar";
    botonCompletar.addEventListener("click", function() {
        textoTarea.classList.toggle("completada");
        if (textoTarea.classList.contains("completada")) {
            botonCompletar.style.backgroundColor = "green";
        } else {
            botonCompletar.style.backgroundColor = "orange";
        }
    });
    
    const botonEliminar = document.createElement("button");
    botonEliminar.innerHTML = "X";
    botonEliminar.className = "eliminar";
    botonEliminar.addEventListener("click", function() {
        if (confirm("¿Estás seguro de que quieres eliminar esta tarea?")) {
            tareaDiv.remove();
        }
    });
    
    tareaDiv.appendChild(textoTarea);
    tareaDiv.appendChild(botonCompletar);
    tareaDiv.appendChild(botonEliminar);
    
    listaTareas.appendChild(tareaDiv);
    
    inputTarea.value = "";
}

botonAgregar.addEventListener("click", agregarTarea);

inputTarea.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        agregarTarea();
    }
});