<h1 align="center">🌤️ Weather App</h1>

<p align="center">
  A simple weather app that shows current conditions and a 5-day forecast for any city.
</p>

<p align="center">
  <a href="https://ardraas.github.io/Weather-App/"><b>🔗 Live Demo</b></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white"/>
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black"/>
  <img src="https://img.shields.io/badge/Open--Meteo-API-blue?style=flat-square"/>
</p>

<p align="center">
  <img width="800" alt="Weather App Screenshot" src="https://github.com/user-attachments/assets/02a2973f-fd16-4077-83bf-0c56800b5d73" />
</p>

## ✨ Features
- Search any city worldwide
- Current temperature, humidity and wind speed
- 5-day forecast with weather icons
- Error handling for unknown cities and network issues
- Responsive layout for mobile and desktop
- Glassmorphism-style UI with animated gradient background

## ⚙️ How It Works
1. The city name is sent to the Open-Meteo **Geocoding API**, which returns its latitude and longitude.
2. Those coordinates are sent to the Open-Meteo **Forecast API**, which returns current weather and a 5-day forecast.
3. JavaScript (`fetch` with `async/await`) reads the response and updates the page.

No API key is required.

## 📁 Project Structure
Weather-App/
├── index.html # Page structure
├── style.css # Styling and animations
├── script.js # API calls and page updates
└── README.md


## 🚀 Run Locally
```bash
git clone https://github.com/ardraas/Weather-App.git
cd Weather-App
```
Then open `index.html` in your browser (or use the VS Code Live Server extension).

## 🔮 Future Improvements
- °C / °F toggle
- "Use my location" button
- Background that changes with the weather
- Hourly forecast

## 👩‍💻 Author
**Ardra A S**
- GitHub: [@ardraas](https://github.com/ardraas)
- LinkedIn: [ardra-a-s](https://www.linkedin.com/in/ardra-a-s)
