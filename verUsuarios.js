// node verUsuarios.js
// Este script se conecta a una base de datos SQLite y muestra todos los usuarios registrados.

const sqlite3 = require('sqlite3').verbose();

// Ruta al archivo de la base de datos SQLite
const db = new sqlite3.Database('./database/database.sqlite', (err) => {
  if (err) {
    console.error('Error al conectar con la base de datos:', err.message);
    return;
  }
  console.log('Conectado a la base de datos.\n');
});

// Consulta para mostrar todos los usuarios
db.all('SELECT id, name, email FROM usuarios', [], (err, rows) => {
  if (err) {
    console.error('Error al consultar usuarios:', err.message);
    return;
  }

  if (rows.length === 0) {
    console.log('No hay usuarios registrados en la base de datos.');
  } else {
    console.log('Lista de usuarios registrados:\n');
    rows.forEach(row => {
      console.log(`ID: ${row.id}\n Nombre: ${row.name}\n Email: ${row.email}\n---`);
    });
  }

  // Cerrar la base de datos después de la consulta
  db.close((err) => {
    if (err) {
      console.error('Error al cerrar la base de datos:', err.message);
    } else {
      console.log('\n Conexión cerrada.');
    }
  });
});
