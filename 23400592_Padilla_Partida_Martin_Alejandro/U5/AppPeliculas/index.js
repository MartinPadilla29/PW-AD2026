const express = require('express'); 
const app = express();

//Middleware para recibir JSON
app.use(express.json());

// ID
let siguienteId = 3;

// Arreglo de peliculas
let peliculas = [
    {
        id: 1,
        nombre: 'Interstellar',
        director: 'Christopher Nolan',
        duracion: 169,
        imagen: 'https://m.media-amazon.com/images/I/71n58k1g6-L._AC_SY679_.jpg',
        año: 2014,
        calificacion: 8.7
    },
    {
        id: 2,
        nombre: 'Inception',
        director: 'Christopher Nolan',
        duracion: 148,
        imagen: 'https://m.media-amazon.com/images/I/51s+6k1g6-L._AC_SY679_.jpg',
        año: 2010,
        calificacion: 8.8
    }
];

// Read - Ruta base
app.get('/', (req, res) => {
    res.status(200).json({
        mensaje: 'Bienvenido API de peliculas'
    });
});

// Read - Obtener todas las peliculas
app.get('/peliculas', (req, res) => {
    res.status(200).json({
        mensaje: 'Lista de peliculas',
        datos: peliculas
    });
});

// Read - Obtener una pelicula por ID
app.get('/peliculas/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const pelicula = peliculas.find(p => p.id === id);
    
    if (!pelicula) {
        return res.status(404).json({
            mensaje: 'Pelicula no encontrada'
        });
    }

    res.status(200).json(pelicula);

});

// Create - Agregar una nueva pelicula
app.post('/peliculas', (req, res) => {
    const nuevaPelicula = {
        id: siguienteId++,
        nombre: req.body.nombre,
        director: req.body.director,
        duracion: req.body.duracion,
        imagen: req.body.imagen,
        año: req.body.año,
        calificacion: req.body.calificacion
    };

    peliculas.push(nuevaPelicula);

    res.status(201).json({
        mensaje: 'Pelicula agregada correctamente',
        datos: nuevaPelicula
    });
});

// Update - Modificar una pelicula existente
app.put('/peliculas/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const pelicula = peliculas.find(p => p.id === id);

    if(!pelicula) {
        return res.status(404).json({
            mensaje: 'Pelicula no encontrada'
        });
    }

    // Actualizar los campos del registro
    pelicula.nombre = req.body.nombre;
    pelicula.director = req.body.director;
    pelicula.duracion = req.body.duracion;
    pelicula.imagen = req.body.duracion;
    pelicula.año = req.body.año;
    pelicula.calificacion = req.body.calificacion;

    res.status(200).json({
        mensaje: 'Pelicula actualizada correctamente',
        datos: pelicula
    });
});

// Delete - Eliminar una pelicula
app.delete('/peliculas/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const indice = peliculas.findIndex(p => p.id === id);

    if(!indice) {
        return res.status(404).json({
            mensaje: 'Pelicula no encontrada'
        });
    }

    peliculas.splice(indice, 1);

    res.status(200).json({
        mensaje: 'Pelicula eliminada correctamente'
    });
});

// Iniciar servidor
app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});