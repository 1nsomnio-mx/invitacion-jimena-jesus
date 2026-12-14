/**
 * ==========================================================
 * PROYECTO: Invitación interactiva
 *
 * Archivo principal del proyecto.
 *
 * Este archivo será el punto de entrada de toda la aplicación.
 * Desde aquí inicializaremos:
 *
 *  - Bienvenida
 *  - Historia
 *  - Manejador de pantallas
 *  - Cuenta Regresiva
 *  - Lugar
 *  - Confirmación
 *
 * ==========================================================
 */

// Sección para importar las diferentes páginas creadas
import { createWelcome } from "../components/welcome.js";
import { createStory } from "../components/story.js";
import { clearScreen, waitForTransition } from "./screenManager.js";
import { playMusic, createMusicButton } from "./music.js";
import { createCountdown } from "../components/countdown.js";
import { createLocation } from "../components/location.js";
import { createItinerary } from "../components/itinerary.js";
import { createEnding } from "../components/ending.js";

// ==========================================================
// ESTADO GLOBAL DE LA APLICACIÓN
// ==========================================================
const appState = { currentScreen: "WELCOME"};

// ==========================================================
// REFERENCIAS DEL DOM
// ==========================================================
const app = document.querySelector("#app");
// Evita que se ejecuten varias transiciones simultáneamente.
let isTransitioning = false;
// ==========================================================
// NAVEGACION ENTRE PANTALLAS
// ==========================================================

/**
 * Cambia la pantalla actual de la aplicación.
 *
 * @param {string} screen
 */

/**
 * ==========================================================
 * CAMBIO DE PANTALLA
 *
 * 1. Bloquea nuevos clics.
 * 2. Desvanece la pantalla actual.
 * 3. Renderiza la siguiente pantalla.
 * 4. Desplaza la página al inicio.
 * 5. Muestra la nueva pantalla suavemente.
 * ==========================================================
 */

async function changeScreen(screen) {

    // Evitar clics repetidos durante una transición.
    if (isTransitioning || appState.currentScreen === screen) {
        return;
    }

    isTransitioning = true;

    console.log(`Cambiando pantalla a: ${screen}`);

    // PASO 1: Iniciar la salida de la pantalla actual.
    app.classList.add("screen-leaving");

    // Esperar a que termine el desvanecimiento.
    await waitForTransition(app);

    // PASO 2: Actualizar el estado y renderizar.
    appState.currentScreen = screen;

    console.log(`Pantalla actual: ${screen}`);

    render();

    // PASO 3: Regresar al inicio de la página.
    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

    // PASO 4: Preparar la entrada de la nueva pantalla.
    app.classList.remove("screen-leaving");
    app.classList.add("screen-entering");

    // Preparar la espera antes de iniciar la animación.
    const entranceTransition = waitForTransition(app);

    // Iniciar la transición de entrada en el siguiente cuadro.
    requestAnimationFrame(() => {
        app.classList.remove("screen-entering");
    });

    // Esperar a que termine la entrada.
    await entranceTransition;

    // Permitir nuevamente la navegación.
    isTransitioning = false;
}


// ==========================================================
// RENDERIZA LA PANTALLA ACTUAL
// ==========================================================
function render(){

    clearScreen(app);

    switch(appState.currentScreen){

    // ======================================================
    // BIENVENIDA
    // ======================================================

    case "WELCOME":

        app.appendChild(

            createWelcome(() => {

                // Iniciamos la música.
                playMusic();

                // Creamos el botón de música si todavía no existe.
                if (!document.querySelector("#musicButton")) {

                    // Creamos el botón.
                    const musicButton = createMusicButton();

                    // Agregamos el botón al body.
                    document.body.appendChild(musicButton);

                }

                // Pasamos a la historia.
                changeScreen("STORY");

            })

        );

    break;


    // ======================================================
    // NUESTRA HISTORIA
    // ======================================================

    case "STORY":

        app.appendChild(

            createStory(() => {

                // Pasamos a la cuenta regresiva.
                changeScreen("COUNTDOWN");

            })

        );

    break;


    // ======================================================
    // CUENTA REGRESIVA
    // ======================================================

    case "COUNTDOWN":

        app.appendChild(

            createCountdown(() => {

                // Pasamos a la información de lugares.
                changeScreen("LOCATION");

            })

        );

    break;


    // ======================================================
    // UBICACIONES
    // ======================================================

    case "LOCATION":

        app.appendChild(

            createLocation(() => {

                // Pasamos a la confirmación.
                changeScreen("ITINERARY");

            })

        );

    break;
    
    // ======================================================
    // ITINERARIO
    // ======================================================

    case "ITINERARY":

        app.appendChild(

            createItinerary(() => {

             // Pasamos a la pantalla final.
                changeScreen("ENDING");

            })

        );

    break;

    // ======================================================
    // CONFIRMACIÓN
    // ======================================================

    case "ENDING":

        app.appendChild(

            createEnding()

        );

    break;

}

}
// ==========================================================
// INICIALIZACIÓN
// ==========================================================

render();

console.log("Aplicación iniciada.");