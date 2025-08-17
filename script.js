// Función para scroll suave al formulario de cotización
function scrollToCotizacion() {
  document.getElementById("cotizacion").scrollIntoView({ behavior: "smooth" });
}

// Animación al hacer scroll en elementos
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  const triggerBottom = window.innerHeight * 0.8;

  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop < triggerBottom) {
      section.style.opacity = "1";
      section.style.transform = "translateY(0)";
    }
  });
});

// Estilos iniciales para animación
sections.forEach(section => {
  section.style.opacity = "0";
  section.style.transform = "translateY(50px)";
  section.style.transition = "all 1s ease-out";
});