export function normalizeAIResponse(raw) { // esta función toma un objeto de respuesta sin procesar de la API de chat y devuelve un objeto normalizado que contiene el texto del mensaje y un indicador de si se truncó debido a un límite de tokens. Si el objeto raw no tiene el formato esperado, devuelve un objeto con texto vacío y truncated como false.
  const blocks = Array.isArray(raw?.content) ? raw.content : []; // verifica si raw.content es un array, si no lo es, asigna un array vacío

  const text = blocks // aca se filtran los bloques de contenido para obtener solo aquellos que son de tipo "text" y tienen un campo "text" que es una cadena. Luego, se mapean esos bloques para extraer el texto y se unen en una sola cadena, eliminando cualquier espacio en blanco al principio y al final.
    .filter((block) => block && block.type === "text" && typeof block.text === "string") // filtra los bloques de contenido para obtener solo aquellos que son de tipo "text" y tienen un campo "text" que es una cadena
    .map((block) => block.text)// mapea los bloques filtrados para extraer el texto de cada bloque
    .join("") // une los textos de los bloques mapeados en una sola cadena
    .trim(); // elimina cualquier espacio en blanco al principio y al final de la cadena resultante

  const truncated = raw?.stop_reason === "max_tokens"; // verifica si raw.stop_reason es igual a "max_tokens", lo que indica que la respuesta se truncó debido a un límite de tokens

  return { text, truncated }; // devuelve un objeto con el texto del mensaje y un indicador de si se truncó debido a un límite de tokens
}

export function extractUsage(raw) { // esta función toma un objeto de respuesta sin procesar de la API de chat y devuelve un objeto que contiene el número de tokens de entrada y salida utilizados en la generación de la respuesta. Si el objeto raw no tiene el formato esperado, devuelve un objeto con inputTokens y outputTokens como 0.
  return { // devuelve un objeto con el número de tokens de entrada y salida utilizados en la generación de la respuesta
    inputTokens: raw?.usage?.input_tokens ?? 0, // verifica si raw.usage.input_tokens es un número, si no lo es, asigna 0
    outputTokens: raw?.usage?.output_tokens ?? 0, // verifica si raw.usage.output_tokens es un número, si no lo es, asigna 0
  };
}