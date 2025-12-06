// huella-backend/routes/animales.js (VERSIÓN DEFINITIVA CON ORDEN CORREGIDO Y POSTGRESQL)

const express = require('express');
const router = express.Router();
const db = require('../db');
const multer = require('multer');
const path = require('path');

// =========================================================
// CONFIGURACIÓN DE MULTER
// =========================================================
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); 
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

// =========================================================
// RUTA 1: OBTENER TODOS LOS ANIMALES (GET /)
// =========================================================
router.get('/', async (req, res) => {
    try {
        const estadoFiltro = req.query.estado; 
        const nombreBusqueda = req.query.nombre; 

        let sql = 'SELECT * FROM animales';
        const params = [];
        const whereClauses = [];
        let placeholderIndex = 1;

        if (estadoFiltro) {
            whereClauses.push(`estado = $${placeholderIndex}`);
            params.push(estadoFiltro);
            placeholderIndex++;
        }

        if (nombreBusqueda) {
            // Utilizamos ILIKE para búsqueda insensible a mayúsculas/minúsculas en PostgreSQL
            whereClauses.push(`nombre ILIKE $${placeholderIndex}`);
            params.push(`%${nombreBusqueda}%`); 
            placeholderIndex++;
        }

        if (whereClauses.length > 0) {
            sql += ' WHERE ' + whereClauses.join(' AND ');
        }
        
        sql += ' ORDER BY fecha_ingreso DESC'; 

        const results = await db.query(sql, params); 
        const animalesEncontrados = results.rows || [];
        
        res.json({ animales: animalesEncontrados });

    } catch (error) {
        console.error('Error al obtener animales:', error);
        res.status(500).json({ error: 'Error interno del servidor al consultar la base de datos.' });
    }
});

// =========================================================
// RUTA 2: CREAR NUEVO ANIMAL (POST /)
// =========================================================
router.post('/', upload.single('foto'), async (req, res) => {
    try {
        const { nombre, especie, raza, edad_meses, peso_kg, esterilizado, descripcion, estado } = req.body;
        const foto_url = req.file ? `http://localhost:3000/uploads/${req.file.filename}` : null;
        
        const sql = `INSERT INTO animales 
                     (nombre, especie, raza, edad_meses, peso_kg, esterilizado, descripcion, estado, foto_url)
                     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`;

        const params = [nombre, especie, raza, edad_meses, peso_kg, esterilizado, descripcion, estado, foto_url];

        await db.query(sql, params); 
        
        res.status(201).json({ mensaje: 'Animal registrado con éxito.' });

    } catch (error) {
        console.error('Error inesperado al crear animal:', error);
        res.status(500).json({ error: 'Error inesperado del servidor.' });
    }
});

// =========================================================
// RUTA 6: OBTENER ESTADÍSTICAS DEL DASHBOARD (GET /stats) <-- ¡AQUÍ VA ESTA RUTA!
// =========================================================
router.get('/stats', async (req, res) => {
    try {
        const totalQuery = 'SELECT COUNT(*) AS total FROM animales;';
        const adoptadosQuery = "SELECT COUNT(*) AS adoptados FROM animales WHERE estado = 'Adoptado';";
        const tramiteQuery = "SELECT COUNT(*) AS en_tramite FROM animales WHERE estado = 'En Trámite';";
        const disponibleQuery = "SELECT COUNT(*) AS disponibles FROM animales WHERE estado = 'Disponible';";
        const especieQuery = "SELECT especie, COUNT(*) AS total_especie FROM animales WHERE especie IN ('Perro', 'Gato') GROUP BY especie;";
        
        const results = await Promise.all([
            db.query(totalQuery),
            db.query(adoptadosQuery),
            db.query(tramiteQuery),
            db.query(disponibleQuery),
            db.query(especieQuery),
        ]);

        const total = results[0].rows[0].total;
        const adoptados = results[1].rows[0].adoptados;
        const en_tramite = results[2].rows[0].en_tramite;
        const disponibles = results[3].rows[0].disponibles;
        
        const especies = results[4].rows.reduce((acc, row) => {
            acc[row.especie.toLowerCase()] = row.total_especie;
            return acc;
        }, { perro: '0', gato: '0' });


        res.json({
            total_animales: parseInt(total) || 0,
            adoptados: parseInt(adoptados) || 0,
            en_tramite: parseInt(en_tramite) || 0,
            disponibles: parseInt(disponibles) || 0,
            perros: parseInt(especies.perro) || 0,
            gatos: parseInt(especies.gato) || 0,
        });

    } catch (error) {
        console.error('Error al obtener estadísticas del dashboard:', error);
        res.status(500).json({ error: 'Error interno del servidor al consultar estadísticas.' });
    }
});


