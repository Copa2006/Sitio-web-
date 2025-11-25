// Mensaje en consola al cargar la página
console.log("Bienvenido al sitio de Utensilios de Cocina");

// Evento al hacer clic en un utensilio
document.querySelectorAll('.product').forEach(item => {
    item.addEventListener('click', () => {
        alert("Has seleccionado un utensilio de cocina.");
    });
});