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

// Definición de los recursos de la API: un recurso por tabla de la base de datos.
// Cada recurso declara las columnas editables, las obligatorias y las numéricas,
// junto con las consultas de listado y de detalle.
const RECURSOS = [
  {
    entidad: "clientes",
    tabla: "clientes",
    columnas: ["nombre", "telefono", "email", "direccion"],
    obligatorias: ["nombre"],
    numericas: [],
    columnasBusqueda: ["nombre", "telefono", "email", "direccion"],
    consultaListado: "SELECT id, nombre, telefono, email, direccion FROM clientes ORDER BY id",
  },
  {
    entidad: "proveedores",
    tabla: "proveedores",
    columnas: ["nombre", "telefono", "email", "direccion"],
    obligatorias: ["nombre"],
    numericas: [],
    columnasBusqueda: ["nombre", "telefono", "email", "direccion"],
    consultaListado: "SELECT id, nombre, telefono, email, direccion FROM proveedores ORDER BY id",
  },
  {
    entidad: "cliches",
    tabla: "cliches",
    columnas: ["codigo", "descripcion", "cliente_id", "fecha_alta"],
    obligatorias: ["codigo"],
    numericas: ["cliente_id"],
    columnasBusqueda: ["codigo", "descripcion"],
    consultaListado: `SELECT c.id, c.codigo, c.descripcion, c.fecha_alta AS fecha, cl.nombre AS cliente
                     FROM cliches c
                     LEFT JOIN clientes cl ON cl.id = c.cliente_id
                     ORDER BY c.id`,
    consultaIndividual: `SELECT c.id, c.codigo, c.descripcion, c.fecha_alta AS fecha, c.cliente_id, cl.nombre AS cliente
                         FROM cliches c
                         LEFT JOIN clientes cl ON cl.id = c.cliente_id
                         WHERE c.id = $1`,
  },
  {
    entidad: "pedidos",
    tabla: "pedidos",
    columnas: ["numero", "cliente_id", "fecha", "estado"],
    obligatorias: ["numero", "cliente_id"],
    numericas: ["cliente_id"],
    columnasBusqueda: ["numero", "estado"],
    consultaListado: `SELECT p.id, p.numero, p.fecha, p.estado, cl.nombre AS cliente
                     FROM pedidos p
                     JOIN clientes cl ON cl.id = p.cliente_id
                     ORDER BY p.id`,
    consultaIndividual: `SELECT p.id, p.numero, p.fecha, p.estado, p.cliente_id, cl.nombre AS cliente
                         FROM pedidos p
                         JOIN clientes cl ON cl.id = p.cliente_id
                         WHERE p.id = $1`,
  },
  {
    entidad: "trabajadores",
    tabla: "trabajadores",
    columnas: ["nombre", "apellidos", "puesto", "telefono"],
    obligatorias: ["nombre", "apellidos"],
    numericas: [],
    columnasBusqueda: ["nombre", "apellidos", "puesto", "telefono"],
    consultaListado: "SELECT id, nombre, apellidos, puesto, telefono FROM trabajadores ORDER BY id",
  },
  {
    entidad: "articulos",
    tabla: "articulos",
    columnas: ["codigo", "nombre", "stock", "precio"],
    obligatorias: ["codigo", "nombre"],
    numericas: ["stock", "precio"],
    columnasBusqueda: ["codigo", "nombre"],
    consultaListado: "SELECT id, codigo, nombre, stock, precio FROM articulos ORDER BY id",
  },
  {
    entidad: "tintas",
    tabla: "tintas",
    columnas: ["codigo", "color", "proveedor", "stock"],
    obligatorias: ["codigo"],
    numericas: ["stock"],
    columnasBusqueda: ["codigo", "color", "proveedor"],
    consultaListado: "SELECT id, codigo, color, proveedor, stock FROM tintas ORDER BY id",
  },
];

// Devuelve el recurso correspondiente a una entidad o undefined si no existe
function encontrarRecurso(entidad) {
  return RECURSOS.find((recurso) => recurso.entidad === entidad);
}

