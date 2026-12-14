function upDate(previewPic) {
    console.log("El mouse está sobre una imagen.");

    console.log("Texto alternativo:", previewPic.alt);
    console.log("Fuente de imagen:", previewPic.src);

    document.getElementById("image").innerHTML = previewPic.alt;

    document.getElementById("image").style.backgroundImage =
        "url('" + previewPic.src + "')";
}

function unDo() {
    console.log("El mouse ha salido de la imagen.");

    document.getElementById("image").style.backgroundImage = "url('')";

    document.getElementById("image").innerHTML =
        "Hover over an image below to display here.";
}
