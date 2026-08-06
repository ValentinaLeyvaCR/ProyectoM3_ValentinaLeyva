// ABOUT:JS es un archivo que contiene la funcion renderAbout, la cual se encarga de renderizar la pagina de about cuando el usuario intenta acceder a la ruta /about en la aplicacion. 
// Esta funcion se exporta para poder ser utilizada en otros archivos del proyecto.        

export function renderAbout() { // esta funcion se encarga de renderizar la pagina de about
  document.querySelector("#app").innerHTML = `
    <section class="content-page">
      <p class="eyebrow">Sobre el proyecto</p>
      <h1>Conoce a Spider-Man</h1>

      <p>
        Spider-Man es Peter Parker, un joven héroe de Nueva York que
        combina responsabilidad, humor y una habilidad especial para
        llegar tarde a todo.
      </p>

      <p>
        Esta aplicación usa Google Gemini AI para simular una conversación
        breve y respetuosa con el personaje. La clave de la API se protege
        mediante una Vercel Function.
      </p>

      <a class="button button-secondary" href="/home" data-link>
        Volver al inicio
      </a>
    </section>
  `; // renderizamos la pagina de about
}