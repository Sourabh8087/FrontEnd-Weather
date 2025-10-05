import { useState } from "react";
import "./App.css";
import Forecast from "./components/Forecast.jsx";

function App() {
  const [city, setCity] = useState("");
  const [forecastDays, setForecastDays] = useState([]);
  const [error, setError] = useState("");

  const apiKey = process.env.REACT_APP_OPENWEATHER_KEY;

  const fetchWeather = async () => {
    if (!city) {
      setError("Please enter a city name");
      return;
    }
    setError("");
    setForecastDays([]);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
      );
      const data = await response.json();

      if (data.cod !== "200") {
        setError(data.message);
        return;
      }

      // Filter one forecast per day (12:00 PM)
      const daily = data.list.filter((item) =>
        item.dt_txt.includes("12:00:00")
      );

      // Map all needed details
      const days = daily.map((item) => ({
        date: item.dt_txt,
        temp: Math.round(item.main.temp),
        weather: item.weather[0].main,
        description: item.weather[0].description,
        icon: item.weather[0].icon,
        humidity: item.main.humidity,
        wind: item.wind.speed
      }));

      setForecastDays(days);
    } catch (err) {
      console.error(err);
      setError("Unable to fetch weather data");
    }
  };

  return (
    <div className="app">
      <div className="overlay">
        <div className="weather-container">
          <h1 className="title">Weather App</h1>

          <div className="search-bar">
            <input
              type="text"
              placeholder="Enter city name"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
            <button onClick={fetchWeather}>Search</button>
          </div>

          {error && <p className="error">{error}</p>}

          {forecastDays.length > 0 && <Forecast days={forecastDays} />}
        </div>
      </div>
    </div>
  );
}

export default App;
