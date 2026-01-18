document.addEventListener("DOMContentLoaded", function () {

    const textarea = document.getElementById("respuestaText");
    const boton = document.getElementById("btnResponder");

    if (!textarea || !boton) return;

    textarea.addEventListener("input", function () {
        boton.disabled = textarea.value.trim().length === 0;
    });
});
