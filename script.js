const API = "http://localhost:8080/series";

const lista = document.getElementById("lista");
const form = document.getElementById("form");


async function cargarSeries() {
    const res = await fetch(API);
    const data = await res.json();

    lista.innerHTML = "";

    data.forEach(s => {
        lista.innerHTML += `
      <div class="card">
        <h3>${s.nombre}</h3>
        <p>${s.genero}</p>
        <p>Capítulos: ${s.capitulos}</p>

        <p class="rating">⭐ ${s.rating || 0}/10</p>

        ${s.portada ? `<img src="${s.portada}" alt="img">` : ""}

        <div class="botones">
          <button onclick="editar(${s.id})">Editar</button>
          <button onclick="eliminar(${s.id})">Eliminar</button>
        </div>
      </div>
    `;
    });
}


form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nueva = {
        nombre: document.getElementById("nombre").value,
        genero: document.getElementById("genero").value,
        capitulos: parseInt(document.getElementById("capitulos").value) || 0,
        portada: document.getElementById("portada").value,
        rating: parseInt(document.getElementById("rating").value) || 0
    };

    await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(nueva)
    });

    form.reset();
    cargarSeries();
});

async function eliminar(id) {
    if (!confirm("¿Seguro que quieres eliminar esta serie?")) return;

    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    cargarSeries();
}


async function editar(id) {
    const nombre = prompt("Nuevo nombre:");
    if (!nombre) return;

    const genero = prompt("Nuevo género:");
    const capitulos = prompt("Capítulos:");
    const portada = prompt("URL imagen:");
    const rating = prompt("Rating (1-10):");

    await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nombre,
            genero,
            capitulos: parseInt(capitulos) || 0,
            portada,
            rating: parseInt(rating) || 0
        })
    });

    cargarSeries();
}


cargarSeries();