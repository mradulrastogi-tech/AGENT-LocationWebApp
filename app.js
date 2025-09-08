function showMap() {
  var lat = document.getElementById('latitude').value;
  var lon = document.getElementById('longitude').value;

  if (lat && lon) {
    var map = L.map('map').setView([lat, lon], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    L.marker([lat, lon]).addTo(map)
      .bindPopup('Coordinates: ' + lat + ', ' + lon)
      .openPopup();
  } else {
    alert('Please enter both latitude and longitude.');
  }
}