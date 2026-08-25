// Vista de formulario genérica: muestra el formulario de una entidad dada

import { obtenerEntidadPorId } from "../config/entidades.js";
import { navegar } from "../router.js";

// Renderiza el formulario de la entidad indicada dentro del contenedor
export function renderizarFormulario(contenedor, idEntidad) {
  const entidad = obtenerEntidadPorId(idEntidad);

  contenedor.innerHTML = "";

  // Si la entidad no existe, muestra un aviso y un botón para volver al menú
  if (!entidad) {
    const aviso = document.createElement("section");
    aviso.className = "formulario formulario--error";

    const mensaje = document.createElement("p");
    mensaje.textContent = "No se encontró la sección solicitada.";

    const botonVolver = document.createElement("button");
    botonVolver.type = "button";
    botonVolver.className = "boton-volver";
    botonVolver.textContent = "Volver al menú";
    botonVolver.addEventListener("click", () => navegar("/"));

    aviso.appendChild(mensaje);
    aviso.appendChild(botonVolver);
    contenedor.appendChild(aviso);
    return;
  }

  const formulario = document.createElement("form");
  formulario.className = "formulario";
  formulario.setAttribute("novalidate", "");

  // Encabezado del formulario con botón de volver, título y descripción
  const encabezado = document.createElement("header");
  encabezado.className = "formulario__encabezado";

  const botonVolver = document.createElement("button");
  botonVolver.type = "button";
  botonVolver.className = "boton-volver";
  botonVolver.textContent = "← Volver";
  botonVolver.addEventListener("click", () => navegar("/"));

  const titulo = document.createElement("h1");
  titulo.className = "formulario__titulo";
  titulo.textContent = `Formulario de ${entidad.titulo}`;

  const descripcion = document.createElement("p");
  descripcion.className = "formulario__descripcion";
  descripcion.textContent = entidad.descripcion;

  encabezado.appendChild(botonVolver);
  encabezado.appendChild(titulo);
  encabezado.appendChild(descripcion);
  formulario.appendChild(encabezado);

  // Genera un campo de entrada por cada campo definido en la entidad
  entidad.campos.forEach((campo) => {
    const grupo = document.createElement("div");
    grupo.className = "campo";

    const etiqueta = document.createElement("label");
    etiqueta.className = "campo__etiqueta";
    etiqueta.setAttribute("for", `campo-${campo.id}`);
    etiqueta.textContent = campo.etiqueta;

    const entrada = document.createElement("input");
    entrada.className = "campo__entrada";
    entrada.type = campo.tipo;
    entrada.id = `campo-${campo.id}`;
    entrada.name = campo.id;
    entrada.required = campo.requerido;

    grupo.appendChild(etiqueta);
    grupo.appendChild(entrada);
    formulario.appendChild(grupo);
  });

  const botonGuardar = document.createElement("button");
  botonGuardar.type = "submit";
  botonGuardar.className = "boton-primario";
  botonGuardar.textContent = "Guardar";
  formulario.appendChild(botonGuardar);

  // El guardado aún no está implementado: solo se evita el envío real del formulario
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
  });

  contenedor.appendChild(formulario);
}
