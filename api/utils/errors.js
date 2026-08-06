export const NO_TOKENS_MESSAGE =  "¡Ups! Parece que me quedé sin telarañas... digo, sin créditos para responder ahora. Inténtalo de nuevo en un momento, ¿sí?";
// Este mensaje se muestra cuando el usuario no tiene créditos para enviar un mensaje al asistente.

export function getHttpStatus(error) { // esta funcion recibe un error y devuelve el status code correspondiente
    return typeof error?.status === "number" ? error.status : 500; // si el error tiene un status code, lo devolvemos, si no, devolvemos 500
}

export function isRateLimitError(error) { // esta funcion recibe un error y devuelve true si es un error de limite de peticiones, false si no
    const text = String(error?.message ?? "").toLocaleLowerCase(); // convertimos el mensaje del error a minusculas
    return error?.status === 429 || text.includes("429") || text.toLowerCase().includes("quota"); // si el status code es 429 o el mensaje contiene "429" o "quota", devolvemos true, si no, devolvemos false
}