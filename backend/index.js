// Importamos dependencias
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Creación de aplicación Express
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Importación de las rutas
const tareaRoutes = require('./src/routes/tareaRoutes');

// Usar rutas
app.use('/api/tareas', tareaRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({ mensaje: 'API de Gestión de Tareas funcionando' });
});

// Puerto
const PORT = process.env.PORT || 3000;

// URI de MongoDB local
const MONGODB_URI = 'mongodb://localhost:27017/tareasdb';

// Conectar a MongoDB
mongoose.connect(MONGODB_URI)
    .then(() => console.log(' Conectado a MongoDB'))
    .catch(err => console.error(' Error conectando a MongoDB:', err));

// Iniciar servidor
app.listen(PORT, () => {
    console.log(` Servidor corriendo en http://localhost:${PORT}`);
});