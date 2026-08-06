export function parseJsonBody(body) { // esta función toma un cuerpo de solicitud y lo analiza como JSON, devolviendo un objeto. Si el cuerpo es una cadena vacía o nula, devuelve un objeto vacío.
  if (typeof body === "string") { // verifica si el cuerpo es una cadena
    return JSON.parse(body || "{}"); // analiza la cadena como JSON, devolviendo un objeto vacío si la cadena está vacía
  }
  return body ?? {}; // si el cuerpo no es una cadena, devuelve el cuerpo o un objeto vacío si es nulo o indefinido
}

export function getMessages(payload) { // esta función toma un objeto de carga útil y devuelve un array de mensajes. Si el array de mensajes está vacío, lanza un error con un estado 400.
  const messages = Array.isArray(payload?.messages) ? payload.messages : []; // verifica si payload.messages es un array, si no lo es, asigna un array vacío

  if (messages.length === 0) { // si el array de mensajes está vacío, lanza un error
    const error = new Error("El payload debe incluir messages[]"); // crea un nuevo error con un mensaje específico
    error.status = 400; // asigna un estado 400 al error
    throw error; // lanza el error
  }

  return messages;// devuelve el array de mensajes
}

export function getGenerationSettings(payload) {// esta función toma un objeto de carga útil y devuelve un objeto con configuraciones de generación, asignando valores predeterminados si no se proporcionan en la carga útil.
  return { // retorna un objeto con configuraciones de generación
    system: typeof payload?.system === "string" ? payload.system : "", // asigna el valor de payload.system si es una cadena, de lo contrario asigna una cadena vacía
    modelName: typeof payload?.model === "string" ? payload.model : "gemini-1.5-flash", // asigna el valor de payload.model si es una cadena, de lo contrario asigna un valor predeterminado
    temperature: typeof payload?.temperature === "number" ? payload.temperature : 0.5, // asigna el valor de payload.temperature si es un número, de lo contrario asigna un valor predeterminado
    maxOutputTokens: typeof payload?.max_tokens === "number" ? payload.max_tokens : 110, // asigna el valor de payload.max_tokens si es un número, de lo contrario asigna un valor predeterminado
  };
}