// Vista del buscador local: consulta registros de la entidad activa en la API
// y muestra los resultados. Al pulsar ENTRAR se abre el registro seleccionado.

import { URL_API } from "../config/api.js";

// Renderiza el buscador dentro del contenedor indicado.
// - entidad: entidad activa o null cuando no hay ninguna sección abierta.
// - alEntrar: función que recibe el resultado seleccionado al pulsar ENTRAR.
export function renderizarBuscador(contenedor, entidad, alEntrar) {
  contenedor.innerHTML = "";

  const barra = document.createElement("form");
  barra.className = "buscador";
  barra.setAttribute("novalidate", "");

  const entrada = document.createElement("input");
  entrada.type = "search";
  entrada.className = "buscador__entrada";

  const botonEntrar = document.createElement("button");
  botonEntrar.type = "submit";
  botonEntrar.className = "buscador__boton";
  botonEntrar.textContent = "ENTRAR";

  const zonaResultados = document.createElement("div");
  zonaResultados.className = "buscador__resultados";
  zonaResultados.setAttribute("aria-live", "polite");

  barra.appendChild(entrada);
  barra.appendChild(botonEntrar);
  contenedor.appendChild(barra);
  contenedor.appendChild(zonaResultados);

  // Sin sección abierta el buscador queda deshabilitado
  if (!entidad) {
    entrada.disabled = true;
    botonEntrar.disabled = true;
    entrada.placeholder = "Abre una sección para buscar";
    return;
  }

  entrada.placeholder = `Buscar en ${entidad.titulo}…`;
  entrada.setAttribute("aria-label", `Buscar en ${entidad.titulo}`);

  // Estado de la búsqueda: resultados actuales e índice seleccionado
  let resultados = [];
  let indiceSeleccionado = 0;

  // Consulta la API y devuelve la lista de resultados (o un array vacío)
  async function buscar(texto) {
    const consulta = texto.trim();

    if (consulta === "") {
      resultados = [];
      indiceSeleccionado = 0;
      zonaResultados.innerHTML = "";
      return [];
    }

    try {
      const respuesta = await fetch(
        `${URL_API}/${entidad.id}/buscar?q=${encodeURIComponent(consulta)}`
      );

      if (!respuesta.ok) {
        throw new Error(`Error ${respuesta.status} al buscar`);
      }

      resultados = await respuesta.json();
      indiceSeleccionado = 0;
      pintarResultados();
      return resultados;
    } catch (error) {
      resultados = [];
      indiceSeleccionado = 0;
      pintarAviso("No se pudo realizar la búsqueda.");
      return [];
    }
  }

  // Pinta la lista de resultados o un aviso si no hay coincidencias
  function pintarResultados() {
    zonaResultados.innerHTML = "";

    if (resultados.length === 0) {
      pintarAviso("Sin resultados.");
      return;
    }

    const lista = document.createElement("ul");
    lista.className = "buscador__lista";

    resultados.forEach((resultado, indice) => {
      const elemento = document.createElement("li");
      elemento.className = "buscador__resultado";
      elemento.textContent = resultado.etiqueta;
      elemento.setAttribute("role", "option");
      elemento.setAttribute("aria-selected", "false");

      elemento.addEventListener("click", () => {
        indiceSeleccionado = indice;
        marcarSeleccion(lista);
      });

      lista.appendChild(elemento);
    });

    marcarSeleccion(lista);
    zonaResultados.appendChild(lista);
  }

  // Marca visualmente el resultado seleccionado de la lista
  function marcarSeleccion(lista) {
    const elementos = lista.querySelectorAll(".buscador__resultado");

    elementos.forEach((elemento, indice) => {
      const activo = indice === indiceSeleccionado;
      elemento.classList.toggle("buscador__resultado--seleccionado", activo);
      elemento.setAttribute("aria-selected", String(activo));
    });
  }

  // Muestra un mensaje de aviso en la zona de resultados
  function pintarAviso(texto) {
    zonaResultados.innerHTML = "";
    const aviso = document.createElement("p");
    aviso.className = "buscador__aviso";
    aviso.textContent = texto;
    zonaResultados.appendChild(aviso);
  }

  // Búsqueda con retardo para no consultar la API en cada pulsación
  let espera = null;

  entrada.addEventListener("input", () => {
    if (espera) {
      clearTimeout(espera);
    }
    espera = setTimeout(() => buscar(entrada.value), 250);
  });

  // Al pulsar ENTRAR se abre el resultado seleccionado (o el primero)
  barra.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const consulta = entrada.value.trim();
    if (consulta === "") {
      return;
    }

    let resultadosActuales = resultados;

    // Si todavía no hay resultados cargados, se lanza la búsqueda en el acto
    if (resultadosActuales.length === 0) {
      resultadosActuales = await buscar(consulta);
    }

    const resultado = resultadosActuales[indiceSeleccionado] || resultadosActuales[0];

    if (resultado && alEntrar) {
      alEntrar(resultado);
    }
  });
}
