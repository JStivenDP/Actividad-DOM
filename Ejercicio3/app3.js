document.getElementById('crear').addEventListener('click', function() {
    const nuevoParrafo = document.createElement('p');
    nuevoParrafo.textContent = 'Este es un párrafo creado dinámicamente';
    document.body.appendChild(nuevoParrafo);
});

document.getElementById('eliminar').addEventListener('click', function() {
    const primerParrafo = document.querySelector('p');
    if (primerParrafo) {
        primerParrafo.remove();
    }
});