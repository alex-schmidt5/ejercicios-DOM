    const titulo = document.getElementById("titulo");
    const boton = document.getElementById("boton");

    boton.addEventListener("click", () => {
    titulo.textContent = "¡Texto cambiado con JavaScript!";
    titulo.classList.toggle("resaltado");
    });
