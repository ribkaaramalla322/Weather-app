function getWeather() {
    let city = document.getElementById("cityInput").value;

    // STEP-1: Convert city name → latitude, longitude
    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`)
        .then(response => response.json())
        .then(locationData => {
            if (!locationData.results || locationData.results.length === 0) {
                document.getElementById("city").innerText = "City not found!";
                document.getElementById("temp").innerText = "";
                document.getElementById("desc").innerText = "";
                return;
            }

            let lat = locationData.results[0].latitude;
            let lon = locationData.results[0].longitude;

            // STEP-2: Get weather using coordinates
            fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`)
                .then(response => response.json())
                .then(weatherData => {
                    document.getElementById("city").innerText = locationData.results[0].name;
                    document.getElementById("temp").innerText =
                        `🌡️ Temperature: ${weatherData.current_weather.temperature}°C`;
                    document.getElementById("desc").innerText =
                        `💨 Windspeed: ${weatherData.current_weather.windspeed} km/h`;
                });
        })
        .catch(error => {
            document.getElementById("city").innerText = "Error!";
            document.getElementById("temp").innerText = "";
            document.getElementById("desc").innerText = "";
        });
}
