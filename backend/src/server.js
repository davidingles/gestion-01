// Punto de entrada del servidor HTTP de la API del sistema de gestión

const express = require("express");
const cors = require("cors");

const pool = require("./config/database");

// Carga las variables de entorno desde el archivo .env
require("dotenv").config();

// Puerto en el que escucha el servidor (por defecto 3000)
const PUERTO = process.env.PUERTO || 3000;

const app = express();

// Middlewares de la aplicación
app.use(cors());
app.use(express.json());

// Ruta de comprobación del estado del servidor
app.get("/api/salud", (request, response) => {
  response.json({ estado: "ok", servicio: "gestion-fabrica-backend" });
});

// Ruta de comprobación de la conexión a la base de datos
app.get("/api/salud/base-datos", async (request, response) => {
  try {
    await pool.query("SELECT 1");
    response.json({ estado: "ok", baseDeDatos: "conectada" });
  } catch (error) {
    response.status(500).json({ estado: "error", baseDeDatos: "no disponible" });
  }
});

// Arranque del servidor HTTP
app.listen(PUERTO, () => {
  console.log(`Servidor escuchando en http://localhost:${PUERTO}`);
});
