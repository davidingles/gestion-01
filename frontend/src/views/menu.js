// Vista del menú principal: muestra los accesos a cada sección de la aplicación

import { ENTIDADES } from "../config/entidades.js";

// Renderiza el menú principal dentro del contenedor indicado.
// Al pulsar un botón se invoca la función alSeleccionar con el id de la entidad.
export function renderizarMenu(contenedor, alSeleccionar) {
  contenedor.innerHTML = "";

  const encabezado = document.createElement("header");
  encabezado.className = "encabezado";

  const titulo = document.createElement("h1");
  titulo.className = "encabezado__titulo";
  titulo.textContent = "Gestión de Fábrica";

  const subtitulo = document.createElement("p");
  subtitulo.className = "encabezado__subtitulo";
  subtitulo.textContent = "Selecciona una sección para continuar";

  encabezado.appendChild(titulo);
  encabezado.appendChild(subtitulo);

  const lista = document.createElement("nav");
  lista.className = "menu";

  ENTIDADES.forEach((entidad) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "menu__boton";
    boton.textContent = entidad.titulo;
    boton.setAttribute("aria-label", `Mostrar el formulario de ${entidad.titulo}`);
    boton.addEventListener("click", () => alSeleccionar(entidad.id));
    lista.appendChild(boton);
  });

  contenedor.appendChild(encabezado);
  contenedor.appendChild(lista);
}
