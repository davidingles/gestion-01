// Vista de listado genérica: muestra los registros de una entidad desde la API
// e incluye las acciones de alta, edición y borrado.

import { obtenerEntidadPorId } from "../config/entidades.js";
import { URL_API } from "../config/api.js";
import { renderizarFormulario } from "./formulario.js";

// Renderiza el listado de registros de la entidad indicada dentro del contenedor
export async function renderizarListado(contenedor, idEntidad) {
  const entidad = obtenerEntidadPorId(idEntidad);

  contenedor.innerHTML = "";

  // Si la entidad no existe, muestra un aviso
  if (!entidad) {
    const aviso = document.createElement("section");
    aviso.className = "listado listado--error";

    const mensaje = document.createElement("p");
    mensaje.textContent = "No se encontró la sección solicitada.";

    aviso.appendChild(mensaje);
    contenedor.appendChild(aviso);
    return;
  }

  // Sección contenedora del listado
  const seccion = document.createElement("section");
  seccion.className = "listado";

  // Encabezado del listado con título, descripción y botón para añadir
  const encabezado = document.createElement("header");
  encabezado.className = "listado__encabezado";

  const titulo = document.createElement("h1");
  titulo.className = "listado__titulo";
  titulo.textContent = entidad.titulo;

  const descripcion = document.createElement("p");
  descripcion.className = "listado__descripcion";
  descripcion.textContent = entidad.descripcion;

  const botonNuevo = document.createElement("button");
  botonNuevo.type = "button";
  botonNuevo.className = "boton-primario";
  botonNuevo.textContent = "Nuevo registro";
  botonNuevo.addEventListener("click", () => {
    renderizarFormulario(contenedor, entidad.id, null, () =>
      renderizarListado(contenedor, entidad.id)
    );
  });

  encabezado.appendChild(titulo);
  encabezado.appendChild(descripcion);
  encabezado.appendChild(botonNuevo);
  seccion.appendChild(encabezado);

  // Estado de carga mientras se consulta la API
  const estado = document.createElement("p");
  estado.className = "listado__estado";
  estado.textContent = "Cargando registros…";
  seccion.appendChild(estado);

  contenedor.appendChild(seccion);

  try {
    const respuesta = await fetch(`${URL_API}/${entidad.id}`);

    if (!respuesta.ok) {
      throw new Error(`Error ${respuesta.status} al obtener los registros`);
    }

    const registros = await respuesta.json();

    estado.remove();

    // Si no hay registros, muestra un aviso
    if (registros.length === 0) {
      const sinRegistros = document.createElement("p");
      sinRegistros.className = "listado__estado";
      sinRegistros.textContent = "No hay registros para mostrar.";
      seccion.appendChild(sinRegistros);
      return;
    }

    // Contenedor con scroll horizontal para tablas anchas en pantallas pequeñas
    const contenedorTabla = document.createElement("div");
    contenedorTabla.className = "listado__tabla-contenedor";

    const tabla = document.createElement("table");
    tabla.className = "listado__tabla";

    // Cabecera de la tabla con las columnas definidas en la entidad y una columna de acciones
    const cabecera = document.createElement("thead");
    const filaCabecera = document.createElement("tr");

    entidad.campos.forEach((campo) => {
      const celda = document.createElement("th");
      celda.textContent = campo.etiqueta;
      filaCabecera.appendChild(celda);
    });

    const celdaAcciones = document.createElement("th");
    celdaAcciones.textContent = "Acciones";
    filaCabecera.appendChild(celdaAcciones);

    cabecera.appendChild(filaCabecera);
    tabla.appendChild(cabecera);

    // Cuerpo de la tabla con los registros obtenidos
    const cuerpo = document.createElement("tbody");

    registros.forEach((registro) => {
      const fila = document.createElement("tr");

      entidad.campos.forEach((campo) => {
        const celda = document.createElement("td");
        celda.textContent = registro[campo.id] ?? "—";
        fila.appendChild(celda);
      });

      // Botones de edición y borrado de la fila
      const celdaAccionesFila = document.createElement("td");
      const contenedorAcciones = document.createElement("div");
      contenedorAcciones.className = "listado__acciones";

      const botonEditar = document.createElement("button");
      botonEditar.type = "button";
      botonEditar.className = "boton-accion boton-accion--editar";
      botonEditar.textContent = "Editar";
      botonEditar.addEventListener("click", () => {
        cargarRegistroParaEditar(contenedor, entidad, registro[entidad.clavePrimaria]);
      });

      const botonEliminar = document.createElement("button");
      botonEliminar.type = "button";
      botonEliminar.className = "boton-accion boton-accion--eliminar";
      botonEliminar.textContent = "Eliminar";
      botonEliminar.addEventListener("click", () => {
        eliminarRegistro(contenedor, entidad, registro[entidad.clavePrimaria]);
      });

      contenedorAcciones.appendChild(botonEditar);
      contenedorAcciones.appendChild(botonEliminar);
      celdaAccionesFila.appendChild(contenedorAcciones);
      fila.appendChild(celdaAccionesFila);

      cuerpo.appendChild(fila);
    });

    tabla.appendChild(cuerpo);
    contenedorTabla.appendChild(tabla);
    seccion.appendChild(contenedorTabla);
  } catch (error) {
    estado.textContent =
      "No se pudieron cargar los registros. Comprueba que el backend y la base de datos están en marcha.";
    estado.classList.add("listado__estado--error");
  }
}

// Obtiene un registro de la API y abre el formulario en modo edición
export async function cargarRegistroParaEditar(contenedor, entidad, idRegistro) {
  try {
    const respuesta = await fetch(`${URL_API}/${entidad.id}/${idRegistro}`);

    if (!respuesta.ok) {
      throw new Error(`Error ${respuesta.status} al obtener el registro`);
    }

    const registro = await respuesta.json();
    renderizarFormulario(contenedor, entidad.id, registro, () =>
      renderizarListado(contenedor, entidad.id)
    );
  } catch (error) {
    window.alert(`No se pudo cargar el registro para editar: ${error.message}`);
  }
}

// Elimina un registro previa confirmación y refresca el listado
async function eliminarRegistro(contenedor, entidad, idRegistro) {
  const confirmado = window.confirm(
    "¿Seguro que quieres eliminar este registro? Esta acción no se puede deshacer."
  );

  if (!confirmado) {
    return;
  }

  try {
    const respuesta = await fetch(`${URL_API}/${entidad.id}/${idRegistro}`, {
      method: "DELETE",
    });

    if (!respuesta.ok) {
      const cuerpo = await respuesta.json().catch(() => ({}));
      throw new Error(cuerpo.error || `Error ${respuesta.status} al eliminar`);
    }

    renderizarListado(contenedor, entidad.id);
  } catch (error) {
    window.alert(`No se pudo eliminar el registro: ${error.message}`);
  }
}
