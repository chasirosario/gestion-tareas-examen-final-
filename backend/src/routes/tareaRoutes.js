const express = require('express');
const router = express.Router();
const { crearTarea, obtenerTareas } = require('../controllers/tareaController');

// Ruta para obtener todas las tareas
router.get('/', obtenerTareas);

// Ruta para crear una nueva tarea
router.post('/', crearTarea);

module.exports = router;