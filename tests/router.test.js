// @vitest-environment jsdom

import { beforeEach, describe, expect, it } from "vitest";
import { router } from "../src/router.js";

describe("router", () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <nav>
        <a href="/" data-link>Inicio</a>
        <a href="/chat" data-link>Chat</a>
        <a href="/about" data-link>Acerca de</a>
      </nav>
      <main id="app"></main>
    `;
    window.history.replaceState({}, "", "/");
  });

  it("renderiza la vista de inicio cuando la ruta es /home", () => {
    window.history.replaceState({}, "", "/home");

    router();

    expect(document.querySelector("#app")?.textContent).toContain("Chat con Spider-Man");
  });
});
