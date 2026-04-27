const apiKey = "2f0837aa90bf82289a760e6b3b623192";

function getWeather() {
  const city = document.getElementById("cityInput").value;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      document.getElementById("city").textContent = data.name;
      document.getElementById("temp").innerText = data.main.temp + "°C";

      // FIXED: correct weather description
      document.getElementById("desc").textContent =
        data.weather[0].description;

      document.getElementById("humidity").textContent =
        data.main.humidity + "%";

      // FIXED: correct wind speed
      document.getElementById("wind").textContent =
        data.wind.speed + " km/h";

      const iconCode = data.weather[0].icon;
      document.getElementById("icon").src =
        `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    })
    .catch(() => alert("City not found"));
}