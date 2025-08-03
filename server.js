require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');


const { 
    accesoUserOrRegister,
    listUser, 
    updateUser, 
    deleteSelf 
} = require('./0.CONTROLADORES/Usuarios');

const { 
    insertTarea, 
    listTareas, 
    updateTarea, 
    deleteTarea 
} = require('./0.CONTROLADORES/Tareas');

const { isUser } = require('./1.MIDDLEWARES/isUser');

const db = require('./database/db');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'static')));

// Creamos las rutas y funciones para manejar las peticiones
// Rutas públicas
app.post('/acceso', accesoUserOrRegister);

// Rutas privadas que requieren jwt
app.get('/usuarios', isUser, listUser);
app.put('/usuarios/:id', isUser, updateUser);
app.delete('/mi-cuenta', isUser, deleteSelf);

app.post('/tareas', isUser, insertTarea);
app.get('/tareas', isUser, listTareas);
app.put('/tareas/:id', isUser, updateTarea);
app.delete('/tareas', isUser, deleteTarea);

app.get('/app', (req, res) => res.sendFile(path.join(__dirname, 'static/views/app.html')));

// Inicio servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));