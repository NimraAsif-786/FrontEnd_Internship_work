const API_KEY = "7bd9b099cfe31f9f2f8a17e98610a4f5"; // Replace with your key
const weatherDiv = document.getElementById("weather");
const loadingDiv = document.getElementById("loading");
const cityNameEl = document.getElementById("cityName");
const tempEl = document.getElementById("temperature");
const descEl = document.getElementById("description");
const iconEl = document.getElementById("weatherIcon");
const forecastDiv = document.getElementById("forecast");

// Fetch Current Weather
async function getWeather(city) {
  try {
    loadingDiv.classList.remove("hidden");
    weatherDiv.classList.add("hidden");

   
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    );

    if (!res.ok) throw new Error("City not found");
    const data = await res.json();

    displayCurrentWeather(data);
    await getForecast(city);    

    loadingDiv.classList.add("hidden");
    weatherDiv.classList.remove("hidden");
  } catch (err) {
    loadingDiv.textContent = err.message;
    loadingDiv.style.color = "crimson";
  }
}


// Display Current Weather
function displayCurrentWeather(data) {
  cityNameEl.textContent = `${data.name}, ${data.sys.country}`;
  tempEl.textContent = `${Math.round(data.main.temp)}°C`;
  descEl.textContent = data.weather[0].description;
  iconEl.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
}

// Fetch 3-Day Forecast
async function getForecast(city) {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
  );
  const data = await res.json();

  forecastDiv.innerHTML = "";
  // Get forecast for next 3 days at 12:00
  const daily = {};
  data.list.forEach((entry) => {
    const date = entry.dt_txt.split(" ")[0];
    if (!daily[date] && entry.dt_txt.includes("12:00:00")) {
      daily[date] = entry;
    }
  });

  Object.keys(daily).slice(0, 3).forEach((date) => {
    const f = daily[date];
    const div = document.createElement("div");
    div.classList.add("forecast-day");
    div.innerHTML = `
      <p>${new Date(date).toLocaleDateString(undefined, { weekday: 'short' })}</p>
      <img src="https://openweathermap.org/img/wn/${f.weather[0].icon}.png" alt="">
      <p>${Math.round(f.main.temp)}°C</p>
    `;
    forecastDiv.appendChild(div);
  });
}

// Search button
document.getElementById("searchBtn").addEventListener("click", () => {
  const city = document.getElementById("cityInput").value.trim();
    if (city) {
    getWeather(`${city},pk`);  // add country code for reliable results
    }
});

// Current Location Support
window.onload = () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();
      displayCurrentWeather(data);
      await getForecast(data.name);
      loadingDiv.classList.add("hidden");
      weatherDiv.classList.remove("hidden");
    });
  }
};