// Normaliza el valor recibido para una columna:
// - los valores nulos o vacíos se convierten en NULL
// - las columnas numéricas se convierten a número (o NULL si el valor no es válido)
function normalizarValor(recurso, columna, valor) {
  if (valor === null || valor === undefined) {
    return null;
  }

  if (typeof valor === "string" && valor.trim() === "") {
    return null;
  }

  if (recurso.numericas.includes(columna)) {
    const numero = Number(valor);
    return Number.isNaN(numero) ? null : numero;
  }

  return valor;
}

// Listado de registros de una entidad
app.get("/api/:entidad", async (request, response) => {
  const recurso = encontrarRecurso(request.params.entidad);

  if (!recurso) {
    return response.status(404).json({ error: "Sección no encontrada" });
  }

  try {
    const resultado = await pool.query(recurso.consultaListado);
    response.json(resultado.rows);
  } catch (error) {
    console.error(`Error al obtener ${recurso.entidad}:`, error.message);
    response
      .status(500)
      .json({ error: `No se pudieron obtener los registros de ${recurso.entidad}` });
  }
});

// Búsqueda local de registros de una entidad por texto.
// Devuelve el id y una etiqueta legible de cada coincidencia para que el
// frontend pueda abrir el registro completo con su ficha de edición.
app.get("/api/:entidad/buscar", async (request, response) => {
  const recurso = encontrarRecurso(request.params.entidad);

  if (!recurso) {
    return response.status(404).json({ error: "Sección no encontrada" });
  }

  const texto = String(request.query.q || "").trim();

  if (texto === "") {
    return response.json([]);
  }

  // El patrón se pasa como parámetro para evitar inyección SQL
  const patron = `%${texto}%`;
  const condiciones = recurso.columnasBusqueda.map((columna) => `${columna}::text ILIKE $1`);
  const etiqueta = recurso.columnasBusqueda
    .map((columna) => `NULLIF(${columna}::text, '')`)
    .join(", ");

  const consulta = `SELECT id, concat_ws(' — ', ${etiqueta}) AS etiqueta
                    FROM ${recurso.tabla}
                    WHERE ${condiciones.join(" OR ")}
                    ORDER BY id
                    LIMIT 20`;

  try {
    const resultado = await pool.query(consulta, [patron]);
    response.json(resultado.rows);
  } catch (error) {
    console.error(`Error al buscar en ${recurso.entidad}:`, error.message);
    response.status(500).json({ error: `No se pudieron buscar registros en ${recurso.entidad}` });
  }
});

// Obtención de un único registro para editarlo
app.get("/api/:entidad/:id", async (request, response) => {
  const recurso = encontrarRecurso(request.params.entidad);

  if (!recurso) {
    return response.status(404).json({ error: "Sección no encontrada" });
  }

  const id = Number(request.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return response.status(400).json({ error: "Identificador no válido" });
  }

  const consulta = recurso.consultaIndividual || `SELECT * FROM ${recurso.tabla} WHERE id = $1`;

  try {
    const resultado = await pool.query(consulta, [id]);

    if (resultado.rows.length === 0) {
      return response.status(404).json({ error: "Registro no encontrado" });
    }

    response.json(resultado.rows[0]);
  } catch (error) {
    console.error(`Error al obtener ${recurso.entidad}:`, error.message);
    response.status(500).json({ error: "No se pudo obtener el registro" });
  }
});

