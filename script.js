const apiKey = "YOUR_API_KEY";

const button = document.getElementById("searchBtn");
const resultDiv = document.getElementById("weatherResult");

button.addEventListener("click", () => {

    const city = document.getElementById("cityInput").value;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(response => response.json())
    .then(data => {

        const temperature = data.main.temp;
        const description = data.weather[0].description;

        resultDiv.innerHTML = `
            <h2>${city}</h2>
            <p>Temperature: ${temperature} °C</p>
            <p>Weather: ${description}</p>
        `;
    })
    .catch(error => {
        resultDiv.innerHTML = "Error fetching weather data.";
        console.error(error);
    });

});