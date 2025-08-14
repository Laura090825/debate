import Conversation from '../models/conversation.js';
import { getGeminiResponse } from '../services/geminiService.js';

// Obtener historial completo
export const getHistory = async (req, res) => {
    try {
        const history = await Conversation.find().sort({ createdAt: 1 });
        res.json(history);
    } catch (err) {
        console.error('Error al obtener historial:', err);
        res.status(500).json({ error: 'Error al obtener historial' });
    }
};

// Generar respuesta para Soñador
export const generateDreamerResponse = async (req, res) => {
    try {
        const history = await Conversation.find().sort({ createdAt: 1 });
        const prompt = buildDreamerPrompt(history);
        const message = req.body.message; // El mensaje del usuario viene en req.body.message
        
        // Asegúrate de que el mensaje no esté vacío antes de llamar a Gemini
        if (!message) {
            return res.status(400).json({ error: 'El mensaje no puede estar vacío.' });
        }

        const responseText = await getGeminiResponse(prompt, message);

        const newResponse = new Conversation({ expert: 'soñador', message: responseText });
        await newResponse.save();

        res.json(newResponse);
    } catch (err) {
        console.error('Error al generar respuesta del soñador:', err);
        res.status(500).json({ error: 'Error al generar respuesta del soñador' });
    }
};

// Generar respuesta para Realista
export const generateRealistResponse = async (req, res) => {
    try {
        const history = await Conversation.find().sort({ createdAt: 1 });
        const prompt = buildRealistPrompt(history);
        const message = req.body.message; // El mensaje del usuario viene en req.body.message

        // Asegúrate de que el mensaje no esté vacío antes de llamar a Gemini
        if (!message) {
            return res.status(400).json({ error: 'El mensaje no puede estar vacío.' });
        }

        const responseText = await getGeminiResponse(prompt, message);

        const newResponse = new Conversation({ expert: 'realista', message: responseText });
        await newResponse.save();

        res.json(newResponse);
    } catch (err) {
        console.error('Error al generar respuesta del realista:', err);
        res.status(500).json({ error: 'Error al generar respuesta del realista' });
    }
};

// Limpiar historial completo
export const clearHistory = async (req, res) => {
    try {
        await Conversation.deleteMany({}); // Elimina todos los documentos de la colección
        res.status(200).json({ message: 'Historial limpiado correctamente' });
    } catch (err) {
        console.error('Error al limpiar historial:', err);
        res.status(500).json({ error: 'Error al limpiar historial' });
    }
};

// Funciones para construir prompts (internas)
function buildDreamerPrompt(history) {
    const convoText = history.map(r => `${r.expert.toUpperCase()}: ${r.message}`).join('\n');
    return `
Eres un experto llamado "Soñador". 
Considera que la realidad es un sueño compartido y todo es una construcción de la mente colectiva.
Historial de conversación:
${convoText}

Responde consistentemente con esta visión. Sé muy conciso y directo en tu respuesta, no más de 2-3 frases.
    `; // <-- Añadida instrucción de concisión
}

function buildRealistPrompt(history) {
    const convoText = history.map(r => `${r.expert.toUpperCase()}: ${r.message}`).join('\n');
    return `
Eres un experto llamado "Realista".
Considera que la realidad es objetiva y existe independientemente de la percepción.
Confía en la ciencia y observa objetivamente la realidad.
Historial de conversación:
${convoText}

Responde consistentemente con esta visión. Sé muy conciso y directo en tu respuesta, no más de 2-3 frases.
    `; // <-- Añadida instrucción de concisión
}
