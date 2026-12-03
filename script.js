
// PREGUNTAS DE LOS TRES NIVELES

const niveles = {

    basico: {
        nombre: "Principiante",
        preguntas: [
            {
                pregunta: "¿Cuánto es 8 + 5?",
                opciones: ["11", "13", "14", "15"],
                correcta: 1,
                explicacion: "8 + 5 = 13. ¡Muy bien!"
            },
            {
                pregunta: "¿Cuánto es 15 - 7?",
                opciones: ["6", "7", "8", "9"],
                correcta: 2,
                explicacion: "15 - 7 = 8. ¡Excelente!"
            },
            {
                pregunta: "¿Cuánto es 6 + 9?",
                opciones: ["13", "14", "15", "16"],
                correcta: 2,
                explicacion: "6 + 9 = 15. ¡Buen trabajo!"
            },
            {
                pregunta: "¿Cuánto es 20 - 8?",
                opciones: ["10", "11", "12", "13"],
                correcta: 2,
                explicacion: "20 - 8 = 12. ¡Correcto!"
            },
            {
                pregunta: "¿Cuánto es 12 + 10?",
                opciones: ["20", "21", "22", "23"],
                correcta: 2,
                explicacion: "12 + 10 = 22. ¡Lo lograste!"
            }
        ]
    },

    intermedio: {
        nombre: "Intermedio",
        preguntas: [
            {
                pregunta: "¿Cuánto es 6 × 4?",
                opciones: ["20", "22", "24", "26"],
                correcta: 2,
                explicacion: "6 × 4 = 24."
            },
            {
                pregunta: "¿Cuánto es 36 ÷ 6?",
                opciones: ["5", "6", "7", "8"],
                correcta: 1,
                explicacion: "36 ÷ 6 = 6."
            },
            {
                pregunta: "¿Cuánto es 7 × 5?",
                opciones: ["30", "32", "35", "40"],
                correcta: 2,
                explicacion: "7 × 5 = 35."
            },
            {
                pregunta: "¿Cuánto es 48 ÷ 8?",
                opciones: ["4", "5", "6", "7"],
                correcta: 2,
                explicacion: "48 ÷ 8 = 6."
            },
            {
                pregunta: "¿Cuánto es 9 × 3?",
                opciones: ["18", "21", "24", "27"],
                correcta: 3,
                explicacion: "9 × 3 = 27."
            }
        ]
    },

    avanzado: {
        nombre: "Avanzado",
        preguntas: [
            {
                pregunta: "¿Cuánto es 5 + 4 × 2?",
                opciones: ["18", "13", "16", "20"],
                correcta: 1,
                explicacion: "Primero multiplicamos 4 × 2 = 8. Luego 5 + 8 = 13."
            },
            {
                pregunta: "Si tienes 30 caramelos y repartes 5 a cada niño, ¿para cuántos niños alcanza?",
                opciones: ["5", "6", "7", "8"],
                correcta: 1,
                explicacion: "30 ÷ 5 = 6 niños."
            },
            {
                pregunta: "¿Cuánto es (8 + 4) × 3?",
                opciones: ["24", "30", "36", "40"],
                correcta: 2,
                explicacion: "Primero 8 + 4 = 12. Después 12 × 3 = 36."
            },
            {
                pregunta: "Una caja tiene 12 lápices. ¿Cuántos hay en 4 cajas?",
                opciones: ["36", "40", "48", "52"],
                correcta: 2,
                explicacion: "12 × 4 = 48 lápices."
            },
            {
                pregunta: "¿Cuánto es 100 - (8 × 5)?",
                opciones: ["50", "55", "60", "65"],
                correcta: 2,
                explicacion: "Primero 8 × 5 = 40. Después 100 - 40 = 60."
            }
        ]
    }

};


// VARIABLES DEL JUEGO

let nivelActual = "";
let preguntaActual = 0;
let puntuacion = 0;
let respondido = false;


// CAMBIAR ENTRE PANTALLAS

function mostrarPantalla(id) {

    const pantallas = document.querySelectorAll(".pantalla");

    pantallas.forEach(function(pantalla) {
        pantalla.classList.remove("activa");
    });

    document.getElementById(id).classList.add("activa");

}


// ABRIR MATEMATICA

