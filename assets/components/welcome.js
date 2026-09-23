/**
 * ==========================================================
 * Componente Welcome
 * ----------------------------------------------------------
 * Este componente construye la pantalla de bienvenida
 * utilizando únicamente el DOM.
 *
 * No utilizamos innerHTML para que puedas comprender
 * cómo se crean realmente los elementos HTML mediante
 * JavaScript.
 * ==========================================================
 */

export function createWelcome(onStart) {

    // ======================================================
    // Creamos la sección principal.
    // ======================================================

    const section = document.createElement("section");
    section.id = "welcome";
    section.className = "welcome";

    // ======================================================
    // Contenedor interno
    // ======================================================

    const container = document.createElement("div");
    container.className = "welcome-container";

    // ======================================================
    // Floritura decorativa
    // ======================================================

    // Creamos el elemento HTML <img>.
    const ornament = document.createElement("img");

    // Indicamos la ruta donde se encuentra nuestra floritura.
    ornament.src = "assets/img/chatgpt.png";

    // Texto alternativo para accesibilidad.
    ornament.alt = "Detalle ornamental";

    // Asignamos una clase CSS para poder controlar
    // su tamaño, posición y separación.
    ornament.className = "welcome-ornament";
    
    // ======================================================
    // Título
    // ======================================================

    const title = document.createElement("h1");
    title.innerHTML = `
    "Ahora, pues, son válidas la fe,
    
    la esperanza y el amor;
    
    pero la mayor de estas tres
    es el amor."
    `;

    const verse = document.createElement("p");
    verse.textContent = "Corintios 13:13";

    // ======================================================
    // Botón
    // ======================================================

    const button = document.createElement("button");
    button.id = "startButton";
    button.textContent = "Comenzar";

button.addEventListener("click", () => {

    // Evitamos que el usuario pueda hacer varios clics mientras ocurre la transición.
    button.disabled = true;

    // Cambiamos el texto del botón para indicar que la experiencia está comenzando.
    button.textContent = "Preparando...";

    // Agregamos una clase CSS para animarlo.
    button.classList.add("loading");

    // Esperamos 1 segundo antes de continuar. Esto simulará la transición.
    setTimeout(() => {

        if(typeof onStart === "function"){

            onStart();

        }

    },1000);

});

    // ======================================================
    // Construimos la jerarquía
    // ======================================================

    // Colocamos la floritura dentro del contenedor.
    container.appendChild(ornament);

    // Colocamos el título debajo de la floritura.
    container.appendChild(title);

    container.appendChild(verse);

    // Colocamos el botón debajo del título.
    container.appendChild(button);


// Colocamos todo el contenedor dentro de la sección.
section.appendChild(container);
    // ======================================================
    // Devolvemos la sección
    // ======================================================

    return section;

}