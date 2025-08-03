// Aquí se define el controlador de usuarios
const jwt = require('jsonwebtoken');
const db = require('../database/db');

// Aquí se definen las funciones del controlador de usuarios
// Estas funciones manejan las operaciones relacionadas con los usuarios
// como autenticación, inserción y listado de usuarios.

// Login: genera token si el usuario existe. Si no, lo crea y genera el token.
function accesoUserOrRegister(req, res) {
  const { name, email } = req.body;
  db.get('SELECT * FROM usuarios WHERE name = ? AND email = ?', [name, email], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (row) {
      const token = jwt.sign({ id: row.id, name, email }, process.env.secret);
      return res.json({ respuesta: 'acceso autorizado', tokenUsuario: token });
    }
    // Si no existe el usuario, se crea
    db.run('INSERT INTO usuarios(name,email) VALUES (?,?)', [name, email], function(err) {
      if (err) return res.status(400).json({ error: err.message });
      const userId = this.lastID;
      const token = jwt.sign({ id: userId, name, email }, process.env.secret);
      res.json({ respuesta: 'usuario registrado y autorizado', tokenUsuario: token });
    });
  });
}

// Listar todos los usuarios
function listUser(req, res) {
  db.all('SELECT id,name,email FROM usuarios', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
}

function updateUser(req, res) {
  const id = req.params.id;
  const { name, email } = req.body;
  db.run('UPDATE usuarios SET name=?, email=? WHERE id=?', [name, email, id], function(err) {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ id: parseInt(id), name, email });
  });
}

function deleteSelf(req, res) {
  const userId = req.user.id;

  db.serialize(() => {
    db.run('DELETE FROM tareas WHERE usuario_id = ?', [userId], err => {
      if (err) return res.status(500).json({ error: 'Error al borrar tareas' });
    });

    db.run('DELETE FROM usuarios WHERE id = ?', [userId], err => {
      if (err) return res.status(500).json({ error: 'Error al borrar usuario' });
      res.json({ mensaje: 'Usuario y tareas eliminados correctamente' });
    });
  });
}


module.exports = { accesoUserOrRegister, listUser, updateUser, deleteSelf };
