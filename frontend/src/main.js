// Punto de entrada de la aplicación: registra las rutas y arranca el enrutador

import "./styles/main.css";
import { iniciarEnrutador, registrarRuta } from "./router.js";
import { ENTIDADES } from "./config/entidades.js";
import { renderizarMenu } from "./views/menu.js";
import { renderizarFormulario } from "./views/formulario.js";

// Identificador del contenedor raíz definido en index.html
const CONTENEDOR_APP_ID = "app";

// Contenedor raíz donde se renderizan todas las vistas
const contenedor = document.getElementById(CONTENEDOR_APP_ID);

// Ruta principal: menú con los accesos a todas las secciones
registrarRuta("/", () => renderizarMenu(contenedor));

// Registra una ruta por cada entidad para mostrar su formulario correspondiente
ENTIDADES.forEach((entidad) => {
  registrarRuta(`/${entidad.id}`, () => renderizarFormulario(contenedor, entidad.id));
});

// Inicia el enrutador para mostrar la vista correspondiente a la URL actual
iniciarEnrutador();
