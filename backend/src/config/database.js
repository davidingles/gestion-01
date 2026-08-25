// Configuración de la conexión a PostgreSQL mediante un pool de conexiones

const { Pool } = require("pg");

// Carga las variables de entorno desde el archivo .env
require("dotenv").config();

// Parámetros de conexión leídos desde las variables de entorno
const OPCIONES_CONEXION = {
  host: process.env.BD_HOST,
  port: process.env.BD_PUERTO,
  database: process.env.BD_NOMBRE,
  user: process.env.BD_USUARIO,
  password: process.env.BD_CLAVE,
};

// Pool de conexiones reutilizable en toda la aplicación
const pool = new Pool(OPCIONES_CONEXION);

module.exports = pool;
