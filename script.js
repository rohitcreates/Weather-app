const API_KEY = "2f9f9941c2e8a3c2fbc791f51572ce28";
const API_URL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const cityInput = document.querySelector("#city-input");
const searchBtn = document.querySelector("#search-btn");

const weatherBox = document.querySelector(".weather");
const temp = document.querySelector("#temp");
const cityName = document.querySelector("#city-name");
const humidity = document.querySelector("#humidity");
const wind = document.querySelector("#wind");
const errorMsg = document.querySelector("#error-msg");
const weatherIcon = document.querySelector("#weather-icon");


async function getWeather(city) {
    const response = await fetch(API_URL + city + `&appid=${API_KEY}`);

    if (response.status === 404) {
        errorMsg.classList.remove("hide");
        weatherBox.classList.add("hide");
    } else {
        let data = await response.json();

        errorMsg.classList.add("hide");
        weatherBox.classList.remove("hide");

        temp.innerText = Math.round(data.main.temp) + "°C";
        cityName.innerText = data.name;
        humidity.innerText = `Humidity: ${data.main.humidity}%`;
        wind.innerText = `Wind: ${data.wind.speed} km/h`;

        let weather = data.weather[0].main;

        if (weather === "Clear") weatherIcon.src = "images/clear.png";
        else if (weather === "Clouds") weatherIcon.src = "images/clouds.png";
        else if (weather === "Rain") weatherIcon.src = "images/rain.png";
        else if (weather === "Mist") weatherIcon.src = "images/mist.png";
        else if (weather === "Snow") weatherIcon.src = "images/snow.png";
    }
}

searchBtn.addEventListener("click", () => {
    getWeather(cityInput.value);
});


const themeToggle = document.querySelector("#theme-toggle");


if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️ Light Mode";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️ Light Mode";
        localStorage.setItem("theme", "dark");
    } else {
        themeToggle.textContent = "🌙 Dark Mode";
        localStorage.setItem("theme", "light");
    }
});
