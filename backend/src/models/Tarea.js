const mongoose = require('mongoose');

// Definimos el esquema de la tarea
const tareaSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: [true, 'El título es obligatorio'],
        trim: true
    },
    descripcion: {
        type: String,
        required: [true, 'La descripción es obligatoria'],
        trim: true
    },
    fechaLimite: {
        type: Date,
        required: [true, 'La fecha límite es obligatoria']
    },
    prioridad: {
        type: String,
        required: [true, 'La prioridad es obligatoria'],
        enum: ['Baja', 'Media', 'Alta']
    },
    estado: {
        type: String,
        required: [true, 'El estado es obligatorio'],
        enum: ['Pendiente', 'En progreso', 'Completada'],
        default: 'Pendiente'
    }
}, {
    timestamps: true // Agrega createdAt y updatedAt automáticamente
});

// Modelo a partir del esquema
const Tarea = mongoose.model('Tarea', tareaSchema);

module.exports = Tarea;