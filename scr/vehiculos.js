// ==== BASE DE DATOS DE IMÁGENES Y DESCRIPCIONES ====

const datosVehiculos = {
    COM: {
        imagenes: [
            "images/Compacto1.png",
            "images/Compacto2.png",
            "images/Compacto3.png"
        ],
        descripciones: [
            "KIA PICANTO, Año 2016",
            "FORD FIESTA ST, Año 2015",
            "PEUGEOT 308, Año 2018"
        ]
    },
    MED: {
        imagenes: [
            "images/Mediano1.png",
            "images/Mediano2.png",
            "images/Mediano3.png"
        ],
        descripciones: [
            "HONDA CITY CAR, Año 2017",
            "MERCEDES SLS, Año 2015",
            "FORD FIESTA ST, Año 2016"
        ]
    },
    "4WD": {
        imagenes: [
            "images/TodoTerreno1.png",
            "images/TodoTerreno2.png",
            "images/TodoTerreno3.png"
        ],
        descripciones: [
            "TOYOTA FJ CRUISER, Año 2016",
            "TOYOTA Prado, Año 2018",
            "NISSAN JUKE, Año 2017"
        ]
    },
    FAM: {
        imagenes: [
            "images/Familiar1.png",
            "images/Familiar2.png",
            "images/Familiar3.png"
        ],
        descripciones: [
            "TOYOTA SIENNA, Año 2018",
            "DODGE GRAND CARAVANE, Año 2015",
            "HYUNDAI ELANTRA, Año 2016"
        ]
    }
};


// ==== FUNCIÓN PRINCIPAL ====
function mostrarTodo() {

    const tipo = document.getElementById("tipoVehiculo").value;
    let tipoID = document.getElementById("tipoVehiculo").selectedOptions[0].id;

    const lista = datosVehiculos[tipoID];

    // Cambiar imagen principal (siempre la #1)
    document.getElementById("imgVista").src = lista.imagenes[0];

    // Cargar imágenes pequeñas
    document.getElementById("img1").src = lista.imagenes[0];
    document.getElementById("img2").src = lista.imagenes[1];
    document.getElementById("img3").src = lista.imagenes[2];

    // Cargar descripción de imagen 1
    document.getElementById("infTCar").innerHTML = lista.descripciones[0];
}



// === FUNCIÓN PARA CAMBIAR LA IMAGEN PRINCIPAL ====
function mostrarImagen(num) {

    const tipoID = document.getElementById("tipoVehiculo").selectedOptions[0].id;

    const lista = datosVehiculos[tipoID];

    // Cambiar imagen principal
    document.getElementById("imgVista").src = lista.imagenes[num - 1];

    // Cambiar texto
    document.getElementById("infTCar").innerHTML = lista.descripciones[num - 1];
}
