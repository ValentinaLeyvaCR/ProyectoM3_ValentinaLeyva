export function appendUserMessage(messages, text) { // esta función toma un array de mensajes y un texto, y devuelve un nuevo array de mensajes con un nuevo mensaje de usuario agregado al final. El nuevo mensaje tiene el rol "user" y el contenido del texto proporcionado.
  return [...messages, { role: "user", content: text }] // devuelve un nuevo array de mensajes con un nuevo mensaje de usuario agregado al final, utilizando el operador de propagación para crear una copia del array original y agregando un nuevo objeto de mensaje al final.
}


export function appendAssistantMessage(messages, text) { // esta función toma un array de mensajes y un texto, y devuelve un nuevo array de mensajes con un nuevo mensaje de asistente agregado al final. El nuevo mensaje tiene el rol "assistant" y el contenido del texto proporcionado.
  return [...messages, { role: "assistant", content: text }]; // devuelve un nuevo array de mensajes con un nuevo mensaje de asistente agregado al final, utilizando el operador de propagación para crear una copia del array original y agregando un nuevo objeto de mensaje al final.
}


export function getTrimmedHistory(messages, maxTurns = 10) { // esta función toma un array de mensajes y un número máximo de turnos, y devuelve un nuevo array de mensajes que contiene solo los últimos maxTurns mensajes. Si el array de mensajes tiene menos de maxTurns mensajes, devuelve el array completo.
  return messages.slice(-maxTurns); // devuelve un nuevo array de mensajes que contiene solo los últimos maxTurns mensajes, utilizando el método slice para crear una copia del array original y seleccionando solo los elementos desde el índice -maxTurns hasta el final del array.
}


export function resetHistory() { // esta función devuelve un array vacío, que se puede utilizar para reiniciar el historial de mensajes en una conversación de chat.
  return []; // devuelve un array vacío, que se puede utilizar para reiniciar el historial de mensajes en una conversación de chat.
}