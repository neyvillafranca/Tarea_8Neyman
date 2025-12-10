
function MensajeTipoSeguro() {
    const seguro = document.getElementById("seguro").value;
    let mensaje = "";

    switch (seguro) {
        case "10.45": // PBO
            mensaje =
                "Protección Básica Obligatoria (PBO)\n" +
                "Cubre daños al vehículo rentado y daños a vehículos terceros involucrados en un accidente de tránsito.\n" +
                "Costo de alquiler diario: $5.45 por día.";
            break;

        case "15.50": // PED
            mensaje =
                "Protección Extendida de Daños (PED)\n" +
                "Cubre la Protección Básica Obligatoria (PBO) más daños a propiedades de terceros, incendio e inundaciones.\n" +
                "Costo de alquiler diario: $9.50 por día.";
            break;

        case "18.25": // PGM
            mensaje =
                "Protección Gasto Médicos (PGM)\n" +
                "Cubre la Protección Extendida de Daños (PED) más gastos médicos para los ocupantes del vehículo.\n" +
                "Costo de alquiler diario: $11.25 por día.";
            break;

        default:
            mensaje = "Seleccione un tipo de seguro válido.";
            break;
    }

    alert(mensaje);
}


// =========================
// CALCULAR COTIZACIÓN
// =========================
/*function calcular() {
    const fechaRetiro = document.getElementsByName("fechaRetiro")[0].value;
    const fechaDevolucion = document.getElementsByName("fechadevolucion")[0].value;

    const diasInput = document.getElementsByName("dias")[0];
    const tarifaDiariaInput = document.getElementsByName("td")[0];
    const totalPagarInput = document.getElementsByName("totalPagar")[0];

    // Obtener valores del vehículo y seguro
    const tipoVehiculo = document.getElementById("tipoVehiculo").value;
    const seguro = document.getElementById("seguro").value;

    // Validación
    if (!fechaRetiro || !fechaDevolucion) {
        alert("Debes seleccionar ambas fechas.");
        return;
    }

    const f1 = new Date(fechaRetiro);
    const f2 = new Date(fechaDevolucion);

    if (f2 <= f1) {
        alert("La fecha de devolución debe ser mayor a la de retiro.");
        return;
    }

    // Calcular días
    const diferencia = f2 - f1;
    const dias = Math.ceil(diferencia / (1000 * 60 * 60 * 24));

    // Cálculos
    const tarifaDiaria = tipoVehiculo + seguro;
    const total = tarifaDiaria * dias;

    // Mostrar resultados
    diasInput.value = dias;
    tarifaDiariaInput.value = tarifaDiaria.toFixed(2);
    totalPagarInput.value = total.toFixed(2);
}


// =========================
// GUARDAR SELECCIÓN LOCAL
// =========================
function guardar() {
    const nacionalidad = document.getElementById("nacionalidad").value;
    localStorage.setItem("nacionalidad", nacionalidad);
    alert("Datos guardados correctamente.");
}


// =========================
// ASIGNAR EVENTOS A BOTONES
// =========================
window.onload = function () {
    const botones = document.getElementsByClassName("botones");

    // Primer botón: Calcular
    botones[0].addEventListener("click", calcular);

    // Segundo botón: Guardar
    botones[1].addEventListener("click", guardar);
};*/


document.addEventListener("DOMContentLoaded", () => {

    // Cargar última cotización guardada
    cargarCotizacionGuardada();

    // Evento botón Calcular
    document.querySelector(".botones[value='Calcular']")
        .addEventListener("click", calcular);

    // Evento botón Guardar
    document.querySelector(".botones[value='Guardar']")
        .addEventListener("click", guardarCotizacion);

});

