import { describe, expect, it } from "vitest";
import { buildPayload, getCharacter, isValidPayload } from "../src/engine/payload.js";

describe("payload", () => {
  it("usa Spider-Man como personaje predeterminado", () => {
    const character = getCharacter("personaje-inexistente");

    expect(character.name).toBe("Peter Parker / Spider-Man");
    expect(character.systemPrompt).toContain("Peter Benjamin Parker");
  });

  it("construye un payload válido para Gemini", () => {
    const messages = [{ role: "user", content: "Hola, Spidey" }];
    const payload = buildPayload(getCharacter("spiderman"), messages);

    expect(payload).toMatchObject({
      model: "gemini-3.5-flash",
      messages,
      max_tokens: 1024,
      temperature: 0.7,
    });
    expect(payload.system).toContain("Spider-Man");
    expect(isValidPayload(payload)).toBe(true);
  });

  it("rechaza payloads con roles inválidos", () => {
    expect(isValidPayload({
      model: "gemini-3.5-flash",
      system: "Instrucciones",
      messages: [{ role: "system", content: "No válido" }],
    })).toBe(false);
  });
});
