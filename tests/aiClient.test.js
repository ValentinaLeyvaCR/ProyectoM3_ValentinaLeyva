import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { callAI } from "../src/engine/aiClient.js";

describe("callAI", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("envía el payload al endpoint con POST", async () => {
    const payload = { messages: [{ role: "user", content: "Hola" }] };
    const successResponse = {
      ok: true,
      status: 200,
      json: vi.fn().mockResolvedValue({ content: [{ type: "text", text: "¡Hola!" }] }),
    };

    fetch.mockResolvedValueOnce(successResponse);

    const result = await callAI(payload);

    expect(fetch).toHaveBeenCalledWith(
      "/api/chat",
      expect.objectContaining({
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
    );
    expect(result).toEqual({ content: [{ type: "text", text: "¡Hola!" }] });
  });

  it("muestra el error devuelto por la API", async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: vi.fn().mockResolvedValue({ error: "GEMINI_API_KEY no configurada" }),
    });

    await expect(callAI({ messages: [] })).rejects.toThrow("GEMINI_API_KEY no configurada");
  });
});
