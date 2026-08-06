import { describe, expect, it } from "vitest";
import {
  appendAssistantMessage,
  appendUserMessage,
  getTrimmedHistory,
  resetHistory,
} from "../src/engine/history.js";

describe("history", () => {
  it("agrega mensajes sin modificar el historial original", () => {
    const history = [{ role: "user", content: "Hola" }];
    const next = appendAssistantMessage(history, "¡Hola!");

    expect(next).toEqual([
      { role: "user", content: "Hola" },
      { role: "assistant", content: "¡Hola!" },
    ]);
    expect(history).toHaveLength(1);
  });

  it("agrega un mensaje del usuario", () => {
    expect(appendUserMessage([], "¿Cómo estás?")).toEqual([
      { role: "user", content: "¿Cómo estás?" },
    ]);
  });

  it("conserva solamente los mensajes más recientes", () => {
    const messages = [1, 2, 3, 4].map((content) => ({ role: "user", content }));

    expect(getTrimmedHistory(messages, 2)).toEqual(messages.slice(2));
  });

  it("reinicia el historial", () => {
    expect(resetHistory()).toEqual([]);
  });
});
