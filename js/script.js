/**
 * GameStore — Lógica del carrito de compras en JavaScript vanilla
 *
 * Responsabilidades:
 * 1. Escuchar los clics en todos los botones "Comprar" del catálogo.
 * 2. Acumular cantidad total de artículos y monto total en memoria.
 * 3. Mostrar un alert() nativo con el detalle del juego y los acumulados.
 * 4. Aplicar feedback visual temporal ("Agregado" + btn-success + disabled)
 *    durante 1.5 segundos antes de restaurar el botón original.
 */

"use strict";

// Estado en memoria del carrito durante la sesión actual
const estadoCarrito = {
  cantidadArticulos: 0,
  totalAcumulado: 0
};

// Duración del estado temporal "Agregado" en milisegundos (1.5 segundos)
const DURACION_FEEDBACK_MS = 1500;

/**
 * Formatea un valor numérico como moneda USD con exactamente 2 decimales.
 * @param {number} monto - Valor numérico a formatear.
 * @returns {string} Cadena formateada, por ejemplo "$59.99".
 */
function formatearPrecio(monto) {
  return `$${monto.toFixed(2)}`;
}

/**
 * Extrae y valida los atributos data-title y data-price de un botón de compra.
 * @param {HTMLButtonElement} boton - Botón "Comprar" presionado.
 * @returns {{ titulo: string, precio: number } | null} Datos válidos del juego o null si son inválidos.
 */
function obtenerDatosJuego(boton) {
  const titulo = (boton.dataset.title || "").trim();
  const precio = Number.parseFloat(boton.dataset.price);

  if (!titulo || !Number.isFinite(precio) || precio < 0) {
    return null;
  }

  return { titulo, precio };
}

/**
 * Incrementa la cantidad de artículos y suma el precio al total acumulado,
 * redondeando a centavos para evitar imprecisiones de punto flotante.
 * @param {number} precio - Precio del videojuego agregado.
 */
function actualizarEstadoCarrito(precio) {
  estadoCarrito.cantidadArticulos += 1;
  estadoCarrito.totalAcumulado =
    Math.round((estadoCarrito.totalAcumulado + precio) * 100) / 100;
}

/**
 * Muestra un alert() nativo con los detalles de la compra y los acumulados.
 * @param {string} titulo - Nombre del videojuego comprado.
 * @param {number} precio - Precio unitario del videojuego.
 */
function mostrarAlertaCompra(titulo, precio) {
  const etiquetaArticulos =
    estadoCarrito.cantidadArticulos === 1 ? "artículo" : "artículos";

  const mensaje = [
    `Juego agregado: ${titulo}`,
    `Precio: ${formatearPrecio(precio)}`,
    `Cantidad acumulada: ${estadoCarrito.cantidadArticulos} ${etiquetaArticulos}`,
    `Total acumulado: ${formatearPrecio(estadoCarrito.totalAcumulado)}`
  ].join("\n");

  window.alert(mensaje);
}

/**
 * Cambia temporalmente el botón presionado a "Agregado" con estilo verde
 * de Bootstrap (btn-success) y lo deshabilita durante 1.5 segundos.
 * Se ejecuta inmediatamente después del alert() para que el bloqueo del
 * diálogo nativo no consuma el tiempo visible del feedback.
 * @param {HTMLButtonElement} boton - Botón "Comprar" a actualizar.
 */
function aplicarFeedbackBoton(boton) {
  const htmlOriginal = boton.innerHTML;

  boton.disabled = true;
  boton.classList.remove("btn-comprar");
  boton.classList.add("btn-success", "btn-comprar-estado");
  boton.innerHTML =
    '<i class="bi bi-check-lg me-1" aria-hidden="true"></i>Agregado';

  window.setTimeout(() => {
    boton.innerHTML = htmlOriginal;
    boton.classList.remove("btn-success", "btn-comprar-estado");
    boton.classList.add("btn-comprar");
    boton.disabled = false;
  }, DURACION_FEEDBACK_MS);
}

/**
 * Maneja el evento click sobre cualquier botón "Comprar" del catálogo.
 * @param {MouseEvent} evento - Evento de clic disparado por el usuario.
 */
function manejarCompra(evento) {
  const boton = evento.currentTarget;

  // Evita procesar clics si el botón ya se encuentra en estado temporal
  if (boton.disabled) {
    return;
  }

  const datosJuego = obtenerDatosJuego(boton);
  if (!datosJuego) {
    return;
  }

  actualizarEstadoCarrito(datosJuego.precio);
  mostrarAlertaCompra(datosJuego.titulo, datosJuego.precio);
  aplicarFeedbackBoton(boton);
}

/**
 * Inicializa los listeners de compra cuando el DOM está completamente cargado.
 */
function inicializarCarrito() {
  const botonesCompra = document.querySelectorAll(".btn-comprar");
  botonesCompra.forEach((boton) => {
    boton.addEventListener("click", manejarCompra);
  });
}

document.addEventListener("DOMContentLoaded", inicializarCarrito);
