// Vista de formulario genérica: alta y edición de una entidad mediante la API

import { obtenerEntidadPorId } from "../config/entidades.js";
import { URL_API } from "../config/api.js";

// Renderiza el formulario de la entidad indicada dentro del contenedor.
// Si se recibe un registro existente, el formulario trabaja en modo edición.
// Al guardar o cancelar se invoca la función alVolver para recargar el listado.
export function renderizarFormulario(
  contenedor,
  idEntidad,
  registroExistente = null,
  alVolver = null
) {
  const entidad = obtenerEntidadPorId(idEntidad);

  contenedor.innerHTML = "";

  // Si la entidad no existe, muestra un aviso
  if (!entidad) {
    const aviso = document.createElement("section");
    aviso.className = "formulario formulario--error";

    const mensaje = document.createElement("p");
    mensaje.textContent = "No se encontró la sección solicitada.";

    aviso.appendChild(mensaje);
    contenedor.appendChild(aviso);
    return;
  }

  const formulario = document.createElement("form");
  formulario.className = "formulario";
  formulario.setAttribute("novalidate", "");

  // Encabezado del formulario con título y descripción
  const encabezado = document.createElement("header");
  encabezado.className = "formulario__encabezado";

  const titulo = document.createElement("h1");
  titulo.className = "formulario__titulo";
  titulo.textContent = registroExistente
    ? `Editar ${entidad.titulo}`
    : `Formulario de ${entidad.titulo}`;

  const descripcion = document.createElement("p");
  descripcion.className = "formulario__descripcion";
  descripcion.textContent = entidad.descripcion;

  encabezado.appendChild(titulo);
  encabezado.appendChild(descripcion);
  formulario.appendChild(encabezado);

  // Mensaje de estado (éxito o error) que se muestra tras intentar guardar
  const mensaje = document.createElement("p");
  mensaje.className = "formulario__mensaje";
  mensaje.setAttribute("aria-live", "polite");
  formulario.appendChild(mensaje);

  // Genera un campo de entrada por cada campo definido en la entidad
  entidad.campos.forEach((campo) => {
    const grupo = document.createElement("div");
    grupo.className = "campo";

    const etiqueta = document.createElement("label");
    etiqueta.className = "campo__etiqueta";
    etiqueta.setAttribute("for", `campo-${campo.id}`);
    etiqueta.textContent = campo.etiqueta;

    const columna = campo.columna || campo.id;
    let entrada;

    // Los select se alimentan de otra entidad mediante la API
    if (campo.tipo === "select") {
      entrada = document.createElement("select");
      entrada.className = "campo__entrada";

      const opcionVacia = document.createElement("option");
      opcionVacia.value = "";
      opcionVacia.textContent = "Selecciona…";
      entrada.appendChild(opcionVacia);

      const valorInicial =
        registroExistente && registroExistente[columna] !== undefined
          ? registroExistente[columna]
          : "";
      cargarOpcionesSelect(entrada, campo, valorInicial);
    } else {
      entrada = document.createElement("input");
      entrada.type = campo.tipo;
      entrada.className = "campo__entrada";

      const valorInicial = registroExistente ? (registroExistente[campo.id] ?? "") : "";
      entrada.value = valorInicial;
    }

    entrada.id = `campo-${campo.id}`;
    entrada.name = columna;
    entrada.required = campo.requerido;

    grupo.appendChild(etiqueta);
    grupo.appendChild(entrada);
    formulario.appendChild(grupo);
  });

  // Botones de guardado y cancelación
  const acciones = document.createElement("div");
  acciones.className = "formulario__acciones";

  const botonGuardar = document.createElement("button");
  botonGuardar.type = "submit";
  botonGuardar.className = "boton-primario";
  botonGuardar.textContent = registroExistente ? "Guardar cambios" : "Guardar";

  const botonCancelar = document.createElement("button");
  botonCancelar.type = "button";
  botonCancelar.className = "boton-secundario";
  botonCancelar.textContent = "Cancelar";
  botonCancelar.addEventListener("click", () => {
    if (alVolver) {
      alVolver();
    }
  });

  acciones.appendChild(botonGuardar);
  acciones.appendChild(botonCancelar);
  formulario.appendChild(acciones);

  // Envío del formulario: recoge los datos y los envía al backend
  formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    limpiarMensaje(mensaje);

    // Valida manualmente los campos obligatorios (el formulario usa novalidate)
    let hayErrores = false;
    const datos = {};

    entidad.campos.forEach((campo) => {
      const entrada = formulario.querySelector(`#campo-${campo.id}`);
      const columna = campo.columna || campo.id;
      const valor = entrada.value.trim();

      if (campo.requerido && valor === "") {
        marcarError(entrada);
        hayErrores = true;
      } else {
        quitarError(entrada);
      }

      datos[columna] = entrada.value;
    });

    if (hayErrores) {
      mostrarMensaje(mensaje, "Revisa los campos marcados: son obligatorios.", "error");
      return;
    }

    // En edición se usa PUT y en alta se usa POST
    const idRegistro = registroExistente ? registroExistente[entidad.clavePrimaria] : null;
    const url = idRegistro ? `${URL_API}/${entidad.id}/${idRegistro}` : `${URL_API}/${entidad.id}`;
    const metodo = idRegistro ? "PUT" : "POST";

    try {
      const respuesta = await fetch(url, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });

      if (!respuesta.ok) {
        const cuerpo = await respuesta.json().catch(() => ({}));
        throw new Error(cuerpo.error || `Error ${respuesta.status} al guardar`);
      }

      if (alVolver) {
        alVolver();
      } else {
        mostrarMensaje(mensaje, "Registro guardado correctamente.", "exito");
      }
    } catch (error) {
      mostrarMensaje(mensaje, error.message, "error");
    }
  });

  contenedor.appendChild(formulario);
}

// Carga las opciones de un select consultando la entidad de origen
async function cargarOpcionesSelect(entrada, campo, valorInicial) {
  try {
    const respuesta = await fetch(`${URL_API}/${campo.opciones.origen}`);

    if (!respuesta.ok) {
      throw new Error("Error al cargar las opciones");
    }

    const opciones = await respuesta.json();

    opciones.forEach((opcion) => {
      const elementoOpcion = document.createElement("option");
      elementoOpcion.value = opcion[campo.opciones.valor];
      elementoOpcion.textContent = opcion[campo.opciones.etiqueta];
      entrada.appendChild(elementoOpcion);
    });

    entrada.value = valorInicial;
  } catch (error) {
    console.error(`No se pudieron cargar las opciones de ${campo.opciones.origen}:`, error.message);
  }
}

// Muestra un mensaje de estado dentro del formulario
function mostrarMensaje(elemento, texto, tipo) {
  elemento.textContent = texto;
  elemento.className = `formulario__mensaje formulario__mensaje--${tipo}`;
}

// Limpia el mensaje de estado del formulario
function limpiarMensaje(elemento) {
  elemento.textContent = "";
  elemento.className = "formulario__mensaje";
}

// Marca una entrada como errónea durante la validación
function marcarError(entrada) {
  entrada.classList.add("campo__entrada--error");
}

// Quita la marca de error de una entrada
function quitarError(entrada) {
  entrada.classList.remove("campo__entrada--error");
}
