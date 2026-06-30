

  // limites aproximados do Brasil
  const brasilBounds = [
    [-34.0, -74.0], // sudoeste
    [6.0, -32.0]   // nordeste
  ];

  // cria mapa
  const map = L.map('map', {

    maxBounds: brasilBounds,
    maxBoundsViscosity: 0.1,
    minZoom: 4,
    maxZoom: 12

  }).setView([-14.2350, -51.9253], 4);

  // tiles
  L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
      attribution: '© OpenStreetMap'
    }
  ).addTo(map);

