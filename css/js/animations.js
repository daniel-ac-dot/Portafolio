
const titulo = document.querySelector(".espacio h1");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            titulo.classList.add("visible");
            observer.unobserve(titulo);
        }

    });

}, {
    threshold: 0.3
});

observer.observe(titulo);
