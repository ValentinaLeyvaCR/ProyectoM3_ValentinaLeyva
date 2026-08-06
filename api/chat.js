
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
    const model = genAI.getGenerativeModel({ // obtiene el modelo de IA generativa de Google utilizando la instancia de GoogleGenerativeAI, pasando el nombre del modelo y la instrucción del sistema como argumentos.
      model: modelName, // establece el nombre del modelo de IA generativa de Google a utilizar, que se obtiene de las configuraciones de generación del objeto de carga útil.
      systemInstruction: system, // establece la instrucción del sistema para el modelo de IA generativa de Google, que se obtiene de las configuraciones de generación del objeto de carga útil.
    });

    const contents = toGeminiContents(messages); // convierte el array de mensajes en un formato compatible con el modelo de IA generativa de Google, utilizando la función toGeminiContents, que transforma cada mensaje en un objeto con un tipo y contenido.

    const result = await model.generateContent({// genera contenido utilizando el modelo de IA generativa de Google, pasando los contenidos convertidos y las configuraciones de generación como argumentos.
      contents, // pasa los contenidos convertidos al modelo de IA generativa de Google, que se obtienen de la función toGeminiContents.
      generationConfig: { // pasa las configuraciones de generación al modelo de IA generativa de Google, que se obtienen de las configuraciones de generación del objeto de carga útil.
        temperature, // pasa la temperatura al modelo de IA generativa de Google, que se obtiene de las configuraciones de generación del objeto de carga útil, y controla la aleatoriedad de las respuestas generadas.
        maxOutputTokens, // pasa el número máximo de tokens de salida al modelo de IA generativa de Google, que se obtiene de las configuraciones de generación del objeto de carga útil, y limita la longitud de las respuestas generadas.
      },
    });

    const text = result.response.text().trim(); // obtiene el texto de la respuesta generada por el modelo de IA generativa de Google, eliminando los espacios en blanco al principio y al final del texto.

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