// API.JS es el archivo principal de la aplicacion, aqui se encuentra la logica del router y las funciones para renderizar las paginas

import { renderAbout } from "./views/about.js";
import { renderChat } from "./views/chat.js";
import { renderHome } from "./views/home.js";
import { renderNotFound } from "./views/notFound.js";


const routes = { // esta es la tabla de rutas
    "/": renderHome, // ruta principal
    "/home": renderHome, // ruta de inicio
    "/chat": renderChat, // ruta del chat
    "/about": renderAbout, // ruta de about
}

export function router() { // esta funcion se encarga de renderizar la ruta correspondiente
    const currentPath = resolveCurrentPath(); // resolvemos la ruta considerando pathname y hash
    const route = routes[currentPath] || renderNotFound; // si la ruta no existe, renderizamos la pagina de error
    route(); // renderizamos la ruta correspondiente
    updateActiveLink(); // actualizamos el link activo
    updateRouteBadge(currentPath); // actualizamos el badge con la ruta activa
}

function resolveCurrentPath() {
    const hashPath = normalizePath((window.location.hash || "").replace(/^#/, ""));
    if (hashPath !== "/") return hashPath;

    const pathname = normalizePath(window.location.pathname || "/");

    // Live Server suele abrir la app en /src/index.html.
    if (pathname === "/src/index.html" || pathname === "/index.html" || pathname === "/src") {
        return "/home";
    }

    return pathname;
}

function normalizePath(path) { // esta funcion se encarga de normalizar la ruta para que no tenga barra al final
    if (!path || path === "/") return "/";
    const trimmed = path.startsWith("/") ? path : `/${path}`;
    return trimmed.length > 1 ? trimmed.replace(/\/$/, "") : trimmed;
}

function updateActiveLink() { // esta funcion se encarga de actualizar el link activo en el menu
    const currentPath = resolveCurrentPath(); // normalizamos la ruta actual

    document.querySelectorAll("nav a").forEach(link => { // recorremos todos los links del menu
        const href = link.getAttribute("href") || "";
        const linkPath = normalizePath(href); // normalizamos la ruta del link

        if (linkPath === currentPath) { // si la ruta es la misma, agregamos la clase active
            link.classList.add("active"); // agregamos la clase active al link
        } else { // si no, removemos la clase active
            link.classList.remove("active"); // removemos la clase active al link
        }
    });
}

function updateRouteBadge(path) { // esta funcion se encarga de actualizar el badge con la ruta activa
    let badge = document.querySelector(".route-badge"); // buscamos el badge en el DOM

    if (!badge) { // si no existe, lo creamos
        badge = document.createElement("span"); // creamos un span para el badge
        badge.className = "route-badge"; // le asignamos la clase route-badge
        document.body.appendChild(badge); // lo agregamos al body
    }

    badge.textContent = `Ruta activa: <span>${path}</span>`; // actualizamos el contenido del badge con la ruta activa
}

export function navigateTo(path) { // esta funcion se encarga de navegar a una ruta
    const currentPath = resolveCurrentPath(); // normalizamos la ruta actual
    const newPath = normalizePath(path); // normalizamos la nueva ruta

    if (currentPath === newPath) { // si la ruta actual es igual a la nueva ruta, no hacemos nada
        return; // salimos de la funcion
    }
    const pathname = normalizePath(window.location.pathname || "/");

    if (pathname === "/src/index.html" || pathname === "/index.html" || pathname === "/src") {
        window.location.hash = `#${newPath}`; // evitamos 404 del servidor cuando no hay fallback de rutas
        return;
    }

    history.pushState(null, "", newPath); // agregamos la nueva ruta al historial del navegador
    router(); // renderizamos la nueva ruta
}