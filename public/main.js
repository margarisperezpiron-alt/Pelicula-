const contenedor = document.getElementById('contenedorPelis');
const buscador = document.getElementById('inputBusqueda');
const statusBadge = document.getElementById('status');

async function cargarSeries(url) {
    try {
        statusBadge.className = "badge bg-warning text-dark rounded-pill px-3 mt-2";
        statusBadge.innerText = "BUSCANDO...";
        
        const res = await fetch(url);
        const data = await res.json();
        
        // Si es búsqueda, viene como [{show: {}}, ...], si es index viene directo [{...}]
        const series = data[0]?.show ? data.map(i => i.show) : data;
        renderizar(series.slice(0, 12));
        
        statusBadge.className = "badge bg-success rounded-pill px-3 mt-2";
        statusBadge.innerText = "CONECTADO";
    } catch (e) {
        statusBadge.className = "badge bg-danger rounded-pill px-3 mt-2";
        statusBadge.innerText = "ERROR API";
    }
}

function renderizar(lista) {
    contenedor.innerHTML = lista.map(serie => `
        <div class="col">
            <div class="movie-card">
                <div class="img-container">
                    <img src="${serie.image?.medium || 'https://via.placeholder.com/210x295?text=Sin+Imagen'}" alt="${serie.name}">
                    <div class="badge-rating">${serie.rating?.average || '7.0'}</div>
                </div>
                <div class="movie-info">
                    <div class="movie-title text-truncate">${serie.name}</div>
                    <div class="movie-summary">${serie.summary ? serie.summary.replace(/<[^>]*>?/gm, '') : 'Sin descripción.'}</div>
                </div>
            </div>
        </div>
    `).join('');
}

buscador.addEventListener('input', (e) => {
    const val = e.target.value;
    if(val.length > 2) cargarSeries(`https://api.tvmaze.com/search/shows?q=${val}`);
    if(val === "") cargarSeries('https://api.tvmaze.com/shows');
});

// Inicio
cargarSeries('https://api.tvmaze.com/shows');