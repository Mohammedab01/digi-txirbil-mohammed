// Busca el botón y el menú en la página actual.
const botonMenu = document.querySelector("#boton-menu");
const menuPrincipal = document.querySelector("#menu-principal");

// Al pulsar el botón, muestra u oculta las opciones del menú.
if (botonMenu && menuPrincipal) {
  botonMenu.addEventListener("click", function () {
    const menuEstaOculto = menuPrincipal.classList.contains("hidden");

    if (menuEstaOculto) {
      menuPrincipal.classList.remove("hidden");
      botonMenu.setAttribute("aria-expanded", "true");
    } else {
      menuPrincipal.classList.add("hidden");
      botonMenu.setAttribute("aria-expanded", "false");
    }
  });
}
