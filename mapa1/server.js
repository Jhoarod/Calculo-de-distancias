const express = require('express');
const path = require('path');
const cors = require('cors');
const haversine = require('./public/haversine');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

// Endpoint para calcular distancias
app.get('/calcular-distancias', (req, res) => {
    const casos = [
        { lat1: 4.6369566546922485, lon1: -74.08344303563474, lat2: 4.698387290122269, lon2: -74.08913229761984 },
        { lat1: 2.4930822620498403, lon1: -76.56469927139997, lat2: 4.553288632232513, lon2: -75.65871130171998 },
        { lat1: 7.141088134111742, lon1: -73.11869057856512, lat2: 42.35927858183055, lon2: -71.09328053009632 }
    ];

    const distancias = casos.map(({ lat1, lon1, lat2, lon2 }) => haversine(lat1, lon1, lat2, lon2));
    res.json(distancias);
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
