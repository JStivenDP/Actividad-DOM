document.querySelectorAll('.ejercicio').forEach(btn => {
    btn.addEventListener('click', function() {
        document.getElementById('visor-ejercicio').style.display = 'block';
        document.getElementById('iframe-ejercicio').src = this.dataset.url;
    });
});

document.getElementById('cerrar-visor').addEventListener('click', function() {
    document.getElementById('visor-ejercicio').style.display = 'none';
    document.getElementById('iframe-ejercicio').src = '';
});