// =========================================================
// RUTA 3: OBTENER UN SOLO ANIMAL POR ID (GET /:id) <-- ¡VA DESPUÉS DE /stats!
// =========================================================
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const sql = 'SELECT * FROM animales WHERE id_animal = $1';

        const results = await db.query(sql, [id]); 
        
        if (results.rows.length === 0) {
            return res.status(404).json({ error: 'Animal no encontrado.' });
        }
        res.json({ animal: results.rows[0] });
    } catch (error) {
        console.error('Error al obtener animal:', error);
        res.status(500).json({ error: 'Error interno del servidor.' });
    }
});


// =========================================================
// RUTA 4: ACTUALIZAR UN ANIMAL (PUT /:id)
// =========================================================
router.put('/:id', upload.single('foto'), async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, especie, raza, edad_meses, peso_kg, esterilizado, descripcion, estado } = req.body;
        const foto_url = req.file ? `http://localhost:3000/uploads/${req.file.filename}` : req.body.foto_url_existente; 

        const params = [];
        const setClauses = [];
        let placeholderIndex = 1;

        if (nombre) { setClauses.push(`nombre = $${placeholderIndex++}`); params.push(nombre); }
        if (especie) { setClauses.push(`especie = $${placeholderIndex++}`); params.push(especie); }
        if (raza) { setClauses.push(`raza = $${placeholderIndex++}`); params.push(raza); }
        if (edad_meses) { setClauses.push(`edad_meses = $${placeholderIndex++}`); params.push(edad_meses); }
        if (peso_kg) { setClauses.push(`peso_kg = $${placeholderIndex++}`); params.push(peso_kg); }
        if (esterilizado !== undefined) { setClauses.push(`esterilizado = $${placeholderIndex++}`); params.push(esterilizado); }
        if (descripcion) { setClauses.push(`descripcion = $${placeholderIndex++}`); params.push(descripcion); }
        if (estado) { setClauses.push(`estado = $${placeholderIndex++}`); params.push(estado); }
        if (foto_url) { setClauses.push(`foto_url = $${placeholderIndex++}`); params.push(foto_url); }
        
        if (setClauses.length === 0) {
            return res.status(400).json({ error: 'No se proporcionaron datos para actualizar.' });
        }

        params.push(id); 

        const sql = `UPDATE animales SET ${setClauses.join(', ')} WHERE id_animal = $${placeholderIndex}`;

        const result = await db.query(sql, params); 

        if (result.rowCount === 0) {
            return res.status(404).json({ error: 'Animal no encontrado o no se realizaron cambios.' });
        }
        res.json({ mensaje: 'Animal actualizado con éxito.' });

    } catch (error) {
        console.error('Error inesperado al actualizar animal:', error);
        res.status(500).json({ error: 'Error inesperado del servidor.' });
    }
});


// =========================================================
// RUTA 5: ELIMINAR UN ANIMAL (DELETE /:id)
// =========================================================
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const sql = 'DELETE FROM animales WHERE id_animal = $1';

        const results = await db.query(sql, [id]); 

        if (results.rowCount === 0) {
            return res.status(404).json({ error: 'Animal no encontrado.' });
        }
        res.json({ mensaje: 'Animal eliminado con éxito.' });
    } catch (error) {
        console.error('Error al eliminar animal:', error);
        res.status(500).json({ error: 'Error interno del servidor.' });
    }
});


module.exports = router;