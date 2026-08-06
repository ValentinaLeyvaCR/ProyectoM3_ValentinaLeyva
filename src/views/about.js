// ABOUT:JS es un archivo que contiene la funcion renderAbout, la cual se encarga de renderizar la pagina de about cuando el usuario intenta acceder a la ruta /about en la aplicacion. 
// Esta funcion se exporta para poder ser utilizada en otros archivos del proyecto.        

export function renderAbout() { // esta funcion se encarga de renderizar la pagina de about
  document.querySelector("#app").innerHTML = `
    <section class="content-page">
      <p class="eyebrow">Detrás de la máscara</p>
      <h1>No todo es lanzar telarañas</h1>

      <p>
       Peter Parker hace malabares entre salvar Nueva York, entregar fotos al Daily Bugle y tratar de no reprobar la universidad. Si tarda un poco en responder, probablemente estaba colgado de una telaraña... o del transporte público.
      </p>

      <p>
        Aquí puedes hablar de lo que quieras: videojuegos, ciencia, películas o incluso pedir consejos. Solo hay tres temas prohibidos: su identidad secreta, cómo paga el alquiler y por qué siempre destruye medio vecindario. Esas respuestas siguen en desarrollo.
      </p>

      <a class="button button-secondary" href="/home" data-link>
        Volver al inicio
      </a>
    </section>
  `; // renderizamos la pagina de about
}