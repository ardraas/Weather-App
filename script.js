const form = document.getElementById("search-form");
const input = document.getElementById("city-input");
const message = document.getElementById("message");
const currentSection = document.getElementById("current");
const forecastSection = document.getElementById("forecast");

// Weather code -> [description, emoji]
function getWeatherInfo(code) {
  if (code === 0) return ["Clear sky", "☀️"];
  if (code === 1) return ["Mainly clear", "🌤️"];
  if (code === 2) return ["Partly cloudy", "⛅"];
  if (code === 3) return ["Overcast", "☁️"];
  if (code === 45 || code === 48) return ["Fog", "🌫️"];
  if (code >= 51 && code <= 57) return ["Drizzle", "🌦️"];
  if (code >= 61 && code <= 67) return ["Rain", "🌧️"];
  if (code >= 71 && code <= 77) return ["Snow", "❄️"];
  if (code >= 80 && code <= 82) return ["Rain showers", "🌧️"];
  if (code >= 95) return ["Thunderstorm", "⛈️"];
  return ["Unknown", "❓"];
}

function showMessage(text) {
  message.textContent = text;
}

async function getWeather(city) {
  showMessage("Loading...");
  currentSection.classList.add("hidden");
  forecastSection.classList.add("hidden");

  try {
    // 1. City name -> coordinates
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
    const geoRes = await fetch(geoUrl);
    const geoData = await geoRes.json();

    if (!geoData.results) {
      showMessage("City not found. Try another name.");
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // 2. Coordinates -> weather
    const weatherUrl =
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
      `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min` +
      `&timezone=auto&forecast_days=5`;

    const weatherRes = await fetch(weatherUrl);
    const data = await weatherRes.json();

    showCurrent(data.current, `${name}, ${country}`);
    showForecast(data.daily);
    showMessage("");
  } catch (error) {
    showMessage("Something went wrong. Check your internet and try again.");
    console.error(error);
  }
}

function showCurrent(current, place) {
  const [desc, emoji] = getWeatherInfo(current.weather_code);

  document.getElementById("city-name").textContent = place;
  document.getElementById("icon").textContent = emoji;
  document.getElementById("temp").textContent = `${Math.round(current.temperature_2m)}°C`;
  document.getElementById("desc").textContent = desc;
  document.getElementById("humidity").textContent = `${current.relative_humidity_2m}%`;
  document.getElementById("wind").textContent = `${current.wind_speed_10m} km/h`;

  currentSection.classList.remove("hidden");
}

function showForecast(daily) {
  forecastSection.innerHTML = "";

  daily.time.forEach((date, i) => {
    const [, emoji] = getWeatherInfo(daily.weather_code[i]);
    const dayName = new Date(date + "T00:00:00").toLocaleDateString("en-US", { weekday: "short" });
    const max = Math.round(daily.temperature_2m_max[i]);
    const min = Math.round(daily.temperature_2m_min[i]);

    forecastSection.innerHTML += `
      <div class="day">
        <div>${dayName}</div>
        <div class="emoji">${emoji}</div>
        <div>${max}° / ${min}°</div>
      </div>`;
  });

  forecastSection.classList.remove("hidden");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = input.value.trim();
  if (city) getWeather(city);
});