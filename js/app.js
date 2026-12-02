let solicitudes = [];

const inputCodigo = document.getElementById("codigo");
const selectNombre = document.getElementById("nombre");
const selectTipo = document.getElementById("tipo");
const inputHoras = document.getElementById("horas");
const inputNivel = document.getElementById("nivel");
const botonRegistrar = document.getElementById("registrar");
const Mensaje = document.getElementById("mensaje");

const selectFiltro = document.getElementById("filtro");
const inputBuscarCodigo = document.getElementById("buscarCodigo");
const botonBuscar = document.getElementById("buscar");
const ResultadoBusqueda = document.getElementById("resultadoBusqueda");

const tablaSolicitudes = document.getElementById("listaSolicitudes");
const ListaEquipos = document.getElementById("listaEquipos");

const TotalSolicitudes = document.getElementById("totalSolicitudes");
const PrioridadAlta = document.getElementById("prioridadAlta");
const TotalHoras = document.getElementById("totalHoras");
const CostoTotal = document.getElementById("costoTotal");
const botonLimpiar = document.getElementById("limpiar");

function obtenerDatosEquipo(tipo) {
    if (tipo === "computador de escritorio") {
        return { nombreTipo: "Computador de escritorio", tarifa: 30000 };
    } else if (tipo === "portatil") {
        return { nombreTipo: "Portátil", tarifa: 35000 };
    } else if (tipo === "impresora") {
        return { nombreTipo: "Impresora", tarifa: 25000 };
    } else if (tipo === "equipo de red") {
        return { nombreTipo: "Equipo de red", tarifa: 40000 };
    } else if (tipo === "servidor") {
        return { nombreTipo: "Servidor", tarifa: 60000 };
    }
    return null;
}

function determinarPrioridad(nivel) {
    if (nivel === 1 || nivel === 2) {
        return "Baja";
    } else if (nivel === 3) {
        return "Media";
    } else {
        return "Alta";
    }
}

function calcularCosto(horas, tarifa, prioridad) {
    let costoBase = horas * tarifa;
    if (prioridad === "Alta") {
    let recargo = (costoBase * 15) / 100;
        return costoBase + recargo;
    } else {
        return costoBase;
    }
}

function registrarSolicitud() {
    let codigo = inputCodigo.value;
    let nombre = selectNombre.value;
    let tipo = selectTipo.value;
    let horas = Number(inputHoras.value);
    let nivel = Number(inputNivel.value);

    if (codigo === "" || nombre === "" || tipo === "" || inputHoras.value === "" || inputNivel.value === "") {
        Mensaje.textContent = "Complete todos los campos obligatorios.";
        return;
    }

    if (horas <=0) {
        Mensaje.textContent = "Ingrese una cantidad de horas válida (entero mayor a 0).";
        return;
    }

    if (nivel < 1 || nivel > 5 ) {
        Mensaje.textContent = "El nivel de afectación debe ser un número entero entre 1 y 5.";
        return;
    }

    let repetida = solicitudes.find(function (solicitud) {
        return solicitud.codigo === codigo;
    });

    if (repetida !== undefined) {
        Mensaje.textContent = "Ese código ya está registrado.";
        return;
    }

    let datosEquipo = obtenerDatosEquipo(tipo);
    let prioridad = determinarPrioridad(nivel);
    let costoFinal = calcularCosto(horas, datosEquipo.tarifa, prioridad);

    let nuevaSolicitud = {
        codigo: codigo,
        nombre: nombre,
        tipo: datosEquipo.nombreTipo,
        horas: horas,
        nivel: nivel,
        prioridad: prioridad,
        costoFinal: costoFinal
    };

    solicitudes.push(nuevaSolicitud);

    Mensaje.textContent = "Solicitud registrada con éxito.";
    inputCodigo.value = "";
    selectNombre.value = "";
    selectTipo.value = "";
    inputHoras.value = "";
    inputNivel.value = "";

    mostrarSolicitudes();
    mostrarEquiposYResumen();
}

function mostrarSolicitudes() {
    let filtro = selectFiltro.value;

    let filtradas = solicitudes.filter(function (solicitud) {
        if (filtro === "todas") {
            return true;
        } else if (filtro === "baja") {
            return solicitud.prioridad === "Baja";
        } else if (filtro === "media") {
            return solicitud.prioridad === "Media";
        } else if (filtro === "alta") {
            return solicitud.prioridad === "Alta";
        }
    });

    let contenidoTabla = `
        <tr>
            <td>Código</td>
            <td>Equipo</td>
            <td>Horas</td>
            <td>Prioridad</td>
            <td>Costo</td>
        </tr>
    `;

    for (let i = 0; i < filtradas.length; i++) {
        contenidoTabla += `
            <tr>
                <td>${filtradas[i].codigo}</td>
                <td>${filtradas[i].nombre}</td>
                <td>${filtradas[i].horas}</td>
                <td>${filtradas[i].prioridad}</td>
                <td>$${filtradas[i].costoFinal}</td>
            </tr>
        `;
    }

    tablaSolicitudes.innerHTML = contenidoTabla;
}

function mostrarEquiposYResumen() {
    let nombres = solicitudes.map(function (solicitud) {
        return solicitud.nombre;
    });

    ListaEquipos.textContent = nombres.join(", ");

    let total = solicitudes.length;
    let alta = 0;
    let horasTotales = 0;
    let costoTotalGeneral = 0;

    for (let i = 0; i < solicitudes.length; i++) {
        if (solicitudes[i].prioridad === "Alta") {
            alta++;
        }
        horasTotales += solicitudes[i].horas;
        costoTotalGeneral += solicitudes[i].costoFinal;
    }

    TotalSolicitudes.textContent = total;
    TotalHoras.textContent = horasTotales;
    PrioridadAlta.textContent = alta;
    CostoTotal.textContent = "$" + costoTotalGeneral;
}

function buscarSolicitud() {
    let codigoBuscado = inputBuscarCodigo.value;

    if (codigoBuscado === "") {
        ResultadoBusqueda.textContent = "Ingrese un código para buscar.";
        return;
    }

    let encontrada = solicitudes.find(function (solicitud) {
        return solicitud.codigo === codigoBuscado;
    });

    if (encontrada !== undefined) {
        ResultadoBusqueda.textContent =
            "Código: " + encontrada.codigo +
            " | Equipo: " + encontrada.nombre +
            " (" + encontrada.tipo + ")" +
            " | Horas: " + encontrada.horas +
            " | Nivel: " + encontrada.nivel +
            " | Prioridad: " + encontrada.prioridad +
            " | Costo: $" + encontrada.costoFinal;
    } else {
        ResultadoBusqueda.textContent = "No se encontró ninguna solicitud con el código " + codigoBuscado + ".";
    }
}

function limpiarSolicitudes() {
    solicitudes = [];
    Mensaje.textContent = "";
    ResultadoBusqueda.textContent = "";
    inputBuscarCodigo.value = "";
    selectFiltro.value = "todas";
    mostrarSolicitudes();
    mostrarEquiposYResumen();
}

botonRegistrar.addEventListener("click", registrarSolicitud);
selectFiltro.addEventListener("change", mostrarSolicitudes);
botonBuscar.addEventListener("click", buscarSolicitud);
botonLimpiar.addEventListener("click", limpiarSolicitudes);