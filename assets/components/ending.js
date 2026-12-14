
/**
 * ==========================================================
 * COMPONENTE ENDING
 *
 * Pantalla final de la invitación y acceso al formulario
 * de confirmación de asistencia.
 *
 * Incluye:
 * - Consulta de invitaciones en Supabase.
 * - Recuperación de respuestas anteriores.
 * - Contador de asistentes.
 * - Registro y actualización de confirmaciones.
 * - Indicador visual del estado de asistencia.
 * - Animación de confeti al confirmar asistencia.
 * - Validaciones y manejo de errores.
 * ==========================================================
 */

// Importamos la conexión con Supabase.
import { supabase } from "../js/supabase.js";


/**
 * ==========================================================
 * ANIMACIÓN DE CONFETI
 * ==========================================================
 *
 * Se ejecuta cuando Supabase confirma correctamente
 * el registro de una familia con uno o más asistentes.
 *
 * Colores:
 * - Rosa empolvado
 * - Dorado
 * - Blanco
 *
 * Incluye partículas tradicionales y corazones.
 * ==========================================================
 */

function lanzarConfetiAsistencia() {

    // Comprobamos que la función se haya ejecutado.
    console.log("🎉 Se ejecutó lanzarConfetiAsistencia()");

    // Comprobamos que la biblioteca esté disponible.
    if (typeof window.confetti !== "function") {

        console.warn("La biblioteca de confeti no está disponible.");

        return;
    }

    // Guardamos una referencia a la biblioteca.
    const confetti = window.confetti;


    // ======================================================
    // COLORES DE LA INVITACIÓN
    // ======================================================

    const colores = [
        "#D8A7B1", // Rosa empolvado
        "#B38B59", // Dorado
        "#FFFFFF", // Blanco
        "#EBC9CF", // Rosa claro
        "#C6A477"  // Dorado suave
    ];


    // ======================================================
    // CONFIGURACIÓN GENERAL
    // ======================================================

    const configuracion = {

        colors: colores,
        particleCount: 45,
        spread: 65,
        startVelocity: 42,
        gravity: 0.9,
        decay: 0.91,
        ticks: 220,
        scalar: 0.85,
        disableForReducedMotion: true,
        zIndex: 9999

    };


    // ======================================================
    // EXPLOSIÓN DESDE EL LADO IZQUIERDO
    // ======================================================

    confetti({

        ...configuracion,

        angle: 60,

        origin: {
            x: 0,
            y: 0.55
        }

    });


    // ======================================================
    // EXPLOSIÓN DESDE EL LADO DERECHO
    // ======================================================

    confetti({

        ...configuracion,

        angle: 120,

        origin: {
            x: 1,
            y: 0.55
        }

    });


    // ======================================================
    // CORAZONES
    // ======================================================

    // Creamos una partícula personalizada con forma de corazón.
    const corazon = confetti.shapeFromText({

        text: "♥",
        scalar: 1.5,
        color: "#D8A7B1"

    });


    // Lanzamos los corazones desde el centro.
    confetti({

        particleCount: 16,
        shapes: [corazon],
        spread: 100,
        startVelocity: 30,
        gravity: 0.85,
        ticks: 220,
        scalar: 1.1,

        origin: {
            x: 0.5,
            y: 0.55
        },

        disableForReducedMotion: true,
        zIndex: 9999

    });

}


/**
 * ==========================================================
 * CREAR COMPONENTE ENDING
 * ==========================================================
 */

