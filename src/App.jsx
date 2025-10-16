import React, { useState } from "react";
import axios from "axios";
import "./App.css"; // or your custom CSS path

function App() {
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);
    const [error, setError] = useState("");

    const getWeather = async () => {
        const apiKey = "85f96737d732e593adc33abd31ff2ad6"; // Replace with your own OpenWeatherMap API key

        if (!city) {
            setError("Please enter a city name!");
            return;
        }

        try {
            const response = await axios.get(
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
            );
            setWeather(response.data);
            setError("");
        } catch (err) {
            setError("City not found. Try again!");
            setWeather(null);
        }
    };

    return (
        <div className="center-container">
            <h1>🌤 Weather App</h1>

            <input
                type="text"
                placeholder="Enter city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                style={{ marginBottom: "10px", padding: "8px" }}
            />

            <button onClick={getWeather} style={{ padding: "8px 16px" }}>
                Get Weather
            </button>

            {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

            {weather && (
                <div style={{ marginTop: "20px", textAlign: "center" }}>
                    <h2>{weather.name}</h2>
                    <p>Temperature: {weather.main.temp} °C</p>
                    <p>Humidity: {weather.main.humidity}%</p>
                    <p>Condition: {weather.weather[0].description}</p>
                </div>
            )}
        </div>
    );
}

export default App;
