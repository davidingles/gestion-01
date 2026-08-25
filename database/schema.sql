-- =====================================================================
-- Esquema inicial de la base de datos "gestion_fabrica" (PostgreSQL)
-- Ejecutar con: psql -U postgres -d gestion_fabrica -f schema.sql
-- =====================================================================

-- Clientes de la fábrica
CREATE TABLE clientes (
    id SERIAL PRIMARY KEY,
    nombre TEXT NOT NULL,
    telefono TEXT,
    email TEXT,
    direccion TEXT,
    creado_en TIMESTAMP NOT NULL DEFAULT now()
);

-- Proveedores de materias primas
CREATE TABLE proveedores (
    id SERIAL PRIMARY KEY,
    nombre TEXT NOT NULL,
    telefono TEXT,
    email TEXT,
    direccion TEXT,
    creado_en TIMESTAMP NOT NULL DEFAULT now()
);

-- Clichés de impresión
CREATE TABLE cliches (
    id SERIAL PRIMARY KEY,
    codigo TEXT NOT NULL,
    descripcion TEXT,
    cliente_id INTEGER REFERENCES clientes(id),
    fecha_alta DATE,
    creado_en TIMESTAMP NOT NULL DEFAULT now()
);

-- Pedidos de la fábrica
CREATE TABLE pedidos (
    id SERIAL PRIMARY KEY,
    numero TEXT NOT NULL,
    cliente_id INTEGER NOT NULL REFERENCES clientes(id),
    fecha DATE,
    estado TEXT,
    creado_en TIMESTAMP NOT NULL DEFAULT now()
);

-- Trabajadores de la plantilla
CREATE TABLE trabajadores (
    id SERIAL PRIMARY KEY,
    nombre TEXT NOT NULL,
    apellidos TEXT NOT NULL,
    puesto TEXT,
    telefono TEXT,
    creado_en TIMESTAMP NOT NULL DEFAULT now()
);

-- Artículos fabricados o comercializados por la fábrica
CREATE TABLE articulos (
    id SERIAL PRIMARY KEY,
    codigo TEXT NOT NULL,
    nombre TEXT NOT NULL,
    stock INTEGER,
    precio NUMERIC(10, 2),
    creado_en TIMESTAMP NOT NULL DEFAULT now()
);

-- Tintas de impresión utilizadas en la producción
CREATE TABLE tintas (
    id SERIAL PRIMARY KEY,
    codigo TEXT NOT NULL,
    color TEXT,
    proveedor TEXT,
    stock INTEGER,
    creado_en TIMESTAMP NOT NULL DEFAULT now()
);
