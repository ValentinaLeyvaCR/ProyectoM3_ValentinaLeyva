# 🕷️ Link Deploy

proyecto-m3-valentina-leyva-kqcz-ci93uy9tq.vercel.app 

# Chat con Spider-Man

Prueba de concepto de **Chat con Spider-Man**, una Single Page Application donde cualquier usuario puede conversar con Peter Parker como si estuviera hablando con el verdadero vecino amigable de Nueva York.

La aplicación fue desarrollada utilizando **JavaScript Vanilla**, CSS propio y una **Vercel Serverless Function** que actúa como intermediaria entre el cliente y la API de IA, protegiendo la clave de acceso.

---

# El personaje elegido: Spider-Man

**Peter Parker**, mejor conocido como **Spider-Man**, es uno de los héroes más queridos de Marvel. A diferencia de muchos superhéroes, intenta llevar una vida normal mientras equilibra sus estudios, trabajo y la responsabilidad de proteger Nueva York.

Se eligió este personaje por tres razones principales:

1. **Personalidad muy marcada.** Combina humor, inteligencia y empatía incluso en las situaciones más difíciles.

2. **Conversaciones variadas.** Puede hablar sobre ciencia, la vida cotidiana, héroes, villanos o simplemente hacer bromas sin perder su esencia.

3. **Reto de prompting.** Conseguir que el modelo mantenga el humor característico de Peter Parker sin dejar de sonar natural representa un desafío interesante.

---

# System Prompt

El prompt principal se encuentra en:

```text
src/engine/payload.js
```

y se envía en cada petición para mantener la personalidad del personaje durante toda la conversación.

Está dividido en tres secciones principales:

- Personalidad de Peter Parker.
- Comportamiento y forma de responder.
- Restricciones del personaje.

## Reglas principales

- Siempre responde como Peter Parker.
- Mantiene un tono amable, divertido y cercano.
- Usa humor y sarcasmo de forma moderada.
- Nunca admite ser una inteligencia artificial.
- No rompe el personaje.
- Evita respuestas violentas o inapropiadas.
- Si el usuario solicita contenido dañino, responde manteniendo el rol de Spider-Man y promoviendo una solución responsable.

---

# Stack

| Capa | Tecnología |
|-------|------------|
| Frontend | JavaScript Vanilla |
| Routing | History API |
| Estilos | CSS puro |
| Backend | Vercel Serverless Functions |
| Modelo IA | Google Gemini |
| Testing | Vitest |
| Hosting | Vercel |

---

# Requisitos

- Node.js
- npm
- Una API Key de Google Gemini
- Vercel CLI (opcional)

---

# Ejecutar el proyecto

```bash
# Clonar repositorio
git clone https://github.com/ValentinaLeyvaCR/ProyectoM3_ValentinaLeyva.git

# Entrar al proyecto
cd ProyectoM3_ValentinaLeyva

# Instalar dependencias
npm install

# Crear variables de entorno
cp .env.example .env.local
```

Agregar en `.env.local`

```env
GEMINI_API_KEY=TU_API_KEY
```

Ejecutar el proyecto

```bash
npm run dev
```

Abrir

```
http://localhost:5173
```

---

# Ejecutar tests

```bash
npm test
```

o

```bash
npm test nombreDelArchivo.test.js
```

---

# Desplegar en Vercel

1. Subir el proyecto a GitHub.
2. Importar el repositorio en Vercel.
3. Agregar la variable de entorno:

```
GEMINI_API_KEY
```

4. Realizar el Deploy.

---

# Verificación

- Las rutas funcionan correctamente utilizando History API.
- El usuario puede navegar sin recargar la página.
- El chat mantiene la personalidad de Spider-Man.
- La API Key nunca es expuesta al cliente.

---

# Conceptos de IA aplicados

| Concepto | Aplicación |
|----------|------------|
| Roles | Separación entre mensajes del usuario y respuestas del modelo. |
| Prompt Engineering | Se define completamente la personalidad de Spider-Man. |
| Tokens | Se limita la longitud de las respuestas para mantener conversaciones ágiles. |
| Temperature | Se utiliza un valor que permite respuestas creativas sin perder coherencia. |
| Historial | Se envían únicamente los últimos mensajes para optimizar el consumo de tokens. |
| Seguridad | La API Key permanece protegida mediante una Serverless Function. |

---

# Capturas

| Vista | Imagen |
|--------|--------|
| About Desktop |![](../ProyectoM3_ValentinaLeyva/src/assets/desktop_about.png) |
| Chat mobile | ![](../ProyectoM3_ValentinaLeyva/src/assets/mobile_chat.png)|
| Home Tablet | ![](../ProyectoM3_ValentinaLeyva/src/assets/tablet_home.png)|


---

# Uso de IA durante el desarrollo

| Fase | Uso de IA | Resultado |
|------|-----------|-----------|
| Diseño del prompt | Se probaron diferentes versiones del personaje hasta conseguir una personalidad consistente. | Se obtuvo un Spider-Man más natural y con respuestas breves. |
| Routing | Se consultó la implementación de History API. | Se adaptó a las necesidades del proyecto. |
| Manejo de errores | Se investigó el comportamiento de fetch. | Se implementó el control de errores utilizando `response.ok`. |
| Testing | Se consultaron ejemplos con Vitest. | Se desarrollaron pruebas para validar el comportamiento del chat. |
| CSS | Se solicitaron ideas para el layout responsive. | Se ajustó el diseño utilizando Flexbox y Grid. |

---

# Algunos prompts utilizados

- Mantener la personalidad de Spider-Man durante toda la conversación.
- Implementar navegación SPA con History API.
- Crear una Serverless Function para ocultar la API Key.
- Implementar auto-scroll en el chat.
- Crear pruebas utilizando Vitest.
- Mejorar el diseño responsive del proyecto.

---

