//HOME.JS es un archivo que contiene la funcion para renderizar la pagina de inicio

export function renderHome() { // esta funcion se encarga de renderizar la pagina de inicio
  document.querySelector("#app").innerHTML = `
    <section class="hero">
      <p class="eyebrow">Tu vecino amigable</p>
      <h1>Chat con Spider-Man</h1>
      <p>
        Peter Parker está disponible para conversar. No prometemos que responda mientras pelea con el Duende Verde... pero hará su mejor esfuerzo.
      </p>

      <a class="button button-primary" href="/chat" data-link>
        Empezar a chatear
      </a>
    </section>
  `; // renderizamos la pagina de inicio
}