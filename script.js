
// BUSCADOR DE CONSEJOS

const buscador = document.getElementById("busqueda");
const tarjetas = document.querySelectorAll(".tarjeta");
const mensaje = document.getElementById("sin-resultados");

buscador.addEventListener("input", function () {

    const texto = buscador.value.toLowerCase().trim();

    let resultados = 0;

    tarjetas.forEach(function (tarjeta) {

        const contenido =
            tarjeta.innerText.toLowerCase() + " " +
            tarjeta.dataset.tema.toLowerCase();

        if (contenido.includes(texto)) {
            tarjeta.style.display = "block";
            resultados++;
        } else {
            tarjeta.style.display = "none";
        }

    });

    mensaje.hidden = resultados !== 0;

});