export function createEnding() {


    // ======================================================
    // SECCIÓN PRINCIPAL
    // ======================================================

    const section = document.createElement("section");
    section.id = "ending";
    section.className = "ending";


    // ======================================================
    // CONTENEDOR
    // ======================================================

    const container = document.createElement("div");
    container.className = "ending-container";


    // ======================================================
    // FRASE PRINCIPAL
    // ======================================================

    const title = document.createElement("h2");
    title.textContent = "Lo más bonito está por comenzar…";
    title.className = "ending-title";


    // ======================================================
    // MENSAJE
    // ======================================================

    const message = document.createElement("p");
    message.textContent = "Y nos encantaría compartirlo contigo.";
    message.className = "ending-message";


    // ======================================================
    // PREGUNTA
    // ======================================================

    const question = document.createElement("h3");
    question.textContent = "¿Nos acompañas?";
    question.className = "ending-question";


    // ======================================================
    // BOTÓN PARA MOSTRAR EL FORMULARIO
    // ======================================================

    const confirmButton = document.createElement("button");
    confirmButton.type = "button";
    confirmButton.textContent = "♡ Confirmar asistencia";
    confirmButton.className = "ending-button";


    // ======================================================
    // FORMULARIO PRINCIPAL
    // ======================================================

    const form = document.createElement("form");
    form.className = "ending-form";
    form.id = "endingForm";


    // ======================================================
    // TÍTULO DEL FORMULARIO
    // ======================================================

    const formTitle = document.createElement("h3");
    formTitle.textContent = "Encuentra tu invitación";
    formTitle.className = "ending-form-title";


    // ======================================================
    // ETIQUETA DEL CÓDIGO
    // ======================================================

    const codeLabel = document.createElement("label");
    codeLabel.textContent = "Código de invitación";
    codeLabel.htmlFor = "invitationCode";


    // ======================================================
    // CAMPO DEL CÓDIGO
    // ======================================================

    const codeInput = document.createElement("input");
    codeInput.type = "text";
    codeInput.id = "invitationCode";
    codeInput.name = "codigo";
    codeInput.placeholder = "Escribe tu código";
    codeInput.autocomplete = "off";
    codeInput.required = true;


    // ======================================================
    // BOTÓN PARA CONSULTAR INVITACIÓN
    // ======================================================

    const submitButton = document.createElement("button");
    submitButton.type = "submit";
    submitButton.textContent = "Buscar mi invitación";
    submitButton.className = "ending-submit";


    // ======================================================
    // MENSAJE DE RESPUESTA DE LA CONSULTA
    // ======================================================

    const feedback = document.createElement("p");
    feedback.className = "ending-feedback";
    feedback.setAttribute("aria-live", "polite");


    // ======================================================
    // PANEL DE SELECCIÓN DE ASISTENTES
    // ======================================================

    const attendancePanel = document.createElement("div");
    attendancePanel.className = "ending-attendance";

    // El panel permanece oculto hasta encontrar una invitación.
    attendancePanel.style.display = "none";


    // ======================================================
    // MENSAJE DE BIENVENIDA
    // ======================================================

    const attendanceTitle = document.createElement("h3");
    attendanceTitle.className = "ending-form-title";


    // ======================================================
    // INDICADOR VISUAL DEL ESTADO
    // ======================================================

    const attendanceStatus = document.createElement("span");
    attendanceStatus.className = "ending-status pending";


    // Texto que informa los boletos disponibles.
    const ticketMessage = document.createElement("p");
    ticketMessage.className = "ending-feedback";


    // Pregunta para seleccionar asistentes.
    const attendanceQuestion = document.createElement("p");
    attendanceQuestion.textContent = "¿Cuántas personas asistirán?";


    // ======================================================
    // CONTADOR DE ASISTENTES
    // ======================================================

    const counter = document.createElement("div");
    counter.className = "ending-counter";


    // Botón para restar asistentes.
    const minusButton = document.createElement("button");
    minusButton.type = "button";
    minusButton.textContent = "−";
    minusButton.className = "ending-counter-button";
    minusButton.setAttribute("aria-label", "Restar un asistente");


    // Número actual de asistentes.
    const countDisplay = document.createElement("span");
    countDisplay.className = "ending-count";
    countDisplay.textContent = "0";
    countDisplay.setAttribute("aria-live", "polite");


    // Botón para sumar asistentes.
    const plusButton = document.createElement("button");
    plusButton.type = "button";
    plusButton.textContent = "+";
    plusButton.className = "ending-counter-button";
    plusButton.setAttribute("aria-label", "Agregar un asistente");


    // ======================================================
    // MENSAJE DE LÍMITE DE BOLETOS
    // ======================================================

    const limitMessage = document.createElement("p");
    limitMessage.className = "ending-feedback";


    // ======================================================
    // BOTÓN PARA REGISTRAR ASISTENCIA
    // ======================================================

    const attendanceButton = document.createElement("button");
    attendanceButton.type = "button";
    attendanceButton.textContent = "Confirmar mi respuesta";
    attendanceButton.className = "ending-submit";


    // Mensaje para mostrar el resultado del registro.
    const attendanceFeedback = document.createElement("p");
    attendanceFeedback.className = "ending-feedback";
    attendanceFeedback.setAttribute("aria-live", "polite");


    // ======================================================
    // VARIABLES DE CONTROL
    // ======================================================

    // Guardamos los datos de la invitación consultada.
    let invitacionActual = null;

    // Contador de personas seleccionadas.
    let cantidadAsistentes = 0;

    // Evitamos cambios en el contador mientras se registra.
    let procesandoConfirmacion = false;


    // ======================================================
    // MANEJO DE ERRORES
    // ======================================================

    function obtenerMensajeError(error, contexto) {

        const mensaje = String(error?.message || "").toLowerCase();

        // Detectamos problemas de conexión o comunicación.
        if (
            error instanceof TypeError ||
            mensaje.includes("failed to fetch") ||
            mensaje.includes("networkerror") ||
            mensaje.includes("load failed") ||
            mensaje.includes("fetch")
        ) {

            return "No pudimos conectar con el servidor. Revisa tu conexión a internet e inténtalo nuevamente.";

        }

        // Mensajes específicos para errores conocidos.
        if (mensaje.includes("código de invitación no válido")) {
            return "El código de invitación no es válido. Verifica que lo hayas escrito correctamente.";
        }

        if (mensaje.includes("excedes los boletos asignados")) {
            return "La cantidad seleccionada supera los boletos asignados a tu invitación.";
        }

        if (mensaje.includes("cantidad de asistentes no válida")) {
            return "La cantidad de asistentes seleccionada no es válida.";
        }

        if (mensaje.includes("revisa los nombres de los asistentes")) {
            return "No fue posible validar la respuesta. Inténtalo nuevamente.";
        }

        // Mensaje general según la operación.
        if (contexto === "consulta") {
            return "No fue posible consultar tu invitación. Inténtalo nuevamente.";
        }

        return "No fue posible registrar tu respuesta. Inténtalo nuevamente.";

    }


    // ======================================================
    // ACTUALIZAR INDICADOR VISUAL
    // ======================================================

    function actualizarEstadoVisual() {

        // Si todavía no existe una respuesta.
        if (!invitacionActual || !invitacionActual.tiene_confirmacion) {

            attendanceStatus.textContent = "Pendiente de confirmación";
            attendanceStatus.className = "ending-status pending";

            return;

        }

        // Si la familia indicó que no asistirá.
        if (invitacionActual.estado === "No asistirá") {

            attendanceStatus.textContent = "No asistirán";
            attendanceStatus.className = "ending-status declined";

            return;

        }

        // Si la familia confirmó uno o más asistentes.
        attendanceStatus.textContent = "Asistencia confirmada";
        attendanceStatus.className = "ending-status confirmed";

    }


    // ======================================================
    // ACTUALIZAR CONTADOR
    // ======================================================

    function actualizarContador() {

        // Mostrar la cantidad seleccionada.
        countDisplay.textContent = cantidadAsistentes;

        // Desactivar menos cuando llegue a cero.
        minusButton.disabled =
            cantidadAsistentes <= 0 || procesandoConfirmacion;

        // Desactivar más cuando alcance los boletos asignados.
        plusButton.disabled =
            !invitacionActual ||
            cantidadAsistentes >= invitacionActual.boletos_asignados ||
            procesandoConfirmacion;

    }


    // ======================================================
    // GENERAR NOMBRES TEMPORALES
    // ======================================================

    function generarNombresTemporales(cantidad) {

        // Creamos un nombre ficticio por cada asistente.
        // Esto conserva la validación actual de Supabase.

        return Array.from(
            { length: cantidad },
            (_, index) => `Ficticio ${index + 1}`
        );

    }


    // ======================================================
    // BOTÓN MENOS
    // ======================================================

    minusButton.addEventListener("click", () => {

        // Nunca permitimos bajar de cero.
        if (cantidadAsistentes > 0 && !procesandoConfirmacion) {

            cantidadAsistentes--;

            actualizarContador();

        }

    });


    // ======================================================
    // BOTÓN MÁS
    // ======================================================

    plusButton.addEventListener("click", () => {

        // Nunca permitimos superar los boletos asignados.
        if (
            invitacionActual &&
            cantidadAsistentes < invitacionActual.boletos_asignados &&
            !procesandoConfirmacion
        ) {

            cantidadAsistentes++;

            actualizarContador();

        }

    });


    // ======================================================
    // CONSULTAR INVITACIÓN EN SUPABASE
    // ======================================================

    form.addEventListener("submit", async (event) => {

        // Evitamos que el formulario recargue la página.
        event.preventDefault();

        // Recuperamos el código escrito por el invitado.
        const codigo = codeInput.value.trim();

        // Validamos que el código no esté vacío.
        if (!codigo) {

            feedback.textContent = "Ingresa tu código de invitación.";
            codeInput.focus();

            return;

        }

        // Ocultamos una consulta anterior.
        attendancePanel.style.display = "none";

        // Limpiamos los datos anteriores.
        invitacionActual = null;
        cantidadAsistentes = 0;

        attendanceFeedback.textContent = "";
        attendanceStatus.textContent = "";
        feedback.textContent = "Buscando tu invitación...";

        // Evitamos consultas repetidas mientras se procesa.
        submitButton.disabled = true;

        try {

            // Consultamos la función creada en Supabase.
            const { data, error } = await supabase.rpc(
                "consultar_invitacion",
                {
                    p_codigo: codigo
                }
            );

            // Si Supabase devuelve un error, lo mostramos.
            if (error) {
                throw error;
            }

            // Comprobamos que la respuesta tenga información.
            if (
                !data ||
                !data.nombre ||
                !Number.isFinite(Number(data.boletos_asignados)) ||
                Number(data.boletos_asignados) < 0
            ) {

                throw new Error("La información de la invitación no es válida.");

            }

            // Guardamos los datos de la invitación y su respuesta anterior.
            invitacionActual = {

                codigo: codigo,
                nombre: data.nombre,
                boletos_asignados: Number(data.boletos_asignados),
                tiene_confirmacion: data.tiene_confirmacion === true,
                asistentes_confirmados: Number(data.asistentes_confirmados ?? 0),
                estado: data.estado

            };

            // Validamos que la respuesta anterior esté dentro del límite.
            if (
                !Number.isInteger(invitacionActual.asistentes_confirmados) ||
                invitacionActual.asistentes_confirmados < 0 ||
                invitacionActual.asistentes_confirmados >
                    invitacionActual.boletos_asignados
            ) {

                throw new Error("La información de asistentes no es válida.");

            }

            // Mostramos el nombre de la familia.
            attendanceTitle.textContent =
                `¡Hola, ${invitacionActual.nombre}!`;

            // Informamos cuántos boletos tiene.
            ticketMessage.textContent =
                `Tienes ${invitacionActual.boletos_asignados} boletos asignados.`;

            // Informamos el máximo permitido.
            limitMessage.textContent =
                `Puedes seleccionar de 0 a ${invitacionActual.boletos_asignados} personas.`;

            // Si la familia ya respondió, recuperamos su cantidad anterior.
            // Si todavía no responde, el contador comienza en cero.
            cantidadAsistentes = invitacionActual.tiene_confirmacion
                ? invitacionActual.asistentes_confirmados
                : 0;

            actualizarContador();

            // Actualizamos el indicador visual.
            actualizarEstadoVisual();


            // ==================================================
            // IMPORTANTE:
            // Aquí NO lanzamos confeti.
            //
            // Esta parte solamente consulta la invitación.
            // La celebración se ejecuta después del registro.
            // ==================================================


            // Cambiamos el texto según si la familia ya había respondido.
            attendanceButton.textContent = invitacionActual.tiene_confirmacion
                ? "Actualizar mi respuesta"
                : "Confirmar mi respuesta";

            // Mostramos un mensaje cuando existe una respuesta anterior.
            attendanceFeedback.textContent = invitacionActual.tiene_confirmacion
                ? "Ya registraste tu respuesta. Puedes modificarla si lo necesitas."
                : "";

            // Mostramos el panel de selección.
            attendancePanel.style.display = "block";

            // Limpiamos el mensaje anterior.
            feedback.textContent = "";

            // Llevamos la vista al contador.
            attendancePanel.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        } catch (error) {

            // Mostramos un mensaje comprensible.
            console.error("Error al consultar la invitación:", error);

            feedback.textContent = obtenerMensajeError(error, "consulta");

        } finally {

            // Reactivamos el botón de consulta.
            submitButton.disabled = false;

        }

    });


    // ======================================================
    // REGISTRAR CONFIRMACIÓN EN SUPABASE
    // ======================================================

    attendanceButton.addEventListener("click", async () => {

        // Comprobamos que exista una invitación consultada.
        if (!invitacionActual || procesandoConfirmacion) {
            return;
        }

        // Validamos nuevamente el rango de asistentes.
        if (
            !Number.isInteger(cantidadAsistentes) ||
            cantidadAsistentes < 0 ||
            cantidadAsistentes > invitacionActual.boletos_asignados
        ) {

            attendanceFeedback.textContent =
                "La cantidad seleccionada no es válida. Revisa tu respuesta.";

            return;

        }

        // Generamos los nombres ficticios según la cantidad.
        const nombres = generarNombresTemporales(cantidadAsistentes);

        // Bloqueamos el proceso para evitar envíos repetidos.
        procesandoConfirmacion = true;

        attendanceButton.disabled = true;
        attendanceButton.textContent = "Registrando...";

        // Bloqueamos también el contador durante el registro.
        actualizarContador();

        attendanceFeedback.textContent =
            "Registrando tu respuesta...";

        try {

            // Enviamos los tres parámetros a la función existente.
            const { data, error } = await supabase.rpc(
                "registrar_confirmacion",
                {
                    p_codigo: invitacionActual.codigo,
                    p_asistentes: cantidadAsistentes,
                    p_nombres_asistentes: nombres
                }
            );

            // Si Supabase devuelve un error, lo mostramos.
            if (error) {
                throw error;
            }

            // Comprobamos que el registro haya sido exitoso.
            if (!data || data.exito !== true) {

                throw new Error("No se recibió una confirmación válida del servidor.");

            }


            // ==================================================
            // ACTUALIZAR DATOS LOCALES
            // ==================================================

            // Actualizamos los datos locales después de guardar correctamente.
            invitacionActual.tiene_confirmacion = true;
            invitacionActual.asistentes_confirmados = data.asistentes;
            invitacionActual.estado = data.estado;

            // Actualizamos el indicador visual.
            actualizarEstadoVisual();


            // ==================================================
            // CELEBRACIÓN DE CONFIRMACIÓN
            // ==================================================

            // IMPORTANTE:
            // Este bloque se ejecuta DESPUÉS de que Supabase
            // confirma que el registro fue exitoso.
            //
            // Si hay uno o más asistentes, lanzamos confeti.
            // Si seleccionaron cero, no lanzamos confeti.

            console.log("Respuesta registrada correctamente:", data);

            if (Number(data.asistentes) > 0) {

                console.log("¡Lanzando confeti!");

                try {

                    lanzarConfetiAsistencia();

                } catch (errorConfeti) {

                    // Un error de animación no debe afectar
                    // la confirmación que ya se guardó.
                    console.error("Error al ejecutar el confeti:", errorConfeti);

                }

            } else {

                console.log("No se lanzó confeti porque no hay asistentes.");

            }


            // ==================================================
            // ACTUALIZAR BOTÓN
            // ==================================================

            attendanceButton.textContent = "Actualizar mi respuesta";


            // ==================================================
            // MOSTRAR RESULTADO
            // ==================================================

            if (data.estado === "No asistirá") {

                attendanceFeedback.textContent =
                    "Hemos registrado que no podrán acompañarnos. ¡Gracias por avisarnos!";

            } else {

                attendanceFeedback.textContent =
                    `¡Gracias! Hemos registrado ${data.asistentes} asistentes. ¡Nos vemos en nuestra boda!`;

            }

        } catch (error) {

            // Mostramos el error si no fue posible registrar.
            console.error("Error al registrar la confirmación:", error);

            attendanceFeedback.textContent =
                obtenerMensajeError(error, "registro");

        } finally {

            // Liberamos el bloqueo.
            procesandoConfirmacion = false;

            // Reactivamos el botón y el contador.
            attendanceButton.disabled = false;
            actualizarContador();

            // Conservamos el texto correcto del botón.
            if (invitacionActual) {

                attendanceButton.textContent =
                    invitacionActual.tiene_confirmacion
                        ? "Actualizar mi respuesta"
                        : "Confirmar mi respuesta";

            }

        }

    });


    // ======================================================
    // MOSTRAR EL FORMULARIO
    // ======================================================

    confirmButton.addEventListener("click", () => {

        // Mostramos el formulario.
        form.classList.add("visible");

        // Llevamos la vista hacia el formulario.
        form.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        // Colocamos el cursor en el campo del código.
        codeInput.focus();

    });


    // ======================================================
    // CONSTRUIR EL CONTADOR
    // ======================================================

    counter.appendChild(minusButton);
    counter.appendChild(countDisplay);
    counter.appendChild(plusButton);


    // ======================================================
    // CONSTRUIR EL PANEL DE ASISTENCIA
    // ======================================================

    attendancePanel.appendChild(attendanceTitle);
    attendancePanel.appendChild(attendanceStatus);
    attendancePanel.appendChild(ticketMessage);
    attendancePanel.appendChild(attendanceQuestion);
    attendancePanel.appendChild(counter);
    attendancePanel.appendChild(limitMessage);
    attendancePanel.appendChild(attendanceButton);
    attendancePanel.appendChild(attendanceFeedback);


    // ======================================================
    // CONSTRUIR EL FORMULARIO
    // ======================================================

    form.appendChild(formTitle);
    form.appendChild(codeLabel);
    form.appendChild(codeInput);
    form.appendChild(submitButton);
    form.appendChild(feedback);
    form.appendChild(attendancePanel);


    // ======================================================
    // CONSTRUIR EL CONTENEDOR
    // ======================================================

    container.appendChild(title);
    container.appendChild(message);
    container.appendChild(question);
    container.appendChild(confirmButton);
    container.appendChild(form);


    // ======================================================
    // CONSTRUIR LA SECCIÓN
    // ======================================================

    section.appendChild(container);


    // ======================================================
    // DEVOLVER LA SECCIÓN
    // ======================================================

    return section;

}
