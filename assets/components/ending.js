/**
 * ==========================================================
 * COMPONENTE ENDING
 *
 * Esta será la pantalla final de la invitación.
 *
 * Su objetivo será cerrar la experiencia
 * y posteriormente permitir al invitado
 * confirmar su asistencia.
 *
 * ==========================================================
 */


/**
 * ==========================================================
 * CREAR ENDING
 * ==========================================================
 *
 * @returns {HTMLElement}
 *
 * Devuelve la sección completa de la pantalla final.
 *
 * ==========================================================
 */

export function createEnding() {

    // ======================================================
    // SECCIÓN PRINCIPAL
    // ======================================================

    /*
     * Creamos la sección principal.
     */

    const section = document.createElement("section");


    /*
     * Asignamos un identificador único.
     */

    section.id = "ending";


    /*
     * Asignamos la clase principal.
     */

    section.className = "ending";


    // ======================================================
    // CONTENEDOR
    // ======================================================

    /*
     * Creamos el contenedor interno.
     */

    const container = document.createElement("div");


    /*
     * Asignamos la clase del contenedor.
     */

    container.className = "ending-container";


    // ======================================================
    // FRASE PRINCIPAL
    // ======================================================

    /*
     * Creamos el título principal.
     */

    const title = document.createElement("h2");


    /*
     * Frase que cerrará la invitación.
     */

    title.textContent =
        "Lo más bonito está por comenzar…";


    /*
     * Asignamos una clase específica.
     */

    title.className = "ending-title";


    // ======================================================
    // MENSAJE
    // ======================================================

    /*
     * Creamos el mensaje de cierre.
     */

    const message = document.createElement("p");


    /*
     * Texto que verá el invitado.
     */

    message.textContent =
        "Y nos encantaría compartirlo contigo.";


    /*
     * Asignamos una clase específica.
     */

    message.className = "ending-message";


    // ======================================================
    // PREGUNTA
    // ======================================================

    /*
     * Creamos la pregunta final.
     */

    const question = document.createElement("h3");


    /*
     * Invitamos al usuario a formar
     * parte de este momento.
     */

    question.textContent =
        "¿Nos acompañas?";


    /*
     * Asignamos una clase.
     */

    question.className = "ending-question";


    // ======================================================
    // BOTÓN DE CONFIRMACIÓN
    // ======================================================

    /*
     * Creamos el botón que posteriormente
     * utilizaremos para confirmar la asistencia.
     */

    const confirmButton = document.createElement("button");


    /*
     * Texto visible del botón.
     */

    confirmButton.textContent =
        "♡ Confirmar asistencia";


    /*
     * Asignamos una clase para CSS.
     */

    confirmButton.className = "ending-button";


    // ======================================================
    // CONSTRUIMOS EL CONTENEDOR
    // ======================================================

    /*
     * Agregamos el título.
     */

    container.appendChild(title);


    /*
     * Agregamos el mensaje.
     */

    container.appendChild(message);


    /*
     * Agregamos la pregunta.
     */

    container.appendChild(question);


    /*
     * Agregamos el botón.
     */

    container.appendChild(confirmButton);


    // ======================================================
    // CONSTRUIMOS LA SECCIÓN
    // ======================================================

    /*
     * Agregamos el contenedor
     * a la sección principal.
     */

    section.appendChild(container);


    // ======================================================
    // DEVOLVEMOS LA SECCIÓN
    // ======================================================

    /*
     * Devolvemos la sección completa.
     */

    return section;

}