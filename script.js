const API = "https://proyecto1-web-backend.onrender.com/series";

const lista = document.getElementById("lista");
const form = document.getElementById("form");
let editandoId = null;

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

    const data = {
        nombre: document.getElementById("nombre").value,
        genero: document.getElementById("genero").value,
        capitulos: parseInt(document.getElementById("capitulos").value) || 0,
        portada: document.getElementById("portada").value,
        rating: parseInt(document.getElementById("rating").value) || 0
    };

    if (editandoId) {
        // ✏️ EDITAR
        await fetch(`${API}/${editandoId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        editandoId = null;
    } else {
        // ➕ CREAR
        await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });
    }

    form.reset();
    cargarSeries();
});


function editar(id) {
    const serie = Array.from(document.querySelectorAll(".card"))
        .map((card, i) => {
            return {
                id: id
            };
        });

    // buscar desde backend otra vez
    fetch(`${API}/${id}`)
        .then(res => res.json())
        .then(s => {
            document.getElementById("nombre").value = s.nombre;
            document.getElementById("genero").value = s.genero;
            document.getElementById("capitulos").value = s.capitulos;
            document.getElementById("portada").value = s.portada;
            document.getElementById("rating").value = s.rating;

            editandoId = id;
        });
}


cargarSeries();