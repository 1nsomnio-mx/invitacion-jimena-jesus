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
 * CREAR ELEMENTO DE UBICACIÓN
 * ==========================================================
 *
 * Crea un bloque completo para un lugar del evento.
 *
 * Recibe:
 *
 *  - Ruta de la imagen
 *  - Nombre del lugar
 *  - Hora del evento
 *  - Dirección
 *  - Link de Google Maps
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

    /*
     * Creamos el bloque principal.
     */

    const locationItem = document.createElement("div");


    /*
     * Asignamos la clase que utilizaremos
     * para darle estilo.
     */

    locationItem.className = "location-item";


    // ======================================================
    // IMAGEN
    // ======================================================

    /*
     * Creamos la imagen.
     */

    const image = document.createElement("img");


    /*
     * Indicamos la ruta de la imagen.
     */

    image.src = imageSrc;

    image.alt = placeName;

    image.className = "location-image";


    // ======================================================
    // NOMBRE DEL LUGAR
    // ======================================================

    /*
     * Creamos el título del lugar.
     */

    const name = document.createElement("h3");


    /*
     * Colocamos el nombre recibido.
     */

    name.textContent = placeName;


    // ======================================================
    // HORA
    // ======================================================

    /*
     * Creamos el elemento para la hora.
     */

    const time = document.createElement("p");


    /*
     * Mostramos la hora.
     */

    time.textContent = eventTime;


    /*
     * Clase específica para poder estilizar
     * la hora posteriormente.
     */

    time.className = "location-time";


    // ======================================================
    // DIRECCIÓN
    // ======================================================

    /*
     * Creamos el párrafo de dirección.
     */

    const addressText = document.createElement("p");


    /*
     * Colocamos la dirección.
     */

    addressText.textContent = address;


    /*
     * Clase para la dirección.
     */

    addressText.className = "location-address";


    // ======================================================
    // BOTÓN GOOGLE MAPS
    // ======================================================

    /*
     * Creamos un enlace HTML.
     *
     * Utilizamos <a> porque queremos que el usuario
     * pueda abrir Google Maps.
     */

    const mapsButton = document.createElement("a");


    /*
     * Colocamos el enlace de Google Maps.
     */

    mapsButton.href = mapsLink;


    /*
     * Indicamos que se abrirá en una pestaña nueva.
     */

    mapsButton.target = "_blank";


    /*
     * Medida de seguridad recomendada al abrir
     * una página externa en otra pestaña.
     */

    mapsButton.rel = "noopener noreferrer";


    /*
     * Texto visible del botón.
     */

    mapsButton.textContent = "📍 Cómo llegar";


    /*
     * Clase CSS del botón.
     */

    mapsButton.className = "maps-button";


    // ======================================================
    // CONSTRUIMOS EL ELEMENTO
    // ======================================================

    /*
     * Agregamos la imagen.
     */

    locationItem.appendChild(image);


    /*
     * Agregamos el nombre.
     */

    locationItem.appendChild(name);


    /*
     * Agregamos la hora.
     */

    locationItem.appendChild(time);


    /*
     * Agregamos la dirección.
     */

    locationItem.appendChild(addressText);


    /*
     * Agregamos el botón de Google Maps.
     */

    locationItem.appendChild(mapsButton);


    // ======================================================
    // DEVOLVEMOS EL ELEMENTO
    // ======================================================

    /*
     * Devolvemos el bloque completo.
     */

    return locationItem;

}

/**
 * ==========================================================
 * CREAR LOCATION
 * ==========================================================
 *
 * @returns {HTMLElement}
 *
 * Devuelve la sección completa de ubicación.
 *
 * ==========================================================
 */

export function createLocation(onContinue) {

    // ======================================================
    // SECCIÓN PRINCIPAL
    // ======================================================

    /* Creamos la sección principal. */

    const section = document.createElement("section");

    /* Identificador único de la sección.*/

    section.id = "location";


    /* Clase principal para CSS. */

    section.className = "location";

    // ======================================================
    // CONTENEDOR
    // ======================================================

    /* Creamos el contenedor interno. */

    const container = document.createElement("div");

    /* Asignamos la clase del contenedor. */

    container.className = "location-container";

    // ======================================================
    // TÍTULO
    // ======================================================
    const ornamental_a = document.createElement("img");
    // Indicamos la ruta donde se encuentra nuestra floritura.
    ornamental_a.src = "assets/img/floritura_location.png";
    // Texto alternativo para accesibilidad.
    ornamental_a.alt = "Detalle ornamental";
    // Asignamos una clase CSS para poder controlar su tamaño, posición y separación.
    ornamental_a.className = "welcome-ornament";


    /* Creamos el título principal. */
    const title = document.createElement("h2");

    /* Texto que verá el invitado.  */
    title.textContent = "El lugar donde celebraremos nuestro amor";

    /* Asignamos una clase específica. */

    title.className = "location-title";

        // ======================================================
    // CEREMONIA
    // ======================================================

    /*
     * Creamos la información de la ceremonia.
     */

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

    /*
     * Creamos la información de la recepción.
     */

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

/*
 * Creamos el botón que permitirá
 * continuar hacia la pantalla final
 * de la invitación.
 */

const continueButton = document.createElement("button");


/*
 * Texto que verá el invitado.
 */

continueButton.textContent =
    "Continuar ↓";


/*
 * Asignamos una clase específica
 * para poder darle estilo desde CSS.
 */

continueButton.className = "location-button";


// ======================================================
// EVENTO DEL BOTÓN
// ======================================================

/*
 * Detectamos cuando el usuario
 * presiona el botón.
 */

continueButton.addEventListener("click", () => {

    /*
     * Comprobamos que app.js haya enviado
     * una función para continuar.
     */

    if (onContinue) {

        /*
         * Ejecutamos la función recibida.
         */
        onContinue();

    }

});

        // ======================================================
    // CONSTRUIMOS LA SECCIÓN
    // ======================================================

    /*
     * Agregamos el título principal.
     */
    container.appendChild(ornamental_a);
    container.appendChild(title);


    /*
     * Agregamos la ceremonia.
     */

    container.appendChild(ceremony);


    /*
     * Agregamos la recepción.
     */

    container.appendChild(reception);

    /*
    * Agregamos el botón para continuar
    * hacia la pantalla final.
    */

    container.appendChild(continueButton);

    /*
     * Agregamos el contenedor
     * a la sección principal.
     */

    section.appendChild(container);


    // ======================================================
    // DEVOLVEMOS LA SECCIÓN
    // ======================================================

    /*
     * Devolvemos la sección terminada.
     */

    return section;

}