
/**
 * ==========================================================
 * SCREEN MANAGER
 *
 * Funciones para administrar el contenido y las transiciones
 * entre las pantallas de la invitación.
 * ==========================================================
 */

/**
 * Elimina el contenido actual de la aplicación.
 */
export function clearScreen(app) {
    app.replaceChildren();
}

/**
 * Espera a que termine la transición de un elemento.
 *
 * Si el evento transitionend no ocurre, utiliza un tiempo
 * de respaldo para evitar que la navegación quede bloqueada.
 */
export function waitForTransition(element, fallbackMs = 750) {

    return new Promise((resolve) => {

        let timeoutId;

        // Finaliza la espera y limpia los eventos.
        function finishTransition() {
            clearTimeout(timeoutId);
            element.removeEventListener("transitionend", handleTransition);
            resolve();
        }

        // Solo nos interesa la transición de opacidad
        // del elemento principal.
        function handleTransition(event) {

            if (
                event.target === element &&
                event.propertyName === "opacity"
            ) {
                finishTransition();
            }
        }

        element.addEventListener("transitionend", handleTransition);

        // Respaldo por si el navegador no dispara el evento.
        timeoutId = setTimeout(finishTransition, fallbackMs);
    });
}
