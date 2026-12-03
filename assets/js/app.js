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
import { clearScreen } from "./screenManager.js";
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

// ==========================================================
// NAVEGACION ENTRE PANTALLAS
// ==========================================================

/**
 * Cambia la pantalla actual de la aplicación.
 *
 * @param {string} screen
 */
function changeScreen(screen){

    console.log(`Cambiando pantalla a: ${screen}`);

    // Comenzamos la transición de salida.
    app.classList.add("screen-changing");

    //Esperamos a que termine la animación antes de cambiar realmente el contenido.
    setTimeout(() => {

    // Actualizamos el estado de la aplicación.
    appState.currentScreen = screen;

    // Mostramos en consola la pantalla actual.
    console.log(`Pantalla actual: ${screen}`);

    // Renderizamos la nueva pantalla.
    render();

    // Regresamos el navegador al inicio de la página.
    window.scrollTo({
        top: 0,
        behavior: "instant"
    });


        // Permitimos que la nueva pantalla aparezca nuevamente.
    requestAnimationFrame(() => {

        app.classList.remove("screen-changing");

    });

    }, 800);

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