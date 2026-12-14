
/**
 * ==========================================================
 * COMPONENTE ITINERARIO
 * ----------------------------------------------------------
 * Esta pantalla muestra las actividades del día
 * mediante una línea del tiempo central.
 *
 * Cada actividad puede tener:
 *
 * - Hora
 * - Título
 * - Descripción
 * - Imagen opcional
 * - Posición izquierda o derecha
 *
 * Además, cada elemento aparecerá progresivamente
 * conforme el usuario se desplace por la pantalla.
 *
 * ==========================================================
 */


/**
 * ==========================================================
 * OBSERVADOR DE ANIMACIONES AL HACER SCROLL
 * ==========================================================
 *
 * Detecta cuándo los elementos entran en la pantalla
 * y les agrega la clase "visible".
 *
 * Los elementos que tendrán animación deben incluir:
 *
 * reveal-on-scroll
 *
 * Una vez visibles, reciben:
 *
 * visible
 *
 * Después dejamos de observarlos para evitar
 * que la animación se repita.
 *
 * ==========================================================
 */

function observeRevealElements(container) {

    // Comprobamos que el navegador tenga soporte
    // para IntersectionObserver.
    if (!("IntersectionObserver" in window)) {

        // Si no existe soporte, mostramos directamente
        // todos los elementos para evitar que queden ocultos.
        const elements = container.querySelectorAll(".reveal-on-scroll");

        elements.forEach((element) => {

            element.classList.add("visible");

        });

        return;

    }


    // Creamos el observador.
    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            // Comprobamos si el elemento está entrando
            // en el área visible de la pantalla.
            if (entry.isIntersecting) {

                // Activamos la animación.
                entry.target.classList.add("visible");

                // Dejamos de observar el elemento
                // una vez que ya apareció.
                observer.unobserve(entry.target);

            }

        });

    }, {

        // El elemento necesita tener al menos 12%
        // de visibilidad para activar su aparición.
        threshold: 0.12

    });


    // Buscamos todos los elementos que tendrán animación.
    const elements = container.querySelectorAll(".reveal-on-scroll");


    // Registramos los elementos en el observador.
    elements.forEach((element) => {

        observer.observe(element);

    });

}


/**
 * ==========================================================
 * DATOS DEL ITINERARIO
 * ==========================================================
 *
 * Aquí iremos agregando las actividades de nuestro día.
 *
 * "side" determina en qué lado aparecerá la información.
 *
 * Puede ser:
 *
 * "left"
 * "right"
 *
 * La imagen es opcional.
 * Si no se necesita una imagen, podemos utilizar null.
 *
 * ==========================================================
 */

const itineraryData = [

    {
        time: "1:00 PM",
        title: "Ceremonia religiosa",
        description: "San Antonio Buenavista.",
        image: "assets/img/icono_iglesia.png",
        side: "left"
    },

    {
        time: "2:30 PM",
        title: "Traslado",
        description: "Nos dirigimos al salón, en Capulhuac.",
        image: "assets/img/icono_traslado.png",
        side: "right"
    },

    {
        time: "3:30 PM",
        title: "Boda Civil",
        description: "Un momento para guardar nuestros recuerdos.",
        image: "assets/img/icono_novios.png",
        side: "left"
    },

    {
        time: "4:00 hrs",
        title: "Recepción",
        description: "Comienza la fiesta. Bienvenidos a celebrar con nosotros.",
        image: "assets/img/icono_recepcion.png",
        side: "right"
    },

    {
        time: "4:10 hrs",
        title: "Entrada de los novios",
        description: "Nuestra primera entrada oficial como esposos.",
        image: "assets/img/icono_entrada.png",
        side: "left"
    },

    {
        time: "4:20 hrs",
        title: "Banquete",
        description: "Una comida preparada para disfrutar sin prisas y en buena compañía.",
        image: "assets/img/icono_comida.png",
        side: "right"
    },

    {
        time: "5:40 hrs",
        title: "Brindis",
        description: "Por el pasado que nos trajo aquí y el futuro que nos espera.",
        image: "assets/img/icono_brindis.png",
        side: "left"
    },

    {
        time: "7:00 hrs",
        title: "Pastel",
        description: "Un momento dulce para compartir en familia.",
        image: "assets/img/icono_pastel.png",
        side: "right"
    },

    {
        time: "7:20 hrs",
        title: "¡Que continue la fiesta!",
        description: "La música sube y la fiesta oficialmente se apodera de la noche.",
        image: "assets/img/icono_fiesta.png",
        side: "left"
    }

];


/**
 * ==========================================================
 * CREAR UNA ACTIVIDAD
 * ==========================================================
 *
 * Esta función recibe la información de una actividad
 * y construye todos sus elementos HTML.
 *
 * La animación se aplica al elemento principal
 * para que el contenido y el marcador aparezcan juntos.
 *
 * ==========================================================
 */

