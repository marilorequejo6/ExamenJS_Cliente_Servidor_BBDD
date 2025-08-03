export async function AccesoUsuario() {
  const formulario = document.getElementById("formulario");
  const botonEnviar = document.getElementById("botonEnviar");
  const mensaje = document.getElementById("mensaje");

  botonEnviar.addEventListener("click", async (e) => {
    e.preventDefault();

    const datosFormulario = new FormData(formulario);
    const entradas = Object.fromEntries(datosFormulario.entries());

    let objetoEnvio = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entradas)
    };

    const respuestaServer = await fetch("/acceso", objetoEnvio);
    const respuesta = await respuestaServer.json();

    if (respuesta.tokenUsuario) {
      // Guardar el token
      localStorage.setItem("token", respuesta.tokenUsuario);
      location.replace("/app");
    } else {
      mensaje.textContent = respuesta.respuesta || "Error en el acceso";
    }
  });
}

AccesoUsuario();
