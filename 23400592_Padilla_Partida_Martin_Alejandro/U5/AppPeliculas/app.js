// URL de la API de Peliculas
const apiURL = 'https://crud-peliculas-pw-2026.vercel.app/peliculas';


// Metodo GET para obtener peliculas de la API
async function obtenerPeliculas() {
  try {
    const res = await fetch(apiURL);
    const data = await res.json();

    const peliculasDiv = document.getElementById('peliculas');
    peliculasDiv.innerHTML = '';

    data.datos.forEach(pelicula => {
      const div = document.createElement('div');
      div.className = 'pelicula';

      div.innerHTML = `
                <img src="${pelicula.imagen}">
                <h3>${pelicula.nombre}</h3>
                <p><strong>Director:</strong> ${pelicula.director}</p>
                <p><strong>Año:</strong> ${pelicula.año}</p>
                <p><strong>Duración:</strong> ${pelicula.duracion} min</p>
                <p><strong>Calificación:</strong> ${pelicula.calificacion}</p>

                <div class="card-buttons">
                    <button onclick="actualizarPelicula(${pelicula.id})">
                        Actualizar
                    </button>

                    <button class="delete" onclick="eliminarPelicula(${pelicula.id})">
                        Eliminar
                    </button>
                </div>
            `;

      peliculasDiv.appendChild(div);
    });

  } catch (error) {
    alert("Error al obtener las películas");
    console.error(error);
  }
}


// Metodo POST/PUT para crear o actualizar peliculas de la API
async function guardarPelicula() {

  const id = document.getElementById('peliculaId').value;

  const nombre = document.getElementById('nombre').value.trim();
  const director = document.getElementById('director').value.trim();
  const duracion = parseInt(document.getElementById('duracion').value);
  const año = parseInt(document.getElementById('año').value);
  const calificacion = parseFloat(document.getElementById('calificacion').value);
  const imagen = document.getElementById('imagen').value.trim();

  if (!nombre || !director || isNaN(duracion) || isNaN(año) || isNaN(calificacion) || !imagen) {
    alert("Completa todos los campos correctamente.");
    return;
  }

  try {
    const res = await fetch(id ? `${apiURL}/${id}` : apiURL, {
      method: id ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nombre, director, duracion, año: año, calificacion, imagen
      })
    });

    const data = await res.json();

    alert(data.mensaje || "Película guardada correctamente");

    limpiarCampos();
    obtenerPeliculas();

  } catch (error) {
    alert("Error al guardar película");
    console.error(error);
  }
}


// Metodo para eliminar peliculas de la API
async function eliminarPelicula(id) {

  if (!confirm("¿Estás seguro de eliminar esta película?")) return;

  try {
    const res = await fetch(`${apiURL}/${id}`, {
      method: 'DELETE'
    });

    const data = await res.json();

    alert(data.mensaje || "Película eliminada correctamente");

    obtenerPeliculas();

  } catch (error) {
    alert("Error al eliminar película");
    console.error(error);
  }
}


// Metodo para consultar peliculas por ID para la actualizacion 
async function actualizarPelicula(id) {
  try {
    const res = await fetch(`${apiURL}/${id}`);
    const pelicula = await res.json();

    document.getElementById('peliculaId').value = pelicula.id;
    document.getElementById('nombre').value = pelicula.nombre;
    document.getElementById('director').value = pelicula.director;
    document.getElementById('duracion').value = pelicula.duracion;
    document.getElementById('año').value = pelicula.año;
    document.getElementById('calificacion').value = pelicula.calificacion;
    document.getElementById('imagen').value = pelicula.imagen;

    document.getElementById('btnGuardar').textContent = 'Guardar cambios';
    document.getElementById('btnCancelar').style.display = 'inline-block';

    window.scrollTo(0, 0);

  } catch (error) {
    alert("Error al cargar película");
    console.error(error);
  }
}


// Metodo para limpiar el formulario
function limpiarCampos() {

  document.getElementById('peliculaId').value = '';

  document.getElementById('nombre').value = '';
  document.getElementById('director').value = '';
  document.getElementById('duracion').value = '';
  document.getElementById('año').value = '';
  document.getElementById('calificacion').value = '';
  document.getElementById('imagen').value = '';

  document.getElementById('btnGuardar').textContent = 'Crear Película';
  document.getElementById('btnCancelar').style.display = 'none';
}


// Metodo para obtener peliculas al iniciar la aplicacion 
obtenerPeliculas();