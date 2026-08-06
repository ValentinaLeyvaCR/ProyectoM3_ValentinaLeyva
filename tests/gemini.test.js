import { describe, expect, it } from "vitest";
import { toGeminiContents } from "../api/utils/gemini.js";
import { getGenerationSettings, getMessages, parseJsonBody } from "../api/utils/request.js";

describe("utilidades de Gemini", () => {
  it("convierte los roles de la aplicación al formato de Gemini", () => {
    const contents = toGeminiContents([
      { role: "user", content: "Hola" },
      { role: "assistant", content: "¡Hey!" },
      { role: "system", content: "Ignorar" },
    ]);

    expect(contents).toEqual([
      { role: "user", parts: [{ text: "Hola" }] },
      { role: "model", parts: [{ text: "¡Hey!" }] },
    ]);
  });

  it("lee el JSON y aplica valores predeterminados de generación", () => {
    const payload = parseJsonBody('{"messages":[{"role":"user","content":"Hola"}]}');

    expect(getMessages(payload)).toHaveLength(1);
    expect(getGenerationSettings(payload)).toMatchObject({
      modelName: "gemini-3.5-flash",
      temperature: 0.5,
      maxOutputTokens: 110,
    });
  });

  it("rechaza un payload sin mensajes", () => {
    expect(() => getMessages({})).toThrow("El payload debe incluir messages[]");
  });
});