// Alta de un nuevo registro
app.post("/api/:entidad", async (request, response) => {
  const recurso = encontrarRecurso(request.params.entidad);

  if (!recurso) {
    return response.status(404).json({ error: "Sección no encontrada" });
  }

  const datos = request.body || {};

  // Valida que estén presentes los campos obligatorios
  const faltantes = recurso.obligatorias.filter((columna) => {
    const valor = datos[columna];
    return (
      valor === undefined || valor === null || (typeof valor === "string" && valor.trim() === "")
    );
  });

  if (faltantes.length > 0) {
    return response
      .status(400)
      .json({ error: `Faltan campos obligatorios: ${faltantes.join(", ")}` });
  }

  // Solo se insertan las columnas declaradas en el recurso (lista blanca)
  const columnas = recurso.columnas.filter((columna) => datos[columna] !== undefined);
  const valores = columnas.map((columna) => normalizarValor(recurso, columna, datos[columna]));
  const marcadores = columnas.map((_, indice) => `$${indice + 1}`);

  const consulta = `INSERT INTO ${recurso.tabla} (${columnas.join(", ")})
                    VALUES (${marcadores.join(", ")})
                    RETURNING *`;

  try {
    const resultado = await pool.query(consulta, valores);
    response.status(201).json(resultado.rows[0]);
  } catch (error) {
    console.error(`Error al crear en ${recurso.entidad}:`, error.message);
    response.status(500).json({ error: "No se pudo crear el registro" });
  }
});

// Actualización de un registro existente
app.put("/api/:entidad/:id", async (request, response) => {
  const recurso = encontrarRecurso(request.params.entidad);

  if (!recurso) {
    return response.status(404).json({ error: "Sección no encontrada" });
  }

  const id = Number(request.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return response.status(400).json({ error: "Identificador no válido" });
  }

  const datos = request.body || {};

  // Solo se actualizan las columnas declaradas en el recurso y presentes en el cuerpo
  const columnas = recurso.columnas.filter((columna) => datos[columna] !== undefined);

  if (columnas.length === 0) {
    return response.status(400).json({ error: "No hay campos que actualizar" });
  }

  // Rechaza los campos obligatorios que se envíen vacíos
  const vacios = recurso.obligatorias.filter((columna) => {
    const valor = datos[columna];
    return (
      valor !== undefined && (valor === null || (typeof valor === "string" && valor.trim() === ""))
    );
  });

  if (vacios.length > 0) {
    return response.status(400).json({ error: `Campos obligatorios vacíos: ${vacios.join(", ")}` });
  }

  const asignaciones = columnas.map((columna, indice) => `${columna} = $${indice + 1}`);
  const valores = columnas.map((columna) => normalizarValor(recurso, columna, datos[columna]));
  valores.push(id);

  const consulta = `UPDATE ${recurso.tabla}
                    SET ${asignaciones.join(", ")}
                    WHERE id = $${valores.length}
                    RETURNING *`;

  try {
    const resultado = await pool.query(consulta, valores);

    if (resultado.rowCount === 0) {
      return response.status(404).json({ error: "Registro no encontrado" });
    }

    response.json(resultado.rows[0]);
  } catch (error) {
    console.error(`Error al actualizar en ${recurso.entidad}:`, error.message);
    response.status(500).json({ error: "No se pudo actualizar el registro" });
  }
});

// Borrado de un registro
app.delete("/api/:entidad/:id", async (request, response) => {
  const recurso = encontrarRecurso(request.params.entidad);

  if (!recurso) {
    return response.status(404).json({ error: "Sección no encontrada" });
  }

  const id = Number(request.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return response.status(400).json({ error: "Identificador no válido" });
  }

  try {
    const resultado = await pool.query(`DELETE FROM ${recurso.tabla} WHERE id = $1`, [id]);

    if (resultado.rowCount === 0) {
      return response.status(404).json({ error: "Registro no encontrado" });
    }

    response.status(204).end();
  } catch (error) {
    console.error(`Error al eliminar en ${recurso.entidad}:`, error.message);

    // 23503 es la violación de clave foránea: el registro está referenciado por otros
    if (error.code === "23503") {
      return response
        .status(409)
        .json({ error: "No se puede eliminar porque otros registros dependen de él" });
    }

    response.status(500).json({ error: "No se pudo eliminar el registro" });
  }
});

// Arranque del servidor HTTP
app.listen(PUERTO, () => {
  console.log(`Servidor escuchando en http://localhost:${PUERTO}`);
});
