/**
 * ==========================================================
 * MUSIC
 *
 * Este módulo controla la música de la invitación.
 * ==========================================================
 */


/*
 * Creamos el elemento de audio.
 *
 * No necesitamos ponerlo directamente en el HTML.
 * JavaScript lo manejará por nosotros.
 */

const music = new Audio("assets/audio/cada-mañana-pista-karaoke.mp3");


/*
 * La música comenzará desde el principio
 * cada vez que se reproduzca.
 */

music.currentTime = 0;


/*
 * Volumen inicial.
 *
 * 0   = silencio
 * 1   = volumen máximo
 */

music.volume = 0.3;


/*
 * Al terminar se reproduce nuevamente
 */
music.loop = true;


/**
 * Inicia la música.
 */
export function playMusic() {

    music.play()
        .then(() => {

            console.log("Música iniciada.");

        })
        .catch((error) => {

            console.error("No se pudo iniciar la música:", error);

        });

}

/*
* Sección del  botón de la música
*/

/**
 * Pausa la música.
 */
export function pauseMusic() {

    music.pause();

}


/**
 * Indica si la música está reproduciéndose.
 */
export function isMusicPlaying() {

    return !music.paused;

}


/**
 * ==========================================================
 * BOTÓN DE MÚSICA
 * ==========================================================
 */


export function createMusicButton() {

    // Creamos un elemento HTML de tipo botón.
    const button = document.createElement("button");


    // Le asignamos un identificador único.
    button.id = "musicButton";


    // Texto que aparecerá inicialmente dentro del botón.
    button.textContent = "♫";


    // Texto accesible para lectores de pantalla.
    button.setAttribute(
        "aria-label",
        "Pausar música"
    );


    /*
     * ======================================================
     * EVENTO CLICK
     * ======================================================
     *
     * Cada vez que el usuario presione el botón,
     * comprobaremos si la música está reproduciéndose.
     */

    button.addEventListener("click", () => {


        // Comprobamos si actualmente se está reproduciendo.
        if (isMusicPlaying()) {


            // Si está reproduciéndose, la pausamos.
            pauseMusic();


            // Cambiamos el símbolo del botón.
            button.textContent = "⦸";


            // Actualizamos la descripción accesible.
            button.setAttribute(
                "aria-label",
                "Reproducir música"
            );


        } else {


            // Si estaba pausada, volvemos a reproducirla.
            playMusic();


            // Restauramos el símbolo de música.
            button.textContent = "♫";


            // Actualizamos la descripción accesible.
            button.setAttribute(
                "aria-label",
                "Pausar música"
            );

        }

    });


    // Devolvemos el botón terminado.
    return button;

}