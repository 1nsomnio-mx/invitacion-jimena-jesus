/**
 * ==========================================================
 * Crea un fragmento individual de la historia.
 *
 * Esta función recibe:
 *
 * - La ruta de una imagen.
 * - Una descripción de la imagen.
 * - El texto del recuerdo.
 *
 * Y devuelve un elemento completo listo para
 * agregarse a la historia.
 * ==========================================================
 */

function createStoryItem(imageSrc, imageAlt, textContent) {

    // Creamos el contenedor del fragmento.
    const storyItem = document.createElement("div");

    storyItem.className = "story-item";


    // ======================================================
    // Imagen
    // ======================================================

    const image = document.createElement("img");

    image.src = imageSrc;

    image.alt = imageAlt;

    image.className = "story-image";


    // ======================================================
    // Texto
    // ======================================================

    const text = document.createElement("p");

    text.textContent = textContent;


    // ======================================================
    // Construimos el fragmento
    // ======================================================

    storyItem.appendChild(image);

    storyItem.appendChild(text);


    // Devolvemos el fragmento terminado.
    return storyItem;

}

/**
 * ==========================================================
 * Observa los elementos de la historia.
 *
 * Detecta cuándo un elemento entra en la pantalla
 * y le agrega la clase "visible".
 * ==========================================================
 */

function observeStoryItems(container) {

    console.log("Ejecutando observeStoryItems...");

    const storyItems = container.querySelectorAll(
    ".story-item, " +
    ".revelation-text, " +
    ".revelation-heart, " +
    ".revelation-title, " +
    ".revelation-message, " +
    "#storyContinueButton"
);

    console.log("Elementos encontrados:", storyItems.length);

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                console.log("Elemento visible:", entry.target);

                entry.target.classList.add("visible");

            }

        });

    });

    storyItems.forEach((item) => {

        observer.observe(item);

    });

    console.log("Observer iniciado.");
}


/**
 * ==========================================================
 * COMPONENTE STORY
 * ==========================================================
 *
 * @param {Function} onContinue
 *
 * Función que será ejecutada cuando el usuario
 * termine la historia y presione "Continuar".
 *
 * ==========================================================
 */

