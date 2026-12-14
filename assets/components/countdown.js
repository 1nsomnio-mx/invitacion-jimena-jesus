
/**
 * ==========================================================
 * COMPONENTE COUNTDOWN
 *
 * Esta sección presenta la información principal
 * del gran día y una cuenta regresiva hasta la boda.
 *
 * También incorpora animaciones de aparición al desplazarse.
 * ==========================================================
 */


/**
 * ==========================================================
 * OBSERVADOR DE ANIMACIONES
 * ==========================================================
 *
 * Detecta cuándo un elemento entra en la pantalla y le
 * agrega la clase "visible" para activar su animación CSS.
 *
 * Esta función es local a countdown.js para no depender
 * de otros archivos.
 * ==========================================================
 */

function observeRevealElements(container) {

    // Seleccionamos todos los elementos que tendrán animación.
    const elements = container.querySelectorAll(".reveal-on-scroll");

    // Creamos el observador de desplazamiento.
    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            // Comprobamos si el elemento está entrando en pantalla.
            if (entry.isIntersecting) {

                // Activamos la animación.
                entry.target.classList.add("visible");

                // Dejamos de observarlo para evitar repeticiones.
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    // Registramos cada elemento.
    elements.forEach((element) => {
        observer.observe(element);
    });
}


/**
 * ==========================================================
 * CREAR COUNTDOWN
 * ==========================================================
 *
 * @returns {HTMLElement}
 *
 * Devuelve la sección completa del Countdown.
 * ==========================================================
 */

export function createCountdown(onContinue) {

    // ======================================================
    // FECHA DEL EVENTO
    // ======================================================

    // Fecha y hora exactas de la boda.
    const weddingDate = new Date("2027-02-06T13:00:00");


    // ======================================================
    // SECCIÓN PRINCIPAL
    // ======================================================

    const section = document.createElement("section");

    section.id = "countdown";
    section.className = "countdown";


    // ======================================================
    // CONTENEDOR
    // ======================================================

    const container = document.createElement("div");

    container.className = "countdown-container";


    // ======================================================
    // FLORITURA ORNAMENTAL
    // ======================================================

    const ornamental_a = document.createElement("img");

    ornamental_a.src = "assets/img/floritura_countdown.png";
    ornamental_a.alt = "Detalle ornamental";
    ornamental_a.className = "welcome-ornament";


    // ======================================================
    // TÍTULO
    // ======================================================

    const title = document.createElement("h2");

    title.textContent = "Nuestra Boda";


    // ======================================================
    // NOMBRES
    // ======================================================

    const names = document.createElement("h1");

    // Nombres de la pareja.
        names.innerHTML = `
        Jimena Itzel Moreno Palma
        <br>
        &
        <br>
        Jesús Ángel Martínez Briones
        `;

    // ======================================================
    // FECHA Y DETALLES ORNAMENTALES
    // ======================================================

    const heart1 = document.createElement("img");

    heart1.className = "count-heart";
    heart1.src = "assets/img/divcount.png";
    heart1.alt = "Corazón";


    const date = document.createElement("p");

    date.textContent = "06 de febrero de 2027";


    const heart2 = document.createElement("img");

    heart2.className = "count-heart";
    heart2.src = "assets/img/divcount.png";
    heart2.alt = "Corazón";


    // ======================================================
    // CEREMONIA
    // ======================================================

    const ceremony = document.createElement("div");

    ceremony.className = "event-detail";


    // Título de los padres.
    const ceremonyTitle = document.createElement("h3");

    ceremonyTitle.textContent = "En compañia de nuestros padres";


    // Nombres de los padres.
    const ceremonyPlace = document.createElement("p");

    ceremonyPlace.innerHTML = `
        Martha Briones Martínez
        <br>
        ♥
        <br>
        Ángel Martínez Reyes
        <br><br><br>
        Rocio Palma López
        <br>
        ♥
        <br>
        Hermilo Moreno Velázquez
        `;


    // Separador ornamental.
    const heart3 = document.createElement("img");

    heart3.className = "count-heart2";
    heart3.src = "assets/img/div.png";
    heart3.alt = "Corazón";


    // Título de los padrinos.
    const ceremonyTitle2 = document.createElement("h3");

    ceremonyTitle2.textContent = "Y de nuestros padrinos";


    // Nombres de los padrinos.
    const ceremonyPlace2 = document.createElement("p");

    ceremonyPlace2.innerHTML = `
        Agustina Adelaida López Guadarrama
        <br>
        ♥
        <br>
        Enrique Tomás Palma Mundo
        <br>
    `;


    // Construimos el contenido de la ceremonia.
    ceremony.appendChild(ceremonyTitle);
    ceremony.appendChild(ceremonyPlace);
    ceremony.appendChild(heart3);
    ceremony.appendChild(ceremonyTitle2);
    ceremony.appendChild(ceremonyPlace2);


    // ======================================================
    // SEPARADOR DEL CONTADOR
    // ======================================================

    const heart4 = document.createElement("img");

    heart4.className = "count-heart2";
    heart4.src = "assets/img/div.png";
    heart4.alt = "Corazón";


    // ======================================================
    // TÍTULO DE LA CUENTA REGRESIVA
    // ======================================================

    const countdownTitle = document.createElement("p");

    countdownTitle.textContent = "Faltan";
    countdownTitle.className = "countdown-message";


    // ======================================================
    // MENSAJE DEL CONTADOR
    // ======================================================

    const countdownMessage = document.createElement("p");

    countdownMessage.textContent =
        "Cada segundo nos acerca a nuestro gran día...";

    countdownMessage.className = "countdown-message";


    // ======================================================
    // CONTENEDOR DEL CONTADOR
    // ======================================================

    const countdownContainer = document.createElement("div");

    countdownContainer.className = "countdown-timer";


    // ======================================================
    // DÍAS
    // ======================================================

    const daysBox = document.createElement("div");

    daysBox.className = "countdown-unit";

    const days = document.createElement("span");

    days.textContent = "000";
    days.className = "countdown-number";

    const daysLabel = document.createElement("small");

    daysLabel.textContent = "Días";

    daysBox.appendChild(days);
    daysBox.appendChild(daysLabel);


    // ======================================================
    // HORAS
    // ======================================================

    const hoursBox = document.createElement("div");

    hoursBox.className = "countdown-unit";

    const hours = document.createElement("span");

    hours.textContent = "00";
    hours.className = "countdown-number";

    const hoursLabel = document.createElement("small");

    hoursLabel.textContent = "Horas";

    hoursBox.appendChild(hours);
    hoursBox.appendChild(hoursLabel);


    // ======================================================
    // MINUTOS
    // ======================================================

    const minutesBox = document.createElement("div");

    minutesBox.className = "countdown-unit";

    const minutes = document.createElement("span");

    minutes.textContent = "00";
    minutes.className = "countdown-number";

    const minutesLabel = document.createElement("small");

    minutesLabel.textContent = "Minutos";

    minutesBox.appendChild(minutes);
    minutesBox.appendChild(minutesLabel);


    // ======================================================
    // SEGUNDOS
    // ======================================================

    const secondsBox = document.createElement("div");

    secondsBox.className = "countdown-unit";

    const seconds = document.createElement("span");

    seconds.textContent = "00";
    seconds.className = "countdown-number";

    const secondsLabel = document.createElement("small");

    secondsLabel.textContent = "Segundos";

    secondsBox.appendChild(seconds);
    secondsBox.appendChild(secondsLabel);


    // ======================================================
    // CONSTRUIMOS EL CONTADOR
    // ======================================================

    countdownContainer.appendChild(daysBox);
    countdownContainer.appendChild(hoursBox);
    countdownContainer.appendChild(minutesBox);
    countdownContainer.appendChild(secondsBox);


    // ======================================================
    // BOTÓN PARA CONTINUAR
    // ======================================================

    const continueButton = document.createElement("button");

    continueButton.textContent = "Todo lo que necesitas saber ↓";

    continueButton.className = "countdown-button";


    // Evento para continuar a la siguiente pantalla.
    continueButton.addEventListener("click", () => {

        console.log("EL BOTÓN SÍ RECIBE EL CLICK");

        if (onContinue) {

            console.log("EJECUTANDO onContinue");

            onContinue();

        }

    });


    // ======================================================
    // CONSTRUIMOS EL CONTENEDOR PRINCIPAL
    // ======================================================

    container.appendChild(ornamental_a);
    container.appendChild(title);
    container.appendChild(names);

    container.appendChild(heart1);
    container.appendChild(date);
    container.appendChild(heart2);

    container.appendChild(ceremony);

    container.appendChild(heart4);
    container.appendChild(countdownTitle);

    container.appendChild(countdownContainer);
    container.appendChild(countdownMessage);

    container.appendChild(continueButton);


    // ======================================================
    // ACTIVAMOS LAS ANIMACIONES DE APARICIÓN
    // ======================================================

    /*
     * Agregamos la clase reveal-on-scroll a los elementos
     * que queremos mostrar progresivamente al desplazarnos.
     *
     * Conservamos las clases CSS originales.
     */

    const revealElements = [
        ornamental_a,
        title,
        names,
        heart1,
        date,
        heart2,
        ceremony,
        heart4,
        countdownTitle,
        countdownContainer,
        countdownMessage,
        continueButton
    ];

    revealElements.forEach((element) => {

        element.classList.add("reveal-on-scroll");

    });


    // ======================================================
    // CONSTRUIMOS LA SECCIÓN
    // ======================================================

    section.appendChild(container);


    // ======================================================
    // INICIAMOS LAS ANIMACIONES
    // ======================================================

    observeRevealElements(container);


    // ======================================================
    // FUNCIÓN DE ACTUALIZACIÓN DEL CONTADOR
    // ======================================================

    function updateCountdown() {

        // Obtenemos la fecha y hora actuales.
        const now = new Date();

        // Calculamos cuánto tiempo falta para la boda.
        const difference = weddingDate - now;


        // Si la fecha del evento ya llegó, detenemos el cálculo.
        if (difference <= 0) {

            days.textContent = "000";
            hours.textContent = "00";
            minutes.textContent = "00";
            seconds.textContent = "00";

            clearInterval(countdownInterval);

            return;
        }


        // Convertimos la diferencia a segundos.
        const secondsTotal = Math.floor(difference / 1000);


        // Calculamos los días restantes.
        const daysRemaining = Math.floor(secondsTotal / 86400);


        // Calculamos las horas restantes.
        const hoursRemaining = Math.floor(
            (secondsTotal % 86400) / 3600
        );


        // Calculamos los minutos restantes.
        const minutesRemaining = Math.floor(
            (secondsTotal % 3600) / 60
        );


        // Calculamos los segundos restantes.
        const secondsRemaining = secondsTotal % 60;


        // Actualizamos los números en pantalla.
        days.textContent = String(daysRemaining).padStart(3, "0");

        hours.textContent = String(hoursRemaining).padStart(2, "0");

        minutes.textContent = String(minutesRemaining).padStart(2, "0");

        seconds.textContent = String(secondsRemaining).padStart(2, "0");

    }


    // ======================================================
    // INICIAMOS EL CONTADOR
    // ======================================================

    // Ejecutamos inmediatamente para evitar mostrar valores iniciales.
    updateCountdown();


    // Actualizamos los valores cada segundo.
    const countdownInterval = setInterval(updateCountdown, 1000);


    // ======================================================
    // LIMPIEZA DEL CONTADOR
    // ======================================================

    /*
     * Guardamos el intervalo en la sección.
     * Esto permite detenerlo cuando abandonemos esta pantalla,
     * siempre que el mecanismo de navegación lo limpie.
     */

    section.countdownInterval = countdownInterval;


    // ======================================================
    // DEVOLVEMOS LA SECCIÓN
    // ======================================================

    return section;

}
