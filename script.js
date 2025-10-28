document.getElementById('searchBtn').addEventListener('click', getWeather);

async function getWeather() {
  const city = document.getElementById('cityInput').value.trim();
  const resultBox = document.getElementById('weatherResult');
  const errorMsg = document.getElementById('errorMsg');

  if (!city) {
    errorMsg.textContent = "Please enter a city name.";
    errorMsg.classList.remove('hidden');
    resultBox.classList.add('hidden');
    return;
  }

  // Convert city → latitude & longitude using Open-Meteo Geocoding API
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}`;
  
  try {
    const geoResponse = await fetch(geoUrl);
    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      errorMsg.textContent = "City not found!";
      errorMsg.classList.remove('hidden');
      resultBox.classList.add('hidden');
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // Now get weather info
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
    const weatherResponse = await fetch(weatherUrl);
    const weatherData = await weatherResponse.json();

    const weather = weatherData.current_weather;

    document.getElementById('cityName').textContent = `${name}, ${country}`;
    document.getElementById('temperature').textContent = `🌡️ Temperature: ${weather.temperature}°C`;
    document.getElementById('condition').textContent = `💨 Wind Speed: ${weather.windspeed} km/h`;
    document.getElementById('wind').textContent = `🧭 Wind Direction: ${weather.winddirection}°`;
    document.getElementById('humidity').textContent = `⏱️ Time: ${weather.time}`;

    resultBox.classList.remove('hidden');
    errorMsg.classList.add('hidden');
  } catch (error) {
    errorMsg.textContent = "Error fetching weather data!";
    errorMsg.classList.remove('hidden');
    resultBox.classList.add('hidden');
  }
}
