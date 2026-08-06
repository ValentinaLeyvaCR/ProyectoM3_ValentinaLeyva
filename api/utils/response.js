export function createChatResponse({ text, payload }) { // esta función crea un objeto de respuesta de chat con un ID único, tipo de mensaje, rol, contenido y uso estimado de tokens.
  return { // retorna un objeto de respuesta de chat
    id: `msg_gemini_${Date.now()}`, // genera un ID único basado en la marca de tiempo actual
    type: "message", // establece el tipo de mensaje como "message"
    role: "assistant", //   establece el rol como "assistant"
    content: [ // define el contenido del mensaje como un array de objetos
      {
        type: "text",
        text,
      },
    ],
    stop_reason: "end_turn", // establece la razón de detención como "end_turn"
    usage: { // define el uso estimado de tokens para la entrada y salida
      input_tokens: estimateTokens(JSON.stringify(payload)), // estima los tokens de entrada basados en la carga útil convertida a cadena JSON
      output_tokens: estimateTokens(text), // estima los tokens de salida basados en el texto del mensaje
    },
  };
}

function estimateTokens(text) { // esta función estima el número de tokens en un texto dado, dividiendo la longitud del texto por 4 y redondeando hacia arriba, asegurando un mínimo de 1 token.
  return Math.max(1, Math.ceil(String(text).length / 4)); // estima el número de tokens dividiendo la longitud del texto por 4 y redondeando hacia arriba, asegurando un mínimo de 1 token
}