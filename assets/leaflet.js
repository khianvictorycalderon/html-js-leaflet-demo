(() => {
  const configuredApiKey =
    typeof LEAFLET_API_KEY === "string" ? LEAFLET_API_KEY.trim() : "";
  const enteredApiKey = window.prompt(
    "Enter a new API key. Select Cancel to use the key from assets/env.config.js.",
  );
  const apiKey =
    enteredApiKey === null ? configuredApiKey : enteredApiKey.trim();
  const keyQuery = apiKey ? `?key=${encodeURIComponent(apiKey)}` : "";
  const imageBase =
    "https://unpkg.com/leaflet@1.9.4/dist/images/";

  delete L.Icon.Default.prototype._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: `${imageBase}marker-icon-2x.png`,
    iconUrl: `${imageBase}marker-icon.png`,
    shadowUrl: `${imageBase}marker-shadow.png`,
  });

  window.LeafletDemo = Object.freeze({
    defaultPosition: [13.9411, 121.6236],
    tileAttribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    tileUrlLight: `https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png${keyQuery}`,
    tileUrlDark: `https://{s}.basemaps.cartocdn.com/rastertiles/dark_all/{z}/{x}/{y}{r}.png${keyQuery}`,
  });
})();