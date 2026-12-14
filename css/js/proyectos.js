
const proyectos = document.querySelectorAll(".proyecto-card");

proyectos.forEach(proyecto => {

    const diana = proyecto.querySelector(".diana-trigger");
    const cerrar = proyecto.querySelector(".cerrar-proyecto");

    // Abrir cartel
    diana.addEventListener("click", () => {

        // Cerrar los demás carteles
        proyectos.forEach(otroProyecto => {
            otroProyecto.classList.remove("activo");

            otroProyecto.querySelector(".diana-trigger")
                .setAttribute("aria-expanded", "false");
        });

        proyecto.classList.add("activo");
        diana.setAttribute("aria-expanded", "true");

    });

    // Cerrar cartel
    cerrar.addEventListener("click", () => {

        proyecto.classList.remove("activo");
        diana.setAttribute("aria-expanded", "false");

    });

});
