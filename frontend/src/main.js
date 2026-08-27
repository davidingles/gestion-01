// Punto de entrada de la aplicación: monta el menú y la ventana de contenido

import "./styles/main.css";
import { renderizarMenu } from "./views/menu.js";
import { renderizarListado } from "./views/listado.js";

// Identificador del contenedor raíz definido en index.html
const CONTENEDOR_APP_ID = "app";

// Contenedor raíz de la aplicación
const contenedor = document.getElementById(CONTENEDOR_APP_ID);

// Contenedor superior: aloja el menú con los botones de cada sección
const contenedorMenu = document.createElement("div");
contenedorMenu.className = "contenedor-menu";

// Contenedor inferior: aloja la ventana con el contenido de la sección seleccionada
const contenedorPanel = document.createElement("div");
contenedorPanel.className = "contenedor-panel";

contenedor.appendChild(contenedorMenu);
contenedor.appendChild(contenedorPanel);

// Renderiza el menú; al pulsar un botón se muestra su listado en la ventana inferior
renderizarMenu(contenedorMenu, (idEntidad) => {
  renderizarListado(contenedorPanel, idEntidad);
});
