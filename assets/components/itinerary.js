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
 * La información se controla desde un arreglo,
 * por lo que posteriormente será muy sencillo
 * modificar el itinerario.
 * ==========================================================
 */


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
 * La imagen es opcional. con None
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
 * De esta manera no tenemos que escribir manualmente
 * cada actividad.
 */

function createItineraryItem(item) {

    // ======================================================
    // ELEMENTO PRINCIPAL
    // ======================================================

    const element = document.createElement("article");

    element.className = "itinerary-item";

    /*
     * Agregamos la posición como clase.
     *
     * Ejemplo:
     *
     * itinerary-item left
     *
     * o
     *
     * itinerary-item right
     */

    element.classList.add(item.side);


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
    // TÍTULO
    // ======================================================
    const ornamental_a = document.createElement("img");
    // Indicamos la ruta donde se encuentra nuestra floritura.
    ornamental_a.src = "assets/img/chatgpt.png";
    // Texto alternativo para accesibilidad.
    ornamental_a.alt = "Detalle ornamental";
    // Asignamos una clase CSS para poder controlar su tamaño, posición y separación.
    ornamental_a.className = "welcome-ornament2";
    

    // ======================================================
    // TÍTULO
    // ======================================================

    const title = document.createElement("h2");

    title.className = "itinerary-main-title";

    title.textContent = "Itinerario";


    // ======================================================
    // LÍNEA DEL TIEMPO
    // ======================================================

    const timeline = document.createElement("div");

    timeline.className = "itinerary-timeline";


    // ======================================================
    // CREAMOS CADA ACTIVIDAD
    // ======================================================

    itineraryData.forEach((item) => {

        const activity = createItineraryItem(item);

        timeline.appendChild(activity);

    });


    // ======================================================
    // BOTÓN CONTINUAR
    // ======================================================

    const button = document.createElement("button");

    button.id = "itineraryContinueButton";

    button.className = "itinerary-button";

    button.textContent = "Continuar";


    button.addEventListener("click", () => {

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
    // DEVOLVEMOS LA SECCIÓN
    // ======================================================

    return section;

}