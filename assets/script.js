(() => {
  const { defaultPosition, tileAttribution, tileUrlDark, tileUrlLight } =
    window.LeafletDemo;
  const map = L.map("map").setView(defaultPosition, 14);
  const themeToggle = document.getElementById("theme-toggle");

  let theme = localStorage.getItem("theme") === "dark" ? "dark" : "light";
  let marker = null;
  let tileLayer;

  function applyTheme() {
    document.documentElement.classList.toggle("dark", theme === "dark");
    themeToggle.textContent = theme === "light" ? "🌙 Dark" : "☀️ Light";

    const tileUrl = theme === "light" ? tileUrlLight : tileUrlDark;
    if (tileLayer) {
      tileLayer.setUrl(tileUrl);
    } else {
      tileLayer = L.tileLayer(tileUrl, { attribution: tileAttribution }).addTo(
        map,
      );
    }

    localStorage.setItem("theme", theme);
  }

  function clearMarker() {
    if (marker) {
      map.removeLayer(marker);
      marker = null;
    }
  }

  map.on("click", (event) => {
    const { lat, lng } = event.latlng;
    const popupContent =
      `<strong>Pinned Location 📍</strong><br>` +
      `Lat: ${lat.toFixed(6)}<br>Lng: ${lng.toFixed(6)}`;

    if (marker) {
      marker.setLatLng(event.latlng).setPopupContent(popupContent);
    } else {
      marker = L.marker(event.latlng)
        .addTo(map)
        .bindPopup(popupContent);
    }
  });

  map.on("contextmenu", clearMarker);
  themeToggle.addEventListener("click", () => {
    theme = theme === "light" ? "dark" : "light";
    applyTheme();
  });

  applyTheme();
  window.setTimeout(() => map.invalidateSize(), 100);
})();