document.addEventListener("DOMContentLoaded", function () {
    // 1. Initialize the map and focus on Tomas Saco St, Macasandig coordinates
    // Latitude: 8.4712, Longitude: 124.6496, Zoom level: 16
    var map = L.map('map').setView([8.4712, 124.6496], 16);

    // 2. Load and display OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // 3. Add a marker pin directly over the Barangay zone
    var marker = L.marker([8.4712, 124.6496]).addTo(map);

    // 4. Attach an information popup window when clicked
    marker.bindPopup("<b>Barangay Macasandig</b><br>Tomas Saco St, Cagayan de Oro City").openPopup();
});