// Aquí se define el controlador de tareas
const db = require('../database/db');

// Aquí se definen las funciones del controlador de tareas
// Estas funciones manejan las operaciones relacionadas con las tareas  
// como inserción, listado, actualización y eliminación de tareas.

// Insertar una nueva tarea vinculada al usuario autenticado
function insertTarea(req, res) {
  const { descripcion } = req.body;
  const usuario_id = req.user.id;
  db.run('INSERT INTO tareas(usuario_id,descripcion) VALUES (?,?)', [usuario_id, descripcion], function(err) {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ id: this.lastID, usuario_id, descripcion, hecho: 0 });
  });
}

// Listar tareas del usuario logueado
function listTareas(req, res) {
  db.all('SELECT id,descripcion,hecho FROM tareas WHERE usuario_id = ?', [req.user.id], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
}

// Actualizar descripción o estado "hecho" de una tarea
function updateTarea(req, res) {
  const { id } = req.params;
  const { descripcion, hecho } = req.body;
  const valHecho = hecho ? 1 : 0;
  db.run('UPDATE tareas SET descripcion=?, hecho=? WHERE id=?', [descripcion, valHecho, id], function(err) {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ id, descripcion, hecho: valHecho });
  });
}

// Borrar tarea por ID usando query
function deleteTarea(req, res) {
  const { id } = req.query;
  db.run('DELETE FROM tareas WHERE id=?', [id], function(err) {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ deletedID: id });
  });
}

module.exports = { insertTarea, listTareas, updateTarea, deleteTarea };
