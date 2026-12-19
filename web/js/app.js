// Horarios simulados por especialidad

const horarios = {
    "Medicina General": ["09:00", "11:30", "15:00"],
    "Cardiología": ["10:00", "12:00", "16:00"],
    "Pediatría": ["09:30", "13:00", "17:00"],
    "Traumatología": ["08:30", "11:00", "14:30"],
    "Oftalmología": ["10:30", "12:30", "16:30"],
    "Nutrición": ["09:00", "14:00", "17:30"]
};

// Referencias a los elementos HTML

const especialidad =
    document.getElementById("especialidad");

const horario =
    document.getElementById("horario");

const formulario =
    document.getElementById("formulario");

const mensaje =
    document.getElementById("mensaje");

const fecha =
    document.getElementById("fecha");

// Establecer fecha mínima según la fecha local

const hoy = new Date();

const anio = hoy.getFullYear();

const mes = String(
    hoy.getMonth() + 1
).padStart(2, "0");

const dia = String(
    hoy.getDate()
).padStart(2, "0");

fecha.min = `${anio}-${mes}-${dia}`;

// Actualización dinámica de horarios

function actualizarHorarios() {

    horario.innerHTML =
        '<option value="">Seleccione un horario</option>';

    const disponibles =
        horarios[especialidad.value] || [];

    disponibles.forEach(hora => {

        const opcion = document.createElement("option");

        opcion.value = hora;
        opcion.textContent = hora;

        horario.appendChild(opcion);

    });

}

// Seleccionar especialidad desde las tarjetas

function seleccionar(nombre) {

    especialidad.value = nombre;

    actualizarHorarios();

    document.getElementById("reserva")
        .scrollIntoView({ behavior: "smooth" });

}

// Detectar cambios de especialidad

especialidad.addEventListener(
    "change",
    actualizarHorarios
);

// Simular solicitud sin enviar ni almacenar datos

formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();

    mensaje.textContent =
        "Simulación completada para " +
        especialidad.value +
        ", fecha " + fecha.value +
        " a las " + horario.value +
        ". No se ha registrado una reserva real.";

});

// Verificar disponibilidad del servicio web

async function verificarServicio() {

    const estado =
        document.getElementById("estadoServicio");

    // Vista previa sin servidor HTTP

    if (window.location.protocol === "file:") {

        estado.textContent =
            "Vista previa local. Verificación HTTP pendiente.";

        return;
    }

    try {

        const respuesta = await fetch(
            "verificacion.html",
            { cache: "no-store" }
        );

        const contenido = await respuesta.text();

        if (
            respuesta.status === 200 &&
            contenido.includes("SERVICIO OPERATIVO")
        ) {

            estado.textContent =
                "● Servicio disponible";

            estado.className = "disponible";

        } else {

            throw new Error("Verificación incorrecta");

        }

    } catch (error) {

        estado.textContent =
            "● No se pudo verificar el servicio";

        estado.className = "error";

    }

}

// Ejecutar verificación al cargar la página

verificarServicio();