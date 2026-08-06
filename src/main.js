import { router } from "./router.js";
import { setupLinkInterception } from "./navigation.js";

window.addEventListener("popstate", router); // Escucha el evento "popstate" en la ventana, que se dispara cuando el usuario navega hacia atrás o hacia adelante en el historial del navegador. Cuando esto ocurre, llama a la función router para manejar la navegación y actualizar la vista según la URL actual.
window.addEventListener("hashchange", router); // Escucha cambios de hash para navegación en Live Server.
setupLinkInterception(); // Llama a la función setupLinkInterception para interceptar los clics en los enlaces de la página y manejar la navegación de manera personalizada, evitando que el navegador recargue la página y permitiendo que la aplicación maneje la navegación internamente.

if ((window.location.pathname === "/src/index.html" || window.location.pathname === "/index.html" || window.location.pathname === "/src") && !window.location.hash) {
	window.location.hash = "#/home";
}

router(); // Llama a la función router para manejar la navegación inicial y renderizar la vista correspondiente según la URL actual cuando se carga la página por primera vez.
