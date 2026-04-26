/**
 * Tarea: Framework Express.js
 * Autores: Diana Paola Dzib de la Rosa 
 * Universidad del Caribe
 */

const express = require('express');
const app = express();

// PARA EL 10: Usa el puerto de Render o el 3000 por defecto
const PORT = process.env.PORT || 3000;

// Middleware para que el servidor entienda JSON
app.use(express.json());

// 1. Caso de estudio: Lista de estudiantes (Calificación 7 y 8)
// AGREGADO: Aquí incluimos tu nombre fijo para que siempre aparezca en el link de Render
let estudiantes = [
    { "nombre": "Pedro", "correo": "asd@company.com" },
    { "nombre": "Diana Paola Dzib de la Rosa", "correo": "diana@estudiantes.unicaribe.mx" }
];

// --- RUTAS ---

// Ruta GET: Ver estudiantes (Evidencia para cal. 7)
app.get('/estudiantes', (req, res) => {
    res.json(estudiantes);
});

// Ruta POST: Agregar estudiante (Evidencia para cal. 8)
app.post('/estudiantes', (req, res) => {
    const nuevo = req.body;
    estudiantes.push(nuevo);
    res.status(201).json({ 
        mensaje: "Estudiante agregado con éxito", 
        datos: nuevo 
    });
});

// 2. Ruta GET extra: Productos (Evidencia para calificación 9)
app.get('/productos', (req, res) => {
    res.json([
        { "id": 1, "nombre": "Monitor Gamer", "precio": 4500 },
        { "id": 2, "nombre": "Teclado Mecánico", "precio": 1200 },
        { "id": 3, "nombre": "Mouse Óptico", "precio": 350 }
    ]);
});

// Ruta raíz para verificar que el server remoto funciona
app.get('/', (req, res) => {
    res.send("<h1>Servidor de Diana funcionando en la nube</h1>");
});

// Encender el servidor
app.listen(PORT, () => {
    console.log(`>>> SERVIDOR ACTIVO EN PUERTO: ${PORT}`);
});