function createItineraryItem(item) {


    // ======================================================
    // ELEMENTO PRINCIPAL
    // ======================================================

    const element = document.createElement("article");

    // Clase principal del diseño.
    element.className = "itinerary-item";

    // Agregamos la posición izquierda o derecha.
    element.classList.add(item.side);

    // Agregamos la clase que activa la animación.
    element.classList.add("reveal-on-scroll");


    // ======================================================
    // CONTENIDO
    // ======================================================

    const content = document.createElement("div");

    content.className = "itinerary-content";


    // ======================================================
    // HORA
    // ======================================================

    const time = document.createElement("span");

    time.className = "itinerary-time";

    time.textContent = item.time;


    // ======================================================
    // TÍTULO
    // ======================================================

    const title = document.createElement("h3");

    title.className = "itinerary-title";

    title.textContent = item.title;


    // ======================================================
    // DESCRIPCIÓN
    // ======================================================

    const description = document.createElement("p");

    description.className = "itinerary-description";

    description.textContent = item.description;


    // ======================================================
    // IMAGEN
    // ======================================================

    /*
     * La imagen es opcional.
     *
     * Si una actividad no tiene imagen,
     * simplemente no se crea.
     */

    if (item.image) {

        const image = document.createElement("img");

        image.className = "itinerary-image";

        image.src = item.image;

        image.alt = item.title;

        content.appendChild(image);

    }


    // ======================================================
    // AGREGAMOS EL TEXTO
    // ======================================================

    content.appendChild(time);

    content.appendChild(title);

    content.appendChild(description);


    // ======================================================
    // LÍNEA CENTRAL
    // ======================================================

    const marker = document.createElement("div");

    marker.className = "itinerary-marker";


    // ======================================================
    // CONSTRUIMOS EL ELEMENTO
    // ======================================================

    element.appendChild(content);

    element.appendChild(marker);


    // ======================================================
    // DEVOLVEMOS LA ACTIVIDAD
    // ======================================================

    return element;

}


/**
 * ==========================================================
 * CREAR ITINERARIO
 * ==========================================================
 *
 * Esta es la función que utilizará app.js.
 *
 * @param {Function} onContinue
 * Función que permite continuar a la siguiente pantalla.
 *
 * @returns {HTMLElement}
 * Devuelve la sección completa del itinerario.
 *
 * ==========================================================
 */

export function createItinerary(onContinue) {


    // ======================================================
    // SECCIÓN PRINCIPAL
    // ======================================================

    const section = document.createElement("section");

    section.id = "itinerary";

    section.className = "itinerary";


    // ======================================================
    // CONTENEDOR
    // ======================================================

    const container = document.createElement("div");

    container.className = "itinerary-container";


    // ======================================================
    // FLORITURA
    // ======================================================

    const ornamental_a = document.createElement("img");

    // Ruta de la imagen ornamental.
    ornamental_a.src = "assets/img/chatgpt.png";

    ornamental_a.alt = "Detalle ornamental";

    ornamental_a.classList.add(
        "welcome-ornament2",
        "reveal-on-scroll"
    );


    // ======================================================
    // TÍTULO
    // ======================================================

    const title = document.createElement("h2");

    title.className = "itinerary-main-title";

    title.textContent = "Itinerario";

    // Activamos la animación del título.
    title.classList.add("reveal-on-scroll");


    // ======================================================
    // LÍNEA DEL TIEMPO
    // ======================================================

    const timeline = document.createElement("div");

    timeline.className = "itinerary-timeline";


    // ======================================================
    // CREAMOS CADA ACTIVIDAD
    // ======================================================

    itineraryData.forEach((item) => {

        // Creamos una actividad.
        const activity = createItineraryItem(item);

        // La agregamos a la línea del tiempo.
        timeline.appendChild(activity);

    });


    // ======================================================
    // BOTÓN CONTINUAR
    // ======================================================

    const button = document.createElement("button");

    button.id = "itineraryContinueButton";

    button.className = "itinerary-button";

    button.textContent = "Continuar";

    // El botón también aparecerá al llegar al final.
    button.classList.add("reveal-on-scroll");


    // ======================================================
    // EVENTO DEL BOTÓN
    // ======================================================

    button.addEventListener("click", () => {

        // Comprobamos que recibimos una función válida.
        if (typeof onContinue === "function") {

            onContinue();

        }

    });


    // ======================================================
    // CONSTRUIMOS LA SECCIÓN
    // ======================================================

    container.appendChild(ornamental_a);

    container.appendChild(title);

    container.appendChild(timeline);

    container.appendChild(button);

    section.appendChild(container);


    // ======================================================
    // ACTIVAMOS LAS ANIMACIONES
    // ======================================================

    // El observador detectará:
    //
    // - Floritura.
    // - Título.
    // - Cada actividad del itinerario.
    // - Botón Continuar.
    //
    // Cada elemento aparecerá cuando entre en pantalla.

    observeRevealElements(container);


    // ======================================================
    // DEVOLVEMOS LA SECCIÓN
    // ======================================================

    return section;

}
