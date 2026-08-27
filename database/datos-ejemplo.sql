-- =====================================================================
-- Datos de ejemplo para la base de datos "gestion_fabrica" (PostgreSQL)
-- Ejecutar después de schema.sql, sobre una base de datos recién creada:
--   psql -U postgres -d gestion_fabrica -f datos-ejemplo.sql
-- =====================================================================

-- Clientes de la fábrica (5 registros)
INSERT INTO clientes (id, nombre, telefono, email, direccion) VALUES
  (1, 'Cartonajes del Sur, S.L.', '954 123 456', 'pedidos@cartonajesdelsur.es', 'Polígono Industrial La Red, Nave 12, Sevilla'),
  (2, 'Envases Levante S.A.', '963 234 567', 'compras@envaseslevante.com', 'C/ Industria 45, Valencia'),
  (3, 'Papelera del Ebro', '976 345 678', 'administracion@papeleradelebro.es', 'Av. de la Rioja 8, Zaragoza'),
  (4, 'Embalajes Costa Verde', '985 456 789', 'info@embalajescostaverde.com', 'C/ Puerto 3, Gijón'),
  (5, 'Cartonajes Mancha', '926 567 890', 'ventas@cartonajesmancha.es', 'Pol. Campollano, Nave 21, Albacete');

-- Proveedores de materias primas (5 registros)
INSERT INTO proveedores (id, nombre, telefono, email, direccion) VALUES
  (1, 'Tintas Gráficas Ibérica', '916 123 456', 'pedidos@tintasgraficas.es', 'C/ Tinta 10, Madrid'),
  (2, 'Papel y Cartón del Norte', '943 234 567', 'ventas@papelcartonnorte.com', 'Pol. Ircio, Burgos'),
  (3, 'Químicos de Impresión, S.A.', '933 345 678', 'info@quimicosimpresion.com', 'C/ Color 22, Barcelona'),
  (4, 'Placas y Clichés Levante', '964 456 789', 'pedidos@placasycliches.es', 'C/ Grabado 7, Castellón'),
  (5, 'Suministros Fabril Mediterráneo', '952 567 890', 'ventas@suministrosfabril.es', 'Pol. Guadalhorce, Nave 4, Málaga');

-- Clichés de impresión (5 registros)
INSERT INTO cliches (id, codigo, descripcion, cliente_id, fecha_alta) VALUES
  (1, 'CLI-0001', 'Cliché del logo de Cartonajes del Sur', 1, '2026-01-10'),
  (2, 'CLI-0002', 'Cliché de caja para Envases Levante', 2, '2026-02-15'),
  (3, 'CLI-0003', 'Cliché de etiqueta para Papelera del Ebro', 3, '2026-03-20'),
  (4, 'CLI-0004', 'Cliché de embalaje para Costa Verde', 4, '2026-04-05'),
  (5, 'CLI-0005', 'Cliché de caja para Cartonajes Mancha', 5, '2026-05-18');

-- Pedidos de la fábrica (5 registros)
INSERT INTO pedidos (id, numero, cliente_id, fecha, estado) VALUES
  (1, 'PED-2026-001', 1, '2026-06-01', 'pendiente'),
  (2, 'PED-2026-002', 2, '2026-06-10', 'en producción'),
  (3, 'PED-2026-003', 3, '2026-06-15', 'completado'),
  (4, 'PED-2026-004', 4, '2026-06-20', 'pendiente'),
  (5, 'PED-2026-005', 5, '2026-06-25', 'en producción');

-- Trabajadores de la plantilla (5 registros)
INSERT INTO trabajadores (id, nombre, apellidos, puesto, telefono) VALUES
  (1, 'María', 'García López', 'Maquinista', '600 111 222'),
  (2, 'José', 'Martínez Ruiz', 'Impresor', '600 222 333'),
  (3, 'Lucía', 'Fernández Gil', 'Control de calidad', '600 333 444'),
  (4, 'Carlos', 'Sánchez Mora', 'Almacén', '600 444 555'),
  (5, 'Ana', 'Romero Vega', 'Administración', '600 555 666');

-- Artículos fabricados o comercializados (5 registros)
INSERT INTO articulos (id, codigo, nombre, stock, precio) VALUES
  (1, 'ART-001', 'Caja de cartón 30x20x10', 1200, 0.85),
  (2, 'ART-002', 'Caja de cartón 40x30x20', 800, 1.20),
  (3, 'ART-003', 'Plancha separadora', 3000, 0.15),
  (4, 'ART-004', 'Bandeja troquelada', 500, 0.90),
  (5, 'ART-005', 'Embalaje de transporte', 650, 2.50);

-- Tintas de impresión (5 registros)
INSERT INTO tintas (id, codigo, color, proveedor, stock) VALUES
  (1, 'TIN-001', 'Negro', 'Tintas Gráficas Ibérica', 50),
  (2, 'TIN-002', 'Cian', 'Tintas Gráficas Ibérica', 35),
  (3, 'TIN-003', 'Magenta', 'Químicos de Impresión, S.A.', 40),
  (4, 'TIN-004', 'Amarillo', 'Tintas Gráficas Ibérica', 45),
  (5, 'TIN-005', 'Blanco', 'Suministros Fabril Mediterráneo', 20);

-- Ajusta las secuencias para que los próximos INSERT sin id no choquen
ALTER SEQUENCE clientes_id_seq RESTART WITH 6;
ALTER SEQUENCE proveedores_id_seq RESTART WITH 6;
ALTER SEQUENCE cliches_id_seq RESTART WITH 6;
ALTER SEQUENCE pedidos_id_seq RESTART WITH 6;
ALTER SEQUENCE trabajadores_id_seq RESTART WITH 6;
ALTER SEQUENCE articulos_id_seq RESTART WITH 6;
ALTER SEQUENCE tintas_id_seq RESTART WITH 6;
