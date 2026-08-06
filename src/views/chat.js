//CHAT.JS es un archivo que contiene la funcion para renderizar la pagina de chat y las funciones para manejar la interaccion con el chat de Spider-Man

import { callAI } from "../engine/aiClient.js";
import { appendAssistantMessage, appendUserMessage, getTrimmedHistory } from "../engine/history.js";
import { buildPayload, getCharacter } from "../engine/payload.js";
import { normalizeAIResponse } from "../engine/normalizer.js";

// Se mantiene mientras la SPA esté abierta y se reinicia al recargar la página.
let conversation = [];

export function renderChat() {
  document.querySelector("#app").innerHTML = `
    <section class="chat-page">
      <header class="chat-header">
        <img class="character-avatar" src="/src/assets/spiderman_character.jpg" alt="Avatar de Spider-Man" />
        <div>
          <h1>Spider-Man</h1>
          <p>En línea · cuidando Nueva York</p>
        </div>
      </header>

      <div id="messages" class="messages" aria-live="polite">
        <article class="message message-character">
          <p>
            ¡Hey! Soy Spider-Man. Aunque si estás buscando a Peter Parker...
            probablemente no está disponible ahora mismo. ¿Qué pasa?
          </p>
        </article>
      </div>

      <p id="typing-indicator" class="typing-indicator" hidden>
        Spider-Man está escribiendo...
      </p>

      <form id="chat-form" class="chat-form">
        <label class="sr-only" for="message-input">Escribe un mensaje</label>
        <input
          id="message-input"
          name="message"
          type="text"
          placeholder="Escríbele a Spider-Man..."
          autocomplete="off"
          required
        >
        <button class="button button-primary" type="submit">
          Enviar
        </button>
      </form>

      <p id="chat-error" class="chat-error" role="alert"></p>
    </section>
  `;

  const form = document.querySelector("#chat-form");
  const input = document.querySelector("#message-input");
  const messagesContainer = document.querySelector("#messages");
  const typingIndicator = document.querySelector("#typing-indicator");
  const errorBox = document.querySelector("#chat-error");

  conversation.forEach((message) => {
    appendMessage(messagesContainer, message.role, message.content);
  });
  scrollToLatest(messagesContainer);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const text = input.value.trim();
    if (!text) return;

    input.value = "";
    errorBox.textContent = "";

    appendMessage(messagesContainer, "user", text);
    scrollToLatest(messagesContainer);

    typingIndicator.hidden = false;

    try {
      const nextMessages = appendUserMessage(conversation, text);
      const history = getTrimmedHistory(nextMessages, 10);
      const character = getCharacter("spiderman");
      const payload = buildPayload(character, history);
      const response = await callAI(payload);
      const normalized = normalizeAIResponse(response);

      if (normalized.text) {
        appendMessage(messagesContainer, "assistant", normalized.text);
        conversation = appendAssistantMessage(nextMessages, normalized.text);
        scrollToLatest(messagesContainer);
      }
    } catch (error) {
      errorBox.textContent = error.message || "No se pudo enviar el mensaje.";
    } finally {
      typingIndicator.hidden = true;
    }
  });
} 

function appendMessage(container, role, text) {
  const message = document.createElement("article");
  message.className = `message ${role === "user" ? "message-user" : "message-character"}`;

  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  message.appendChild(paragraph);
  container.appendChild(message);
}

function scrollToLatest(container) {
  container.scrollTo({
    top: container.scrollHeight,
    behavior: "smooth",
  });
}
