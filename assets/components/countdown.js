/**
 * ==========================================================
 * COMPONENTE COUNTDOWN
 *
 * Esta sección presenta la información principal
 * del gran día y posteriormente mostrará una cuenta
 * regresiva hasta la fecha de la boda.
 *
 * ==========================================================
 */


/**
 * ==========================================================
 * CREAR COUNTDOWN
 * ==========================================================
 *
 * @returns {HTMLElement}
 *
 * Devuelve la sección completa del Countdown.
 *
 * ==========================================================
 */

export function createCountdown(onContinue) {

    // ======================================================
    // FECHA DEL EVENTO
    // ======================================================

    /*
     * Definimos la fecha y hora exactas  en las que comenzará el evento.
     * Formato: YYYY-MM-DDTHH:MM:SS
     */

    const weddingDate = new Date(
        "2027-02-06T13:00:00"
    );

    // ======================================================
    // FUNCIÓN DEL CONTADOR
    // ======================================================

    /*
     * Esta función calculará cuánto tiempo falta  para llegar a la fecha de la boda.
     */

    function updateCountdown() {

        /*
         * Obtenemos la fecha y hora actuales del dispositivo del invitado.
         */

        const now = new Date();


        /*
         * Calculamos la diferencia entre:
         *
         * fecha de la boda
         * -
         * fecha actual
         *
         * El resultado está expresado en milisegundos.
         */

        const difference = weddingDate - now;

        /*
         * Si la diferencia es menor o igual a cero,
         * significa que la fecha del evento ya llegó.
         */

        if (difference <= 0) {

            /*
             * Aquí posteriormente mostraremos
             * "¡Hoy es el gran día!"
             */

            return;

        }


        // ==================================================
        // CONVERSIÓN DE TIEMPO
        // ==================================================

        /*
         * Un segundo contiene 1000 milisegundos.
         */
        const secondsTotal = Math.floor(difference / 1000);

        const daysRemaining = Math.floor(secondsTotal / 86400);

        const hoursRemaining = Math.floor((secondsTotal % 86400) / 3600);

        const minutesRemaining = Math.floor((secondsTotal % 3600) / 60);

        const secondsRemaining = secondsTotal % 60;
        
        // ==================================================
        // MOSTRAR RESULTADOS
        // ==================================================

        /*
         * Actualizamos el número de días.
         */

        days.textContent = String(daysRemaining).padStart(3, "0");

        /*
         * Actualizamos las horas.  padStart(2, "0") hace que:
         * 7  se convierta en: 07
         */

        hours.textContent = String(hoursRemaining).padStart(2, "0");

        minutes.textContent = String(minutesRemaining).padStart(2, "0");

        seconds.textContent = String(secondsRemaining).padStart(2, "0");

    }

    // ======================================================
    // SECCIÓN PRINCIPAL
    // ======================================================

    // Creamos el elemento <section>.
    const section = document.createElement("section");

    // Asignamos un identificador único.
    section.id = "countdown";

    // Asignamos la clase CSS principal.
    section.className = "countdown";

    // ======================================================
    // CONTENEDOR
    // ======================================================

    // Creamos el contenedor interno.
    const container = document.createElement("div");

    // Asignamos la clase del contenedor.
    container.className = "countdown-container";

    // ======================================================
    // TÍTULO
    // ======================================================
    const ornamental_a = document.createElement("img");
    // Indicamos la ruta donde se encuentra nuestra floritura.
    ornamental_a.src = "assets/img/floritura_countdown.png";
    // Texto alternativo para accesibilidad.
    ornamental_a.alt = "Detalle ornamental";
    // Asignamos una clase CSS para poder controlar su tamaño, posición y separación.
    ornamental_a.className = "welcome-ornament";
    

    // Creamos el título principal.
    const title = document.createElement("h2");

    // Texto que verá el invitado.
    title.textContent = "Nuestra Boda";


    // ======================================================
    // NOMBRES
    // ======================================================

    // Creamos el elemento para los nombres.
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
    // FECHA
    // ======================================================
    const heart1 = document.createElement("img");
    heart1.className = "count-heart";
    heart1.src = "assets/img/divcount.png";
    heart1.alt = "Corazón";

    // Creamos el elemento para la fecha.
    const date = document.createElement("p");
    // Fecha del evento.
    date.textContent = "06 de febrero de 2027";

    const heart2 = document.createElement("img");
    heart2.className = "count-heart";
    heart2.src = "assets/img/divcount.png";
    heart2.alt = "Corazón";

    // ======================================================
    // CEREMONIA
    // ======================================================

    // Creamos el contenedor de la ceremonia.
    const ceremony = document.createElement("div");

    // Asignamos una clase para poder darle estilo.
    ceremony.className = "event-detail";

    // Creamos el título de la ceremonia.
    const ceremonyTitle = document.createElement("h3");
    ceremonyTitle.textContent = "En compañia de nuestros padres";

    // Creamos el lugar de la ceremonia.
    const ceremonyPlace = document.createElement("p");

// ======================================================
// Papás
// ======================================================

// Creamos el contenido de las dos columnas.
ceremonyPlace.innerHTML = `
    <div class="ceremony-parents">

        <div class="parent-name">
            Martha Briones Martínez
        </div>

        <div class="parents-heart">
            ♥
        </div>

        <div class="parent-name">
            Rocio Palma <br>López
        </div>

        <div class="parent-name">
            Ángel Martínez Reyes
        </div>

        <div class="parent-name">
            Hermilo Moreno Velázquez
        </div>

    </div>
`;

    const heart3 = document.createElement("img");
    heart3.className = "count-heart2";
    heart3.src = "assets/img/div.png";
    heart3.alt = "Corazón";

    const ceremonyTitle2 = document.createElement("h3");
    ceremonyTitle2.textContent = "Y de nuestros padrinos";

    const ceremonyPlace2 = document.createElement("p");
    ceremonyPlace2.innerHTML = `
        Agustina Adelaida López Guadarrama
        <br>
        &
        <br>
        Enrique Tomás Palma Mundo
        <br>
    `;


    // ======================================================
    // CONSTRUIMOS CEREMONIA
    // ======================================================

    
    // Agregamos el título.

    ceremony.appendChild(ceremonyTitle);


    // Agregamos el lugar.
    ceremony.appendChild(ceremonyPlace);
    
    ceremony.appendChild(heart3);
    ceremony.appendChild(ceremonyTitle2);


    ceremony.appendChild(ceremonyPlace2);


    // ======================================================
    // CUENTA REGRESIVA
    // ======================================================
    const heart4 = document.createElement("img");
    heart4.className = "count-heart2";
    heart4.src = "assets/img/div.png";
    heart4.alt = "Corazón";


    // Creamos el título de la cuenta regresiva.
    const countdownTitle = document.createElement("p");

    // Texto que aparecerá encima del contador.
    countdownTitle.textContent = "Faltan";

    // Asignamos una clase.
    countdownTitle.className = "countdown-message";

    // ======================================================
    // MENSAJE DEL CONTADOR
    // ======================================================

    /*
    * Creamos una pequeña frase que acompañará visualmente a la cuenta regresiva.
    */

    const countdownMessage = document.createElement("p");

    /*
    * Texto que aparecerá debajo del título "Faltan".
    */

    countdownMessage.textContent =
        "Cada segundo nos acerca a nuestro gran día...";


    /*
    * Asignamos una clase específica para poder darle estilo desde CSS.
    */

    countdownMessage.className = "countdown-message";

    // ======================================================
    // CONTENEDOR DEL CONTADOR
    // ======================================================

    // Creamos el contenedor de todos los números.
    const countdownContainer = document.createElement("div");

    // Asignamos una clase CSS.
    countdownContainer.className = "countdown-timer";

    // ======================================================
    // DÍAS
    // ======================================================

    // Creamos el bloque de días.
    const daysBox = document.createElement("div");

    // Clase del bloque.
    daysBox.className = "countdown-unit";

    // Creamos el número de días.
    const days = document.createElement("span");

    // Valor inicial.
    days.textContent = "000";

    // Clase para poder modificarlo posteriormente.
    days.className = "countdown-number";

    // Creamos la etiqueta.
    const daysLabel = document.createElement("small");

    // Texto de la etiqueta.
    daysLabel.textContent = "Días";

    // Construimos el bloque.
    daysBox.appendChild(days);

    daysBox.appendChild(daysLabel);


    // ======================================================
    // HORAS
    // ======================================================

    // Creamos el bloque de horas.
    const hoursBox = document.createElement("div");

    // Clase del bloque.
    hoursBox.className = "countdown-unit";

    // Creamos el número.
    const hours = document.createElement("span");

    // Valor inicial.
    hours.textContent = "00";

    // Clase.
    hours.className = "countdown-number";

    // Creamos la etiqueta.
    const hoursLabel = document.createElement("small");

    // Texto.
    hoursLabel.textContent = "Horas";

    // Construimos el bloque.
    hoursBox.appendChild(hours);

    hoursBox.appendChild(hoursLabel);


    // ======================================================
    // MINUTOS
    // ======================================================

    // Creamos el bloque de minutos.
    const minutesBox = document.createElement("div");

    // Clase del bloque.
    minutesBox.className = "countdown-unit";

    // Creamos el número.
    const minutes = document.createElement("span");

    // Valor inicial.
    minutes.textContent = "00";

    // Clase.
    minutes.className = "countdown-number";

    // Creamos la etiqueta.
    const minutesLabel = document.createElement("small");

    // Texto.
    minutesLabel.textContent = "Minutos";

    // Construimos el bloque.
    minutesBox.appendChild(minutes);

    minutesBox.appendChild(minutesLabel);


    // ======================================================
    // SEGUNDOS
    // ======================================================

    // Creamos el bloque de segundos.
    const secondsBox = document.createElement("div");

    // Clase del bloque.
    secondsBox.className = "countdown-unit";

    // Creamos el número.
    const seconds = document.createElement("span");

    // Valor inicial.
    seconds.textContent = "00";

    // Clase.
    seconds.className = "countdown-number";

    // Creamos la etiqueta.
    const secondsLabel = document.createElement("small");

    // Texto
    secondsLabel.textContent = "Segundos";


    // Construimos el bloque.
    secondsBox.appendChild(seconds);

    secondsBox.appendChild(secondsLabel);

// ======================================================
// BOTÓN PARA CONTINUAR
// ======================================================

/*
 * Creamos el botón que permitirá
 * continuar hacia la información del evento.
 */

const continueButton = document.createElement("button");


/*
 * Texto que verá el invitado.
 */

continueButton.textContent =
    "Todo lo que necesitas saber ↓";


/*
 * Asignamos una clase CSS.
 */

continueButton.className = "countdown-button";


// ======================================================
// EVENTO DEL BOTÓN
// ======================================================

/*
 * Detectamos cuando el usuario
 * presiona el botón.
 */

// ======================================================
// EVENTO DEL BOTÓN
// ======================================================

/*
 * Detectamos cuando el usuario
 * presiona el botón.
 */

// ======================================================
// EVENTO DEL BOTÓN
// ======================================================

/*
 * Detectamos cuando el usuario
 * presiona el botón.
 */

continueButton.addEventListener("click", () => {

    /*
     * Confirmamos que el botón recibió
     * correctamente el clic.
     */

    console.log("EL BOTÓN SÍ RECIBE EL CLICK");


    /*
     * Comprobamos que app.js haya enviado
     * una función para continuar.
     */

    if (onContinue) {

        /*
         * Confirmamos que la función existe.
         */

        console.log("EJECUTANDO onContinue");


        /*
         * Ejecutamos la función recibida
         * desde app.js.
         */

        onContinue();

    }

});

    // ======================================================
    // CONSTRUIMOS EL CONTADOR
    // ======================================================

    // Agregamos días.
    countdownContainer.appendChild(daysBox);

    // Agregamos horas.
    countdownContainer.appendChild(hoursBox);

    // Agregamos minutos.
    countdownContainer.appendChild(minutesBox);

    // Agregamos segundos.
    countdownContainer.appendChild(secondsBox);

    // ======================================================
    // CONSTRUIMOS EL CONTENEDOR PRINCIPAL
    // ======================================================

    // Agregamos el título.

    container.appendChild(ornamental_a);
    container.appendChild(title);

    // Agregamos los nombres.
    container.appendChild(names);

    // Agregamos la fecha.
    container.appendChild(heart1);
    container.appendChild(date);
    container.appendChild(heart2);
    // Agregamos la ceremonia.
    container.appendChild(ceremony);

    // Agregamos el título del contador.
    container.appendChild(heart4);
    container.appendChild(countdownTitle);

    // Agregamos el contador.
    container.appendChild(countdownContainer);

    // Agregamos el mensaje.
    container.appendChild(countdownMessage);

/*
 * Agregamos el botón para continuar.
 */

container.appendChild(continueButton);

    // ======================================================
    // CONSTRUIMOS LA SECCIÓN
    // ======================================================

    // Agregamos el contenedor a la sección.
    section.appendChild(container);

    // ======================================================
    // INICIAMOS EL CONTADOR
    // ======================================================

    /*
     * Ejecutamos inmediatamente la función.
     *
     * Esto evita que el usuario vea durante un segundo
     * los valores iniciales "000 / 00 / 00 / 00".
     */

    updateCountdown();


    /*
     * Ejecutamos la función nuevamente cada segundo.
     *
     * 1000 milisegundos = 1 segundo.
     */

    const countdownInterval =
        setInterval(
            updateCountdown,
            1000
        );

    // ======================================================
    // LIMPIEZA DEL CONTADOR
    // ======================================================

    /*
     * Guardamos el intervalo en la propia sección.
     *
     * Cuando posteriormente abandonemos esta pantalla,
     * podremos detenerlo.
     */

    section.countdownInterval = countdownInterval;    

    // ======================================================
    // DEVOLVEMOS LA SECCIÓN
    // ======================================================

    // Devolvemos la sección completa.
    return section;

}

