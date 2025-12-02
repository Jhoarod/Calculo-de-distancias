var mymap = L.map('mapa').setView([4.612639, -74.0705], 6);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '© OpenStreetMap contributors'
}).addTo(mymap);

// Coordenadas de los casos
const casos = [
    { lat: 4.6369566546922485, lon: -74.08344303563474, label: "Punto 1" },
    { lat: 4.698387290122269, lon: -74.08913229761984, label: "Punto 2" },
    { lat: 2.4930822620498403, lon: -76.56469927139997, label: "Punto 3" },
    { lat: 4.553288632232513, lon: -75.65871130171998, label: "Punto 4" },
    { lat: 7.141088134111742, lon: -73.11869057856512, label: "Punto 5" },
    { lat: 42.35927858183055, lon: -71.09328053009632, label: "Punto 6" }
];

// Agregar marcadores
casos.forEach(caso => {
    L.marker([caso.lat, caso.lon]).addTo(mymap)
        .bindPopup(`<b>${caso.label}</b><br>Lat: ${caso.lat}, Lon: ${caso.lon}`);
});

// Obtener distancias desde el servidor
fetch('/calcular-distancias')
    .then(response => response.json())
    .then(distancias => {
        const lista = document.getElementById('distancias');
        distancias.forEach((dist, index) => {
            const item = document.createElement('li');
            item.textContent = `Distancia ${index + 1}: ${dist.toFixed(2)} km`;
            lista.appendChild(item);
        });
    })
    .catch(error => console.error('Error al obtener distancias:', error));
