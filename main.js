const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherCard = document.getElementById("weatherCard");
const errorMsg = document.getElementById("errorMsg");

async function fetchWeather(city) {
    try {
        const response = await fetch(`/api/weather?city=${city}`);
        if (!response.ok) throw new Error();

        const data = await response.json();
        
        document.getElementById("cityName").innerText = data.name;
        document.getElementById("temp").innerText = Math.round(data.main.temp) + "°C";
        document.getElementById("description").innerText = data.weather[0].description;
        document.getElementById("humidity").innerText = data.main.humidity + "%";
        document.getElementById("wind").innerText = data.wind.speed + " km/h";
        document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

        weatherCard.classList.remove("d-none");
        errorMsg.classList.add("d-none");
    } catch (err) {
        errorMsg.classList.remove("d-none");
        weatherCard.classList.add("d-none");
    }
}

searchBtn.addEventListener("click", () => fetchWeather(cityInput.value.trim()));
cityInput.addEventListener("keypress", (e) => { if(e.key === "Enter") fetchWeather(cityInput.value.trim()); });
document.getElementById("closeBtn").addEventListener("click", () => weatherCard.classList.add("d-none"));