export function createStory(onContinue) {

    // ======================================================
    // SECCIÓN PRINCIPAL
    // ======================================================

    const section = document.createElement("section");

    section.id = "story";

    section.className = "story";


    // ======================================================
    // CONTENEDOR INTERNO
    // ======================================================

    const container = document.createElement("div");

    container.className = "story-container";


    // ======================================================
    // TÍTULO
    // ======================================================
    const ornamental_a = document.createElement("img");
    // Indicamos la ruta donde se encuentra nuestra floritura.
    ornamental_a.src = "assets/img/chatgpt.png";
    // Texto alternativo para accesibilidad.
    ornamental_a.alt = "Detalle ornamental";
    // Asignamos una clase CSS para poder controlar su tamaño, posición y separación.
    ornamental_a.className = "welcome-ornament";
    

    const title = document.createElement("h2");

    title.textContent = "Nuestra Historia";

    const ornamental_b = document.createElement("img");
    // Indicamos la ruta donde se encuentra nuestra floritura.
    ornamental_b.src = "assets/img/floritura_bocaabajo.png";
    // Texto alternativo para accesibilidad.
    ornamental_b.alt = "Detalle ornamental";
    // Asignamos una clase CSS para poder controlar su tamaño, posición y separación.
    ornamental_b.className = "welcome-ornament";


    // ======================================================
    // TEXTO PRINCIPAL
    // ======================================================

    const paragraph = document.createElement("p");
    paragraph.style.fontSize = "1.5rem";
    paragraph.textContent =
        "Lo que somos hoy tuvo un comienzo; una pequeña decisión, un instante de valentía o un sueño que decidió echar raíces para transformar nuestro presente. ";

    // ======================================================
    // FLECHA
    // ======================================================

    const arrow = document.createElement("div");

    arrow.className = "scroll-indicator";

    arrow.innerHTML = "&#8595;";


    // ======================================================
    // MOMENTOS DE NUESTRA HISTORIA
    // ======================================================


    /*
     * PRIMER MOMENTO
     */

    const storyItem1 = createStoryItem(

        "assets/img/1.jpeg",

        "Primer recuerdo",

        "Todo comenzó sin saber hasta dónde llegaríamos. Éramos dos personas que coincidieron en el momento indicado."

    );
    const heart1 = document.createElement("img");
    heart1.className = "revelation-heart";
    heart1.src = "assets/img/div.png";
    heart1.alt = "Corazón";


    /*
     * SEGUNDO MOMENTO
     */

    const storyItem2 = createStoryItem(

        "assets/img/2.jpeg",

        "Segundo recuerdo",

        "Y el tiempo comenzó a escribir nuestra historia. Vinieron momentos inesperados, aventuras, risas, aprendizajes y sueños compartidos."

    );
    const heart2 = document.createElement("img");
    heart2.className = "revelation-heart";
    heart2.src = "assets/img/div.png";
    heart2.alt = "Corazón";

    /*
     * TERCER MOMENTO
     */

    const storyItem3 = createStoryItem(

        "assets/img/3.jpeg",

        "Tercer recuerdo",

        "Han pasado los años, pero hay algo que nunca ha cambiado: seguimos eligiéndonos, seguimos encontrándonos en el otro, y seguimos soñando con todo lo que nos queda por vivir."

    );
    const heart3 = document.createElement("img");
    heart3.className = "revelation-heart";
    heart3.src = "assets/img/div.png";
    heart3.alt = "Corazón";


    // ======================================================
    // CONSTRUIMOS LA JERARQUÍA
    // ======================================================
    
    container.appendChild(ornamental_a);

    container.appendChild(title);

    container.appendChild(ornamental_b);

    container.appendChild(paragraph);

    container.appendChild(arrow);


    // Agregamos los momentos históricos.

    container.appendChild(storyItem1);

    container.appendChild(heart1);

    container.appendChild(storyItem2);

    container.appendChild(heart2);

    container.appendChild(storyItem3);

    container.appendChild(heart3);

    // aqui podemos agregar otro momento!!

//////////////////////////////////////////////////////////////////////////
// ==========================================================
// REVELACIÓN FINAL
// ==========================================================

/*
 * Creamos un contenedor independiente para la revelación.
 *
 * Esto nos permitirá animar toda esta parte
 * de manera independiente a los recuerdos.
 */

const revelation = document.createElement("div");


/*
 * Le asignamos una clase CSS.
 *
 * Posteriormente utilizaremos esta clase para
 * controlar su apariencia y animación.
 */

revelation.className = "story-revelation";


// ==========================================================
// PRIMERA FRASE
// ==========================================================

/*
 * Creamos el primer mensaje.
 */

const revelationText1 = document.createElement("p");


/*
 * Texto que aparecerá después del último recuerdo.
 */

revelationText1.textContent =
    "El tiempo nos regaló recuerdos";


// Le asignamos una clase específica.
revelationText1.className = "revelation-text";


// ==========================================================
// SEGUNDA FRASE
// ==========================================================

/*
 * Creamos el segundo mensaje.
 */

const revelationText2 = document.createElement("p");


/*
 * Esta frase continúa la historia.
 */

revelationText2.textContent =
    "los años nos han regalado complicidad";


// Le asignamos una clase.
revelationText2.className = "revelation-text";


// ==========================================================
// TERCERA FRASE
// ==========================================================

/*
 * Creamos el tercer mensaje.
 */

const revelationText3 = document.createElement("p");


/*
 * Preparamos el momento previo a la revelación.
 */

revelationText3.textContent =
    "y el amor nos trajo aquí.";


// Le asignamos una clase.
revelationText3.className = "revelation-text";


// ==========================================================
// CORAZÓN
// ==========================================================

/*
 * Creamos un elemento para separar visualmente
 * las frases del anuncio.
 */

const heart = document.createElement("img");

heart.className = "revelation-heart";

heart.src = "assets/img/div.png";

heart.alt = "Corazón";


// ==========================================================
// ANUNCIO PRINCIPAL
// ==========================================================

/*
 * Creamos el título de la revelación.
 */

const revelationTitle = document.createElement("h2");


// Este será el momento principal de la historia.
revelationTitle.textContent =
    "¡Nos casamos!";

revelationTitle.style.fontFamily = '"Symphony", cursive';
revelationTitle.style.fontSize = "3.3rem";
// Le asignamos una clase especial.
revelationTitle.className = "revelation-title";


// ==========================================================
// MENSAJE FINAL
// ==========================================================

/*
 * Creamos un último mensaje.
 */

//const revelationMessage = document.createElement("p");


// Texto que acompaña al anuncio.
//revelationMessage.textContent =
//    "Y queremos compartir este día contigo.";


// Le asignamos una clase.
//revelationMessage.className = "revelation-message";


// ==========================================================
// BOTÓN CONTINUAR
// ==========================================================

/*
 * Creamos el botón que llevará al usuario
 * a la siguiente sección de la invitación.
 */

const continueButton = document.createElement("button");


// Identificador del botón.
continueButton.id = "storyContinueButton";

// Texto visible.
continueButton.textContent = "¿Cuando?";


// ==========================================================
// EVENTO DEL BOTÓN
// ==========================================================

/*
 * Cuando el usuario presione el botón,
 * comprobamos si recibimos una función desde app.js.
 */

continueButton.addEventListener("click", () => {


    /*
     * Si existe la función onContinue,
     * la ejecutamos.
     */

    if (onContinue) {

        onContinue();

    }

});


// ==========================================================
// CONSTRUIMOS LA REVELACIÓN
// ==========================================================

// Agregamos la primera frase.
revelation.appendChild(revelationText1);


// Agregamos la segunda frase.
revelation.appendChild(revelationText2);


// Agregamos la tercera frase.
revelation.appendChild(revelationText3);


// Agregamos el corazón.
revelation.appendChild(heart);


// Agregamos el anuncio principal.
revelation.appendChild(revelationTitle);


// Agregamos el mensaje final.
//revelation.appendChild(revelationMessage);


// Agregamos el botón.
revelation.appendChild(continueButton);


// ==========================================================
// AGREGAMOS LA REVELACIÓN A LA HISTORIA
// ==========================================================

container.appendChild(revelation);



//////////////////////////////////////////////////////////////////////////

    // La sección contiene al contenedor. DOM
    section.appendChild(container);

    // Activamos la observación de los momentos de la historia.
    observeStoryItems(container);

    // Devolvemos la sección terminada.
    return section;

}