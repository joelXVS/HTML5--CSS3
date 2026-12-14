// Función para actualizar la imagen de vista previa.
function upDate(previewPic) {

    console.log("Evento de imagen activado.");

    console.log("Texto alternativo:", previewPic.alt);
    console.log("Fuente:", previewPic.src);

    document.getElementById("image").textContent = previewPic.alt;

    document.getElementById("image").style.backgroundImage =
        "url('" + previewPic.src + "')";
}

// Función para restaurar la imagen original.
function unDo() {

    console.log("Restaurando la vista previa.");

    document.getElementById("image").style.backgroundImage = "url('')";

    document.getElementById("image").textContent =
        "Pase el ratón o enfoque una imagen para mostrarla aquí.";
}

// Función para agregar tabindex a las figuras.
function tabFocus() {

    console.log("Agregando navegación mediante teclado.");

    let figures = document.querySelectorAll("figure");

    for (let i = 0; i < figures.length; i++) {
        figures[i].setAttribute("tabindex", "0");
    }
}

// Ejecutar la función cuando se cargue la página.
window.addEventListener("load", tabFocus);

// Agregar eventos de ratón y teclado.
document.addEventListener("DOMContentLoaded", function () {

    let images = document.querySelectorAll(".preview");

    for (let i = 0; i < images.length; i++) {

        let figure = images[i].parentElement;

        images[i].addEventListener("mouseover", function () {
            upDate(this);
        });

        images[i].addEventListener("mouseleave", function () {
            unDo();
        });

        figure.addEventListener("focus", function () {
            upDate(images[i]);
        });

        figure.addEventListener("blur", function () {
            unDo();
        });
    }
});
