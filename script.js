const apiKey = "62b7ac446e4619fafa106cc7edd96792";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
  const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

  if (response.status === 404) {
    alert("City not found!");
    return;
  }

  const data = await response.json();
  updateBackground(data.weather[0].main);

  document.querySelector(".city").innerHTML = data.name;
  document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
  document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
  document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

  // Set Weather Icon
  if (data.weather[0].main === "Clouds") {
    weatherIcon.src = "images/clouds.png";
  } else if (data.weather[0].main === "Clear") {
    weatherIcon.src = "images/clear.png";
  } else if (data.weather[0].main === "Rain") {
    weatherIcon.src = "images/rain.png";
  } else if (data.weather[0].main === "Drizzle") {
    weatherIcon.src = "images/drizzle.png";
  } else if (data.weather[0].main === "Mist") {
    weatherIcon.src = "images/mist.png";
  }
}

searchBtn.addEventListener("click", () => {
  checkWeather(searchBox.value);
});
function updateBackground(weather) {
  const card = document.getElementById("weatherCard");

  card.classList.remove(
    "clear-bg",
    "clouds-bg",
    "rain-bg",
    "snow-bg",
    "mist-bg"
  );

  weather = weather.toLowerCase();

  if (weather.includes("clear")) {
    card.classList.add("clear-bg");
  } else if (weather.includes("cloud")) {
    card.classList.add("clouds-bg");
  } else if (weather.includes("rain") || weather.includes("drizzle")) {
    card.classList.add("rain-bg");
  } else if (weather.includes("snow")) {
    card.classList.add("snow-bg");
  } else if (
    weather.includes("mist") ||
    weather.includes("haze") ||
    weather.includes("fog")
  ) {
    card.classList.add("mist-bg");
  }
}
