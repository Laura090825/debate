    import express from 'express';
    import mongoose from 'mongoose';
    import dotenv from 'dotenv';
    import conversationRoutes from './routes/conversation.js';
    import path from 'path';
    import { fileURLToPath } from 'url';
    import cors from 'cors'; // Importa el paquete cors

    dotenv.config();

    const app = express();
    const PORT = process.env.PORT || 5000;

    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);

    // Middleware para CORS
    // Permite solicitudes desde cualquier origen. Para producción, deberías restringirlo.
    app.use(cors());

    // Middleware para parsear JSON
    app.use(express.json());

    // Sirve archivos estáticos
    app.use(express.static(path.join(__dirname, 'public')));

    // Usa las rutas de conversación
    app.use('/api/conversation', conversationRoutes);

    // Ruta principal que sirve el archivo index.html
    app.get('/', (req, res) => {
        res.sendFile(path.join(__dirname, 'public', 'index.html'));
    });

    // Conexión a MongoDB
    mongoose.connect(process.env.MONGODB_URI)
        .then(() => {
            console.log('MongoDB conectado');
            app.listen(PORT, () => {
                console.log(`Servidor corriendo en http://localhost:${PORT}`);
            });
        })
        .catch((err) => {
            console.error('Error conectando a MongoDB:', err.message);
            process.exit(1);
        });
    