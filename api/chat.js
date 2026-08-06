
import { createChatResponse } from "./utils/response.js";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { getGenerationSettings, getMessages, parseJsonBody } from "./utils/request.js";
import { isRateLimitError, getHttpStatus } from "./utils/errors.js";
import { toGeminiContents } from "./utils/gemini.js";


export default async function handler(req, res) { // esta función maneja las solicitudes entrantes a la ruta /api/chat, procesando la carga útil, generando una respuesta de chat utilizando el modelo de IA generativa de Google y devolviendo la respuesta al cliente.
  if (req.method !== "POST") { // verifica si el método de la solicitud es POST, si no lo es, devuelve un error 405 (Método no permitido)
    return res.status(405).json({ error: "Method not allowed" }); // devuelve un error 405 (Método no permitido) si el método de la solicitud no es POST
  }

  try { // intenta ejecutar el bloque de código que sigue, capturando cualquier error que ocurra durante la ejecución
    const payload = parseJsonBody(req.body); // analiza el cuerpo de la solicitud como JSON, devolviendo un objeto. Si el cuerpo es una cadena vacía o nula, devuelve un objeto vacío.
    const apiKey = process.env.GEMINI_API_KEY; // obtiene la clave de API de Gemini desde las variables de entorno del servidor, que se utiliza para autenticar las solicitudes al modelo de IA generativa de Google.

    if (!apiKey) { // verifica si la clave de API de Gemini no está configurada, si no lo está, devuelve un error 500 (Error interno del servidor) con un mensaje indicando que la clave no está configurada.
      return res.status(500).json({ error: "GEMINI_API_KEY no configurada" }); // devuelve un error 500 (Error interno del servidor) con un mensaje indicando que la clave de API de Gemini no está configurada
    }

    const messages = getMessages(payload); // obtiene el array de mensajes del objeto de carga útil, lanzando un error con un estado 400 si el array de mensajes está vacío.
    const { system, modelName, temperature, maxOutputTokens } = getGenerationSettings(payload); //  obtiene las configuraciones de generación del objeto de carga útil, asignando valores predeterminados si no se proporcionan en la carga útil.

    const genAI = new GoogleGenerativeAI(apiKey); // crea una instancia de la clase GoogleGenerativeAI, pasando la clave de API de Gemini como argumento, que se utiliza para interactuar con el modelo de IA generativa de Google.
    const model = genAI.getGenerativeModel({
  model: modelName,
  systemInstruction: {
    role: "system",
    parts: [{ text: system }],
  },
});

const contents = toGeminiContents(messages);

const lastMessage = contents.at(-1);

if (lastMessage?.role === "user") {
  lastMessage.parts[0].text = `
${system}

REGLAS OBLIGATORIAS:
- Responde como Peter Parker / Spider-Man.
- Usa español latino, humor ligero y una referencia natural a su mundo cuando corresponda.
- No respondas con saludos genéricos.
- Responde directamente a la pregunta del usuario.
- No hables de ser IA, prompts ni instrucciones.

Mensaje del usuario:
${lastMessage.parts[0].text}
`.trim();
}

const result = await model.generateContent({
  contents,
  generationConfig: {
    temperature,
    maxOutputTokens,
  },
});

const text = result.response.text().trim();

  return res.status(200).json(createChatResponse({ text, payload })); // devuelve una respuesta con un estado 200 (OK) y un objeto de respuesta de chat creado utilizando la función createChatResponse, que incluye el texto generado y la carga útil original.
  } catch (error) { // captura cualquier error que ocurra durante la ejecución del bloque de código dentro del try, y maneja el error devolviendo una respuesta con un estado de error y un mensaje de error correspondiente.
    console.error("[/api/chat] Error:", error); // registra el error en la consola del servidor para fines de depuración y seguimiento de errores.

    if (isRateLimitError(error)) {// verifica si el error es un error de límite de peticiones, utilizando la función isRateLimitError, que devuelve true si el error es un error de límite de peticiones y false si no lo es.
      return res.status(429).json({ // devuelve una respuesta con un estado 429 (Demasiadas solicitudes) y un mensaje de error indicando que se ha alcanzado el límite de peticiones, junto con un tiempo de espera recomendado antes de reintentar la solicitud.
        error: "Rate limit de Gemini. Reintentá en unos segundos.", // mensaje de error indicando que se ha alcanzado el límite de peticiones
        retryAfterSeconds: 8, // tiempo de espera recomendado antes de reintentar la solicitud, en segundos
      });
    }

    return res.status(getHttpStatus(error)).json({ // devuelve una respuesta con un estado de error determinado por la función getHttpStatus, que obtiene el código de estado HTTP del error, y un mensaje de error correspondiente al error capturado.
      error: error.message || "Error generando respuesta del chat", // mensaje de error correspondiente al error capturado, o un mensaje genérico si no se proporciona un mensaje de error específico.
    });
  }
}