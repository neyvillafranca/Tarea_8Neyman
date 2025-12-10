
// =========================
// CARGAR PAISES EN EL SELECT
// =========================
/*document.addEventListener("DOMContentLoaded", () => {
    const select = document.getElementById("nacionalidad");
    if (!select) {
        console.error("No se encontró el elemento #nacionalidad");
        return;
    }

    // Mostrar una opción temporal mientras carga
    select.innerHTML = '<option value="">Cargando países...</option>';

    const nacionalidadGuardada = (localStorage.getItem("nacionalidad") || "CRI").toUpperCase();

    fetch("https://restcountries.com/v3.1/all?fields=cca3,name,translations")
        .then(res => {
            if (!res.ok) throw new Error("Respuesta no OK: " + res.status);
            return res.json();
        })
        .then(paises => {
            // Mapear a objetos con nombre en español (si existe) o nombre común
            const lista = paises.map(p => {
                const cca3 = p.cca3 || "";
                // nombre en español si existe; si no, usar name.common
                const nombreSpa = (p.translations && p.translations.spa && p.translations.spa.common) || p.name?.common || "";
                return { cca3, nombre: nombreSpa };
            })
                // Filtrar entradas sin código o sin nombre
                .filter(x => x.cca3 && x.nombre)
                // Ordenar por nombre (localeCompare ayuda con acentos)
                .sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));

            // Construir opciones
            const fragment = document.createDocumentFragment();
            lista.forEach(item => {
                const opt = document.createElement("option");
                opt.value = item.cca3;
                opt.textContent = item.nombre;
                fragment.appendChild(opt);
            });

            // Reemplazar el contenido del select
            select.innerHTML = "";
            select.appendChild(fragment);

            // Intentar preseleccionar el valor guardado; si no existe, seleccionar CRI si está
            if ([...select.options].some(o => o.value === nacionalidadGuardada)) {
                select.value = nacionalidadGuardada;
            } else if ([...select.options].some(o => o.value === "CRI")) {
                select.value = "CRI";
            } else {
                // si no hay CRI, dejar la primera opción seleccionada
                select.selectedIndex = 0;
            }
        })
        .catch(err => {
            console.error("Error cargando países:", err);
            // Fallback: mostrar Costa Rica y dejar opción vacía si falla
            select.innerHTML = `
        <option value="CRI">Costa Rica</option>
        <option value="">No se pudieron cargar los países</option>
      `;
            select.value = "CRI";
        });
});*/

document.addEventListener("DOMContentLoaded", () => {
  const select = document.getElementById("nacionalidad");

    // Nacionalidad guardada o CRI por defecto
    const nacionalidadGuardada = localStorage.getItem("nacionalidad") || "CRI";

    // Mostrar mensaje mientras se cargan
    select.innerHTML = '<option value="">Cargando países...</option>';

    // Endpoint correcto (fields obligatorios)
    const url = "https://restcountries.com/v3.1/all?fields=cca3,translations";

    fetch(url)
    .then(res => res.json())
    .then(paises => {

        // Limpiar select
        select.innerHTML = "";

      // Ordenar por nombre en español
        paises.sort((a, b) => {
            const n1 = a.translations?.spa?.common || "";
            const n2 = b.translations?.spa?.common || "";
            return n1.localeCompare(n2, "es");
        });

      // Crear cada opción
    paises.forEach(pais => {
        const codigo = pais.cca3;
        const nombre = pais.translations?.spa?.common;

    // Validar datos
    if (!codigo || !nombre) return;

    const option = document.createElement("option");
    option.value = codigo;    // value = cca3
    option.textContent = nombre; // texto visible = nombre en español

    select.appendChild(option);
    });

    // Seleccionar guardado o CRI
    if ([...select.options].some(o => o.value === nacionalidadGuardada)) {
        select.value = nacionalidadGuardada;
    } else {
        select.value = "CRI";
    }
})
.catch(error => {
    console.error("Error cargando países:", error);

    // Fallback seguro
        select.innerHTML = `<option value="CRI">Costa Rica</option>`;
    });
});





