// Definición central de las entidades de la aplicación.
// Cada entidad representa una sección del menú y su formulario asociado.

export const ENTIDADES = [
  {
    id: "clientes",
    titulo: "Clientes",
    descripcion: "Alta y consulta de clientes de la fábrica",
    campos: [
      { id: "nombre", etiqueta: "Nombre", tipo: "text", requerido: true },
      { id: "telefono", etiqueta: "Teléfono", tipo: "tel", requerido: false },
      { id: "email", etiqueta: "Correo electrónico", tipo: "email", requerido: false },
      { id: "direccion", etiqueta: "Dirección", tipo: "text", requerido: false },
    ],
  },
  {
    id: "proveedores",
    titulo: "Proveedores",
    descripcion: "Gestión de proveedores de materias primas",
    campos: [
      { id: "nombre", etiqueta: "Nombre", tipo: "text", requerido: true },
      { id: "telefono", etiqueta: "Teléfono", tipo: "tel", requerido: false },
      { id: "email", etiqueta: "Correo electrónico", tipo: "email", requerido: false },
      { id: "direccion", etiqueta: "Dirección", tipo: "text", requerido: false },
    ],
  },
  {
    id: "cliches",
    titulo: "Clichés",
    descripcion: "Registro de clichés de impresión",
    campos: [
      { id: "codigo", etiqueta: "Código", tipo: "text", requerido: true },
      { id: "descripcion", etiqueta: "Descripción", tipo: "text", requerido: false },
      { id: "cliente", etiqueta: "Cliente", tipo: "text", requerido: false },
      { id: "fecha", etiqueta: "Fecha de alta", tipo: "date", requerido: false },
    ],
  },
  {
    id: "pedidos",
    titulo: "Pedidos",
    descripcion: "Gestión de pedidos de la fábrica",
    campos: [
      { id: "numero", etiqueta: "Número de pedido", tipo: "text", requerido: true },
      { id: "cliente", etiqueta: "Cliente", tipo: "text", requerido: true },
      { id: "fecha", etiqueta: "Fecha", tipo: "date", requerido: false },
      { id: "estado", etiqueta: "Estado", tipo: "text", requerido: false },
    ],
  },
  {
    id: "trabajadores",
    titulo: "Trabajadores",
    descripcion: "Plantilla de trabajadores de la fábrica",
    campos: [
      { id: "nombre", etiqueta: "Nombre", tipo: "text", requerido: true },
      { id: "apellidos", etiqueta: "Apellidos", tipo: "text", requerido: true },
      { id: "puesto", etiqueta: "Puesto", tipo: "text", requerido: false },
      { id: "telefono", etiqueta: "Teléfono", tipo: "tel", requerido: false },
    ],
  },
  {
    id: "articulos",
    titulo: "Artículos",
    descripcion: "Gestión de artículos de la fábrica",
    campos: [
      { id: "codigo", etiqueta: "Código", tipo: "text", requerido: true },
      { id: "nombre", etiqueta: "Nombre", tipo: "text", requerido: true },
      { id: "stock", etiqueta: "Stock", tipo: "number", requerido: false },
      { id: "precio", etiqueta: "Precio", tipo: "number", requerido: false },
    ],
  },
  {
    id: "tintas",
    titulo: "Tintas",
    descripcion: "Registro de tintas de impresión",
    campos: [
      { id: "codigo", etiqueta: "Código", tipo: "text", requerido: true },
      { id: "color", etiqueta: "Color", tipo: "text", requerido: false },
      { id: "proveedor", etiqueta: "Proveedor", tipo: "text", requerido: false },
      { id: "stock", etiqueta: "Stock", tipo: "number", requerido: false },
    ],
  },
];

// Devuelve una entidad por su id o undefined si no existe
export function obtenerEntidadPorId(id) {
  return ENTIDADES.find((entidad) => entidad.id === id);
}
