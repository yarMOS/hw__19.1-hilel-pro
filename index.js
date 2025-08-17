'use strict';

const API_KEY = "ea7bf256c5d41c7c2d9f3feac76d3f66";
    const CITY = "Киев";

    async function getWeather() {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${CITY}&appid=${API_KEY}&units=metric&lang=ua`;
      const weatherDiv = document.getElementById("weather");

      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error("Помилка запиту");
        }
        const data = await response.json();

        const temp = Math.round(data.main.temp);
        const description = data.weather[0].description;
        const icon = data.weather[0].icon;

        weatherDiv.innerHTML = `
          <h2>${data.name}</h2>
          <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="Погода">
          <p><strong>${temp}°C</strong></p>
          <p>${description}</p>
        `;
      } catch (error) {
        weatherDiv.innerHTML = "Не вдалося завантажити погоду 😢";
        console.error(error);
      }
    }

    getWeather();