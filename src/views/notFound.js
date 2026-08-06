// NOTFOUND.JS es un archivo que contiene la funcion renderNotFound, la cual se encarga de renderizar la pagina de error 404 cuando el usuario intenta acceder a una ruta que no existe en la aplicacion.
//  Esta funcion se exporta para poder ser utilizada en otros archivos del proyecto.

export function renderNotFound() { // esta funcion se encarga de renderizar la pagina de error 404
  document.querySelector("#app").innerHTML = `
    <section class="content-page not-found">
      <p class="eyebrow">Error 404</p>
      <h1>Esta telaraña no lleva a ninguna parte</h1>
      <p>La página que buscas no existe.</p>

      <a class="button button-primary" href="/home" data-link>
        Volver al inicio
      </a>
    </section>
  `; // renderizamos la pagina de error 404
}