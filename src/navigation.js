import { navigateTo } from "./router.js";

export function setupLinkInterception() { // Esta función configura la interceptación de clics en enlaces dentro del documento para manejar la navegación de manera personalizada, evitando que el navegador recargue la página y permitiendo que la aplicación maneje la navegación internamente.
  document.addEventListener("click", (event) => { // Escucha el evento "click" en el documento y ejecuta la función proporcionada cuando ocurre un clic. La función verifica si el clic fue en un enlace y, si es así, maneja la navegación de manera personalizada.
    const link = event.target.closest("a"); // Busca el elemento más cercano al objetivo del clic que sea un enlace (<a>). Si no se encuentra ningún enlace, devuelve null. Esto permite manejar clics en enlaces anidados dentro de otros elementos.
    if (!link) return; // Si no se encontró ningún enlace, sale de la función sin hacer nada.

    const href = link.getAttribute("href"); //  Obtiene el valor del atributo "href" del enlace, que representa la URL a la que apunta el enlace. Si el enlace no tiene un atributo "href", devuelve null.
    if (!href) return;

    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; // Si se presionó alguna tecla modificadora (Meta, Ctrl, Shift o Alt) durante el clic, sale de la función sin hacer nada. Esto permite que los usuarios abran enlaces en nuevas pestañas o ventanas utilizando combinaciones de teclas estándar.
    if (link.target === "_blank") return; // Si el enlace tiene un atributo "target" con el valor "_blank", sale de la función sin hacer nada. Esto permite que los enlaces que se abren en nuevas pestañas o ventanas funcionen normalmente.
    if (href.startsWith("#")) return; // Si el enlace es un ancla dentro de la misma página, sale de la función sin hacer nada.
    if (href.startsWith("mailto:") || href.startsWith("tel:")) return; // Si el enlace es un enlace de correo electrónico o teléfono, sale de la función sin hacer nada.

    event.preventDefault(); // Evita que el navegador realice la acción predeterminada del clic en el enlace, que normalmente sería navegar a la URL especificada en el atributo "href". Esto permite que la aplicación maneje la navegación de manera personalizada sin recargar la página.
    navigateTo(href); // Llama a la función navigateTo con la URL del enlace para manejar la navegación de manera personalizada dentro de la aplicación, actualizando la vista según la URL proporcionada sin recargar la página.
  });
}