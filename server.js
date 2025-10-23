// Importar el módulo de Express y CORS
import express from "express";

// Crear una instancia de la aplicación Express
const app = express();
// Middleware para poder procesar datos en formato JSON
app.use(express.json());

// Definir una ruta básica (endpoint) de prueba
app.get("/", (req, res) => {
    res.send("Servidor iniciado");
});

/*app.get("/usuario", (req, res) => {
    const usuario = { id: 1, nombre: 'Carlos', rol: 'admin' };
    res.json(usuario);
});
*/

/*
const usuarios = [
    { nombre: "Fran", apellido: "Mejias", rol: "Admin" },
    { nombre: "Pepe", apellido: "Salas", rol: "User" },
    { nombre: "Andy", apellido: "Jan", rol: "Admin" },
    { nombre: "Perro", apellido: "Sanche", rol: "Mentiroso" }
];
app.get("/usuarios", (req, res) => {
    usuarios.forEach(Usuario => {
        res.json(Usuario);
    });

});
*/

app.get("/usuario/:id/", (req, res) => {
    const id = req.params.id;
    const usuario = { id: 2, nombre: 'Pepe', rol: 'user' };
    res.json(usuario);
});

app.get("/usuario", (req, res) => {
    const apellido = req.query.apellido;
    const usuario = { id: 2, nombre: 'Fran', rol: 'user', apellido: 'Mejias' };
    res.json(usuario);
});

app.post("/nuevo", (req, res) => {
    res.send("Has hecho un post")
});

// Definir el puerto donde escuchará el servidor
const PORT = 3000;
const LAN_IP = '0.0.0.0';
// Iniciar el servidor y escuchar peticiones en el puerto definido
app.listen(PORT, LAN_IP, () => {
    console.log(`✅ Servidor en ejecución: http://localhost:${PORT}`);
});