// =============================
//       FUNCIÓN PRINCIPAL 
// =============================
async function calcular() {

    const fecha1 = document.querySelector("input[name='fechaRetiro']").value;
    const fecha2 = document.querySelector("input[name='fechadevolucion']").value;

    const diasInput = document.querySelector("input[name='dias']");
    const tarifaDiariaInput = document.querySelector("input[name='td']");
    const totalPagarInput = document.querySelector("input[name='totalPagar']");

    // Validar fechas
    if (!fecha1 || !fecha2) {
        alert("Debe seleccionar ambas fechas.");
        return;
    }

    // Calcular días
    const date1 = new Date(fecha1);
    const date2 = new Date(fecha2);
    const diff = (date2 - date1) / (1000 * 60 * 60 * 24);

    if (diff < 3 || diff > 365) {
        alert("Los días deben estar entre 3 y 365.");
        return;
    }

    diasInput.value = diff;

    // ==========================
    //  OBTENER TDV Y TDS
    // ==========================
    const TDV = parseFloat(document.getElementById("tipoVehiculo").value);
    const TDS = parseFloat(document.getElementById("seguro").value);

    let TD = TDV + TDS; // Tarifa diaria sin descuento

    // ==========================
    //   DESCUENTO POR DÍAS
    // ==========================
    if (diff > 30 && diff < 120) {
        TD *= 0.85; // 15% descuento
    } else if (diff >= 120 && diff <= 365) {
        TD *= 0.75; // 25% descuento
    }

    // Mostrar TD en pantalla
    tarifaDiariaInput.value = TD.toFixed(2);

    // ==========================
    // DESCUENTO POR REGIÓN
    // ==========================
    const cca3 = document.getElementById("nacionalidad").value;

    let region;
    try {
        const api = await fetch(`https://restcountries.com/v3.1/alpha?codes=${cca3}&fields=region`)
        const data = await api.json();
        region = data[0].region;
    } catch (e) {
        alert("Error obteniendo región del país.");
        return;
    }

    // Descuento de región
    let descuentoRegion = 0;

    if (region === "Americas" || region === "Europe") {
        descuentoRegion = 0.10; // 10%
    } else if (region === "Africa") {
        descuentoRegion = 0.05; // 5%
    }

    // ==========================
    //   TOTAL A PAGAR
    // ==========================
    const subtotal = TD * diff;
    const total = subtotal - (subtotal * descuentoRegion);

    totalPagarInput.value = total.toFixed(2);
}


// =============================
//   GUARDAR COTIZACIÓN
// =============================
function guardarCotizacion() {
    const cotizacion = {
        fechaRetiro: document.querySelector("input[name='fechaRetiro']").value,
        fechaDevolucion: document.querySelector("input[name='fechadevolucion']").value,
        dias: document.querySelector("input[name='dias']").value,
        td: document.querySelector("input[name='td']").value,
        totalPagar: document.querySelector("input[name='totalPagar']").value,
        nacionalidad: document.getElementById("nacionalidad").value,
        tipoVehiculo: document.getElementById("tipoVehiculo").value,
        seguro: document.getElementById("seguro").value
    };

    localStorage.setItem("ultimaCotizacion", JSON.stringify(cotizacion));
    alert("Cotización guardada exitosamente.");
}

// =============================
//   CARGAR COTIZACIÓN GUARDADA
// =============================
function cargarCotizacionGuardada() {
    const data = localStorage.getItem("ultimaCotizacion");
    if (!data) return;

    const c = JSON.parse(data);

    document.querySelector("input[name='fechaRetiro']").value = c.fechaRetiro;
    document.querySelector("input[name='fechadevolucion']").value = c.fechaDevolucion;
    document.querySelector("input[name='dias']").value = c.dias;
    document.querySelector("input[name='td']").value = c.td;
    document.querySelector("input[name='totalPagar']").value = c.totalPagar;

    document.getElementById("nacionalidad").value = c.nacionalidad;
    document.getElementById("tipoVehiculo").value = c.tipoVehiculo;
    document.getElementById("seguro").value = c.seguro;
}