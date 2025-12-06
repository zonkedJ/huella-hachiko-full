// huella-backend/db.js (VERSIÓN CON PROMESA FINAL Y CONFIGURACIÓN)

const { Pool } = require('pg');

// Configuración de conexión 
const pool = new Pool({
    user: 'postgres',      // <--- ¡REEMPLAZA ESTO!
    host: 'localhost',
    database: 'huella_hachiko', // <--- ¡REEMPLAZA ESTO!
    password: 'Smartfarma123', // <--- ¡REEMPLAZA ESTO!
    port: 5433,
});

// Función para verificar la conexión al iniciar
pool.connect((err, client, done) => {
    if (err) {
        console.error('❌ Error al conectar a la base de datos:', err);
    } else {
        console.log('✅ Conexión a la Base de Datos exitosa.');
        client.release(); 
    }
});

// Esto es lo que permite que todas las rutas usen 'await db.query(sql, params)'
module.exports.query = (text, params) => pool.query(text, params);