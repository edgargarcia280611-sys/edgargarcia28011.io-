const musica = document.getElementById("musica");
const boton = document.getElementById("btnMusica");

boton.addEventListener("click", () => {

    musica.play();

    boton.style.display = "none";

});