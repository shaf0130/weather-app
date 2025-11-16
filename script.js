function getweather() {
    let city = document.getElementById("city").value;

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    let apikey = "87204b541ab5e757bd78f6e37a778cef"; // your API key

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${apikey}&units=metric`;

    fetch(url)
        .then(response => response.json())
        .then(data => {

            if (data.cod === "404") {
                document.getElementById("weather-result").innerHTML =
                    "<h3>City not found</h3>";
                return;
            }

            let weatherHTML = `
                <h3>${data.name}, ${data.sys.country}</h3>
                <p>Temperature: ${data.main.temp}°C</p>
                <p>Weather: ${data.weather[0].main} - ${data.weather[0].description}</p>
                <p>Humidity: ${data.main.humidity}%</p>
                <p>Wind Speed: ${data.wind.speed} m/s</p>
            `;

            document.getElementById("weather-result").innerHTML = weatherHTML;
        })
        .catch(error => {
            console.log("Error fetching weather data", error);
        });
}