function abrirMatematica() {

    mostrarPantalla("pantalla-matematica");

    document.getElementById("zona-niveles").hidden = false;
    document.getElementById("zona-juego").hidden = true;
    document.getElementById("zona-resultado").hidden = true;

}


// INICIAR UN NIVEL

function iniciarNivel(nivel) {

    nivelActual = nivel;
    preguntaActual = 0;
    puntuacion = 0;

    document.getElementById("zona-niveles").hidden = true;
    document.getElementById("zona-resultado").hidden = true;
    document.getElementById("zona-juego").hidden = false;

    document.getElementById("nombre-nivel").textContent =
        "Nivel " + niveles[nivelActual].nombre;

    mostrarPregunta();

}


// MOSTRAR PREGUNTA

function mostrarPregunta() {

    const datos = niveles[nivelActual];
    const pregunta = datos.preguntas[preguntaActual];

    respondido = false;

    document.getElementById("numero-pregunta").textContent =
        "Pregunta " + (preguntaActual + 1) + " de 5";

    const porcentaje = ((preguntaActual + 1) / 5) * 100;

    document.getElementById("porcentaje").textContent =
        porcentaje + "%";

    document.getElementById("barra").style.width =
        porcentaje + "%";

    document.getElementById("texto-pregunta").textContent =
        pregunta.pregunta;

    document.getElementById("retroalimentacion").textContent = "";

    document.getElementById("boton-siguiente").hidden = true;

    const contenedor = document.getElementById("opciones");

    contenedor.innerHTML = "";

    pregunta.opciones.forEach(function(opcion, indice) {

        const boton = document.createElement("button");

        boton.className = "opcion";
        boton.textContent = opcion;

        boton.onclick = function() {
            responder(indice);
        };

        contenedor.appendChild(boton);

    });

}


// COMPROBAR RESPUESTA

function responder(indice) {

    if (respondido) {
        return;
    }

    respondido = true;

    const pregunta = niveles[nivelActual].preguntas[preguntaActual];

    const botones = document.querySelectorAll(".opcion");

    const mensaje = document.getElementById("retroalimentacion");

    botones.forEach(function(boton, i) {

        boton.disabled = true;

        if (i === pregunta.correcta) {
            boton.classList.add("correcta");
        }

        if (i === indice && i !== pregunta.correcta) {
            boton.classList.add("incorrecta");
        }

    });

    if (indice === pregunta.correcta) {

        puntuacion++;

        mensaje.textContent =
            "¡Excelente! " + pregunta.explicacion;

        mensaje.style.color = "#65dda8";

    } else {

        mensaje.textContent =
            "¡Sigue practicando! " + pregunta.explicacion;

        mensaje.style.color = "#ffadad";

    }

    const botonSiguiente = document.getElementById("boton-siguiente");

    botonSiguiente.hidden = false;

    if (preguntaActual === 4) {
        botonSiguiente.textContent = "Ver resultados →";
    } else {
        botonSiguiente.textContent = "Siguiente pregunta →";
    }

}


// SIGUIENTE PREGUNTA

function siguientePregunta() {

    if (!respondido) {
        return;
    }

    if (preguntaActual < 4) {

        preguntaActual++;

        mostrarPregunta();

    } else {

        mostrarResultado();

    }

}


// MOSTRAR RESULTADOS

function mostrarResultado() {

    document.getElementById("zona-juego").hidden = true;
    document.getElementById("zona-resultado").hidden = false;

    document.getElementById("puntos").textContent =
        puntuacion + "/5";

    document.getElementById("texto-resultado").textContent =
        "Has completado el nivel " + niveles[nivelActual].nombre + ".";

    let mensaje = "";

    if (puntuacion === 5) {

        mensaje = "¡Perfecto! Respondiste todas las preguntas correctamente. 🏆";

    } else if (puntuacion >= 3) {

        mensaje = "¡Muy bien! Tienes buenos conocimientos. Sigue practicando.";

    } else {

        mensaje = "¡No te rindas! Puedes volver a intentarlo y mejorar.";

    }

    document.getElementById("mensaje-final").textContent = mensaje;

}


// REPETIR NIVEL

function repetirNivel() {

    iniciarNivel(nivelActual);

}


// VOLVER A LOS NIVELES

function volverNiveles() {

    document.getElementById("zona-niveles").hidden = false;
    document.getElementById("zona-juego").hidden = true;
    document.getElementById("zona-resultado").hidden = true;

}
