// huella-backend/index.js (o app.js)

const express = require('express');
const cors = require('cors');
const app = express();
const path = require('path');
const pool = require('./db'); // Asegúrate de que tu configuración de DB está en este archivo.

// Importar el nuevo archivo de rutas de animales
const animalesRouter = require('./routes/animales'); 

// =========================================================
// MIDDLEWARES DE CONFIGURACIÓN
// =========================================================

// 1. Configuración de CORS: Permite solicitudes desde tu frontend de Vue
app.use(cors({
    origin: 'http://localhost:5173', // ¡CRÍTICO! Puerto donde corre tu frontend
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type'],
}));

// 2. Middleware para parsear el cuerpo de las peticiones en JSON
app.use(express.json());

// 3. Servir archivos estáticos (para las fotos)
// Asume que las fotos se guardan en una carpeta 'uploads'
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// =========================================================
// RUTAS DE LA API
// =========================================================

// Conectar el router de animales al endpoint base /api/animales
app.use('/api/animales', animalesRouter); 

// Ruta de ejemplo para la subida de fotos (si no está en otro archivo de rutas)
// Nota: Esta es una simplificación; la lógica real de subida (con multer) debe estar en animalesRouter o un archivo dedicado.
app.post('/api/upload-foto', (req, res) => {
    // Si usas multer, la lógica de guardado va aquí.
    // Por ahora, solo simula la respuesta que necesita el frontend
    res.json({
        mensaje: 'Foto subida con éxito (simulado).',
        // Asegúrate de que esta URL coincida con la lógica de guardado de tu servidor
        foto_url: 'http://localhost:3000/uploads/nombre-del-archivo.jpg' 
    });
});


// =========================================================
// INICIO DEL SERVIDOR
// =========================================================

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor Express corriendo en el puerto ${PORT}`);
});