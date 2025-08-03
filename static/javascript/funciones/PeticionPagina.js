export async function PeticionPagina() {
  const token = localStorage.getItem('token');
  const userForm = document.getElementById('formUsuario');
  const tareaForm = document.getElementById('formTarea');
  const lista = document.getElementById('listaTareas');

  // Verificamos si hay token
  if (!token) {
    alert("No hay token de acceso. Redirigiendo al login...");
    return location.replace('/');
  }

  // Cargar lista de tareas del usuario logueado
  async function cargarDatos() {
    try {
      const resTareas = await fetch('/tareas', {
        headers: { Authorization: token }
      });

      if (!resTareas.ok) throw new Error("No autorizado");

      const tareas = await resTareas.json();

      lista.innerHTML = tareas.map(t => `
        <tr>
          <td><input type="text" value="${t.descripcion}" data-id="${t.id}" class="desc"/></td>
          <td><input type="checkbox" data-id="${t.id}" class="hecho" ${t.hecho ? 'checked' : ''}/></td>
          <td>
            <button data-id="${t.id}" class="guardar">Guardar</button>
            <button data-id="${t.id}" class="borrar">Borrar</button>
          </td>
        </tr>
      `).join('');
    } catch (err) {
      console.error("Error al cargar tareas:", err.message);
    }
  }

  // Crear tarea
  tareaForm.addEventListener('submit', async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(tareaForm).entries());
    await fetch('/tareas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: token },
      body: JSON.stringify(d)
    });
    tareaForm.reset();
    cargarDatos();
  });

  // Eventos guardar o borrar tareas
  lista.addEventListener('click', async e => {
    const id = e.target.dataset.id;
    if (e.target.classList.contains('borrar')) {
      await fetch(`/tareas?id=${id}`, { method: 'DELETE', headers: { Authorization: token } });
      cargarDatos();
    }
    if (e.target.classList.contains('guardar')) {
      // toma inputs de descripción y checkbox
      const descripcion = document.querySelector(`.desc[data-id="${id}"]`).value;
      const hecho = document.querySelector(`.hecho[data-id="${id}"]`).checked;
      await fetch(`/tareas/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: token },
        body: JSON.stringify({ descripcion, hecho })
      });
      cargarDatos();
    }
  });

  // Evento para salir y eliminar token
  document.getElementById('salir').addEventListener('click', () => {
    localStorage.removeItem('token');
    location.replace('/');
  });

  // Evento para borrar cuenta
  document.getElementById('borrarCuenta').addEventListener('click', async () => {
    if (!confirm("¿Estás seguro de que quieres borrar tu cuenta y todas tus tareas?")) return;

    const token = localStorage.getItem("token");

    const res = await fetch('/mi-cuenta', {
      method: 'DELETE',
      headers: { Authorization: token }
    });

    const data = await res.json();
    alert(data.mensaje || 'Cuenta eliminada');
    localStorage.removeItem('token');
    location.replace('/');
  });

  cargarDatos();
}
PeticionPagina();
