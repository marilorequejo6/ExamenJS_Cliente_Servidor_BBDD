// node verTareas.js
// Este script se conecta a una base de datos SQLite y muestra todas las tareas registradas.

const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database/database.sqlite', err => {
  if (err) return console.error('Error BD:', err.message);
  console.log('Conectado a la base de datos.');
});

db.all('SELECT id, usuario_id, descripcion, hecho FROM tareas', [], (err, rows) => {
  if (err) return console.error('Error consultando tareas:', err.message);
  if (!rows.length) console.log('No hay tareas registradas.');
  else {
    console.log('Lista de tareas:\n');
    rows.forEach(t => {
      console.log(`${t.id} | usuario_id: ${t.usuario_id} | Descripción: "${t.descripcion}" | Hecho: ${t.hecho}`);
    });
  }

  db.close(err => {
    if (err) console.error(err.message);
    else console.log('Conexión cerrada.');
  });
});
