
/**
 * ==========================================================
 * COMPONENTE LOCATION
 *
 * Esta sección mostrará la información de los lugares
 * importantes de nuestro evento.
 *
 * Tendremos:
 *
 *  - Ceremonia
 *  - Recepción
 *  - Imagen de cada lugar
 *  - Nombre
 *  - Hora
 *  - Dirección
 *  - Botón para abrir Google Maps
 *
 * ==========================================================
 */


/**
 * ==========================================================
 * OBSERVADOR DE ANIMACIONES AL DESPLAZARSE
 * ==========================================================
 *
 * Detecta cuándo los elementos entran en la pantalla
 * y activa su animación de aparición.
 *
 * Los elementos deben tener la clase:
 *
 * reveal-on-scroll
 *
 * Cuando son visibles, reciben la clase:
 *
 * visible
 *
 * ==========================================================
 */

function observeRevealElements(container) {

    // Comprobamos que el navegador tenga soporte
    // para IntersectionObserver.
    if (!("IntersectionObserver" in window)) {

        // Si no existe soporte, mostramos los elementos
        // directamente para evitar que queden ocultos.
        const elements = container.querySelectorAll(".reveal-on-scroll");

        elements.forEach((element) => {
            element.classList.add("visible");
        });

        return;
    }


    // Creamos el observador de elementos.
    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            // Comprobamos si el elemento está entrando
            // en el área visible de la pantalla.
            if (entry.isIntersecting) {

                // Activamos su animación de aparición.
                entry.target.classList.add("visible");

                // Dejamos de observarlo después de aparecer.
                // Así evitamos que se repita la animación.
                observer.unobserve(entry.target);

            }

        });

    }, {

        // El elemento necesita tener al menos 10%
        // de visibilidad para activar la animación.
        threshold: 0.10

    });


    // Buscamos todos los elementos que tendrán animación.
    const elements = container.querySelectorAll(".reveal-on-scroll");


    // Registramos cada elemento en el observador.
    elements.forEach((element) => {

        observer.observe(element);

    });

}


/**
 * ==========================================================
 * CREAR ELEMENTO DE UBICACIÓN
 * ==========================================================
 *
 * Crea una tarjeta completa para un lugar del evento.
 *
 * Recibe:
 *
 *  - Ruta de la imagen
 *  - Nombre del lugar
 *  - Hora del evento
 *  - Dirección
 *  - Link de Google Maps
 *
 * IMPORTANTE:
 *
 * La animación se aplica a toda la tarjeta.
 * No animamos sus elementos internos por separado.
 *
 * De esta manera, la iglesia y el salón aparecen
 * como dos bloques independientes al desplazarnos.
 *
 * ==========================================================
 */

function createLocationItem(
    imageSrc,
    placeName,
    eventTime,
    address,
    mapsLink
) {

    // ======================================================
    // CONTENEDOR DEL LUGAR
    // ======================================================

    const locationItem = document.createElement("div");

    // Clase de diseño y clase de animación.
    locationItem.classList.add(
        "location-item",
        "reveal-on-scroll"
    );


    // ======================================================
    // IMAGEN
    // ======================================================

    const image = document.createElement("img");

    image.src = imageSrc;

    image.alt = placeName;

    // Únicamente agregamos la clase visual.
    // La animación pertenece a la tarjeta completa.
    image.className = "location-image";


    // ======================================================
    // NOMBRE DEL LUGAR
    // ======================================================

    const name = document.createElement("h3");

    name.textContent = placeName;


    // ======================================================
    // HORA
    // ======================================================

    const time = document.createElement("p");

    time.textContent = eventTime;

    time.classList.add("location-time");


    // ======================================================
    // DIRECCIÓN
    // ======================================================

    const addressText = document.createElement("p");

    addressText.textContent = address;

    addressText.classList.add("location-address");


    // ======================================================
    // BOTÓN GOOGLE MAPS
    // ======================================================

    const mapsButton = document.createElement("a");

    mapsButton.href = mapsLink;

    mapsButton.target = "_blank";

    mapsButton.rel = "noopener noreferrer";

    mapsButton.textContent = "📍 Cómo llegar";

    mapsButton.classList.add("maps-button");


    // ======================================================
    // CONSTRUIMOS LA TARJETA
    // ======================================================

    locationItem.appendChild(image);

    locationItem.appendChild(name);

    locationItem.appendChild(time);

    locationItem.appendChild(addressText);

    locationItem.appendChild(mapsButton);


    // Devolvemos la tarjeta completa.
    return locationItem;

}


