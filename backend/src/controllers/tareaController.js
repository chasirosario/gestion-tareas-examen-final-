const Tarea = require('../models/Tarea');

// @desc    Registro de una nueva tarea
// @route   POST /api/tareas
exports.crearTarea = async (req, res) => {
    try {
        // Valida los campos requeridos 
        const { titulo, descripcion, fechaLimite, prioridad, estado } = req.body;
        
        if (!titulo || !descripcion || !fechaLimite || !prioridad || !estado) {
            return res.status(400).json({
                success: false,
                error: 'Todos los campos son obligatorios'
            });
        }

        // Crea la tarea
        const tarea = await Tarea.create(req.body);
        
        res.status(201).json({
            success: true,
            data: tarea
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

// @desc    Consultar todas las tareas
// @route   GET /api/tareas
exports.obtenerTareas = async (req, res) => {
    try {
        const tareas = await Tarea.find().sort({ createdAt: -1 });
        
        res.status(200).json({
            success: true,
            count: tareas.length,
            data: tareas
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};