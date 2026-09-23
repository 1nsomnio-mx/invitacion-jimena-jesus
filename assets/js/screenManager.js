/**
 * ==========================================================
 * Screen Manager
 * ----------------------------------------------------------
 * Este módulo será el encargado de mostrar y ocultar
 * las diferentes pantallas de la aplicación.
 * ==========================================================
 */

/**
 * Limpia el contenido del contenedor principal.
 *
 * @param {HTMLElement} app
 */
export function clearScreen(app){

    app.replaceChildren();

}