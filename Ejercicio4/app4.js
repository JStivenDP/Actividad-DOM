// Crear el nuevo div
const nuevoDiv = document.createElement('div');
nuevoDiv.textContent = 'Soy un nuevo div';

// Seleccionar el primer div existente
const primerDiv = document.querySelector('div');

// Reemplazar el primer div con el nuevo div
if (primerDiv) {
    primerDiv.parentNode.replaceChild(nuevoDiv, primerDiv);
    console.log('El primer div ha sido reemplazado correctamente.');
}