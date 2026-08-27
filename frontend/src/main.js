// Punto de entrada de la aplicación: monta el menú, el buscador y la ventana de contenido

import "./styles/main.css";
import { renderizarMenu } from "./views/menu.js";
import { renderizarListado, cargarRegistroParaEditar } from "./views/listado.js";
import { renderizarBuscador } from "./views/buscador.js";
import { obtenerEntidadPorId } from "./config/entidades.js";

// Identificador del contenedor raíz definido en index.html
const CONTENEDOR_APP_ID = "app";

// Contenedor raíz de la aplicación
const contenedor = document.getElementById(CONTENEDOR_APP_ID);

// Contenedor superior: aloja el menú con los botones de cada sección
const contenedorMenu = document.createElement("div");
contenedorMenu.className = "contenedor-menu";

// Contenedor intermedio: aloja el buscador siempre visible
const contenedorBuscador = document.createElement("div");
contenedorBuscador.className = "contenedor-buscador";

// Contenedor inferior: aloja la ventana con el contenido de la sección seleccionada
const contenedorPanel = document.createElement("div");
contenedorPanel.className = "contenedor-panel";

contenedor.appendChild(contenedorMenu);
contenedor.appendChild(contenedorBuscador);
contenedor.appendChild(contenedorPanel);

// Entidad que tiene abierta el usuario en la ventana inferior
let entidadActiva = null;

// Abre el formulario de edición del registro encontrado desde la búsqueda
function abrirRegistroDesdeBusqueda(resultado) {
  if (!entidadActiva) {
    return;
  }
  cargarRegistroParaEditar(contenedorPanel, entidadActiva, resultado.id);
}

// Renderiza el menú; al pulsar un botón se activa su sección, su buscador y su listado
renderizarMenu(contenedorMenu, (idEntidad) => {
  entidadActiva = obtenerEntidadPorId(idEntidad);
  renderizarBuscador(contenedorBuscador, entidadActiva, abrirRegistroDesdeBusqueda);
  renderizarListado(contenedorPanel, idEntidad);
});

// Estado inicial: sin sección abierta, el buscador queda deshabilitado
renderizarBuscador(contenedorBuscador, null, null);