/**
 * ==========================================================
 * CREAR LOCATION
 * ==========================================================
 *
 * Construye la sección completa de ubicación.
 *
 * @param {Function} onContinue
 * Función que permite continuar a la siguiente pantalla.
 *
 * @returns {HTMLElement}
 * Devuelve la sección completa de ubicación.
 *
 * ==========================================================
 */

export function createLocation(onContinue) {

    // ======================================================
    // SECCIÓN PRINCIPAL
    // ======================================================

    const section = document.createElement("section");

    section.id = "location";

    section.className = "location";


    // ======================================================
    // CONTENEDOR
    // ======================================================

    const container = document.createElement("div");

    container.className = "location-container";


    // ======================================================
    // FLORITURA
    // ======================================================

    const ornamental_a = document.createElement("img");

    ornamental_a.src = "assets/img/floritura_location.png";

    ornamental_a.alt = "Detalle ornamental";

    ornamental_a.classList.add(
        "welcome-ornament",
        "reveal-on-scroll"
    );


    // ======================================================
    // TÍTULO
    // ======================================================

    const title = document.createElement("h2");

    title.textContent = "El lugar donde celebraremos nuestro amor";

    title.classList.add(
        "location-title",
        "reveal-on-scroll"
    );


    // ======================================================
    // CEREMONIA
    // ======================================================

    const ceremony = createLocationItem(

        "assets/img/Iglesia2.png",

        "Parroquia de San Antonio de Padua",

        "13:00 hrs.",

        "Av. Independencia Manzana 013, San Antonio Buenavista, 51110 San Antonio Buenavista, Méx.",

        "https://maps.app.goo.gl/eGZ63vD5A9Z3WzC67"

    );


    // ======================================================
    // RECEPCIÓN
    // ======================================================

    const reception = createLocationItem(

        "assets/img/Regina2.png",

        "Salón Regina",

        "15:30 hrs.",

        "Cjon. De La Gloria S/N, Centro, 52713 Capulhuac de Mirafuentes, Méx.",

        "https://maps.app.goo.gl/VFcbTB2NVhkc1RBn6"

    );


    // ======================================================
    // BOTÓN PARA CONTINUAR
    // ======================================================

    const continueButton = document.createElement("button");

    continueButton.textContent = "Continuar ↓";

    continueButton.classList.add(
        "location-button",
        "reveal-on-scroll"
    );


    // ======================================================
    // EVENTO DEL BOTÓN
    // ======================================================

    continueButton.addEventListener("click", () => {

        // Comprobamos que exista la función de navegación.
        if (typeof onContinue === "function") {

            onContinue();

        }

    });


    // ======================================================
    // CONSTRUIMOS LA SECCIÓN
    // ======================================================

    container.appendChild(ornamental_a);

    container.appendChild(title);

    container.appendChild(ceremony);

    container.appendChild(reception);

    container.appendChild(continueButton);


    // Agregamos el contenedor a la sección.
    section.appendChild(container);


    // ======================================================
    // ACTIVAMOS LAS ANIMACIONES
    // ======================================================

    // Se ejecuta después de agregar todos los elementos.
    // El observador encontrará las dos tarjetas:
    // iglesia y salón.
    observeRevealElements(container);


    // ======================================================
    // DEVOLVEMOS LA SECCIÓN
    // ======================================================

    return section;

}
