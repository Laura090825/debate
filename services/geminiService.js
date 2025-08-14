// Importa la clase GoogleGenerativeAI de la librería oficial
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

// Obtiene la clave de API desde las variables de entorno
const apiKey = process.env.GEMINI_API_KEY;

// Verifica si la clave de API está presente
if (!apiKey) {
    console.error("GEMINI_API_KEY no está configurada en el archivo .env.");
    // Si no hay clave, la aplicación no puede funcionar, así que salimos.
    process.exit(1);
}

// Inicializa el cliente de la API de Gemini
const genAI = new GoogleGenerativeAI(apiKey);

/**
 * Genera una respuesta de Gemini AI basada en un prompt y un mensaje del usuario.
 * @param {string} prompt - El prompt que incluye la persona del experto y el historial de conversación.
 * @param {string} userMessage - El mensaje actual del usuario.
 * @returns {Promise<string>} La respuesta generada por el modelo.
 */
async function getGeminiResponse(prompt, userMessage) {
    try {
        // Obtiene el modelo generativo específico
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

        // Combina el prompt (que ya contiene la persona y el historial)
        // con el mensaje actual del usuario para formar la entrada completa para el modelo.
        // Se formatea como una conversación simple donde el "prompt" es el contexto
        // y el "userMessage" es la última entrada del usuario.
        const fullConversation = prompt + "\n\nUsuario: " + userMessage;

        // Llama a la API de Gemini para generar contenido
        const result = await model.generateContent(fullConversation);

        // Extrae la respuesta de texto del resultado
        const response = await result.response;
        const text = response.text();

        return text;
    } catch (error) {
        console.error("Error al llamar a la API de Gemini:", error);
        // Relanza un error más descriptivo para el controlador
        throw new Error("Fallo al obtener respuesta del modelo de IA.");
    }
}

// Exporta la función para que pueda ser utilizada por otros módulos
export { getGeminiResponse };

