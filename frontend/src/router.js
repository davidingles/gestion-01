// Enrutador sencillo basado en el hash de la URL.
// Permite navegar entre el menú principal y los formularios sin recargar la página.

// Mapa que almacena las rutas registradas junto a su función de renderizado
const rutasRegistradas = new Map();

// Registra una ruta con su función de renderizado
export function registrarRuta(ruta, manejador) {
  rutasRegistradas.set(ruta, manejador);
}

// Parsea el hash actual y devuelve la ruta y sus parámetros
function obtenerRutaActual() {
  const hash = window.location.hash.slice(1) || "/";
  const [ruta, ...resto] = hash.split("/");
  const parametro = resto.join("/");
  return { ruta: `/${ruta}`, parametro };
}

// Renderiza la vista correspondiente a la ruta actual
function renderizar() {
  const { ruta, parametro } = obtenerRutaActual();
  const manejador = rutasRegistradas.get(ruta) || rutasRegistradas.get("/");

  if (manejador) {
    manejador(parametro);
  }
}

// Navega a una ruta actualizando el hash de la URL
export function navegar(ruta) {
  window.location.hash = ruta;
}

// Inicializa el enrutador escuchando los cambios de hash
export function iniciarEnrutador() {
  window.addEventListener("hashchange", renderizar);
  renderizar();
}
