import React, { useRef, useState } from "react";
import "./Weather.css";
import search_icon from "../assets/search.png";
import clear_icon from "../assets/clear.png";
import cloud_icon from "../assets/cloud.png";
import drizzle_icon from "../assets/drizzle.png";
import rain_icon from "../assets/rain.png";
import snow_icon from "../assets/snow.png";
import wind_icon from "../assets/wind.png";
import humidity_icon from "../assets/humidity.png";

const Weather = () => {
  const inputRef = useRef();

  const [weatherData, setWeatherData] = useState(false);
  const [apiKey, setApiKey] = useState(
    () => localStorage.getItem("openweather_api_key") || ""
  );
  const [keyInput, setKeyInput] = useState("");

  const saveKey = (event) => {
    event.preventDefault();
    const key = keyInput.trim();
    if (!key) return;
    localStorage.setItem("openweather_api_key", key);
    setApiKey(key);
    setKeyInput("");
  };

  const removeKey = () => {
    localStorage.removeItem("openweather_api_key");
    setApiKey("");
    setWeatherData(false);
  };

  const allIcons = {
    "01d": clear_icon,
    "01n": clear_icon,
    "02d": cloud_icon,
    "02n": cloud_icon,
    "04d": drizzle_icon,
    "04n": drizzle_icon,
    "10d": rain_icon,
    "10n": rain_icon,
    "13d": snow_icon,
    "13n": snow_icon,
  };

  const search = async (city) => {
    if (!city.trim()) {
      alert("Enter City Name");
      return;
    }

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city
      )}&units=metric&appid=${encodeURIComponent(apiKey)}`;
      const response = await fetch(url);
      const data = await response.json();

      if (response.status === 401) {
        alert(
          "OpenWeather didn't accept this API key. Check it, or wait a while if it's new."
        );
        return;
      }

      if (!response.ok) {
        alert(data.message);
        return;
      }

      const icon = allIcons[data.weather[0].icon] || clear_icon;
      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: Math.round(data.wind.speed * 3.6), // m/s to km/h
        temperature: Math.floor(data.main.temp),
        location: data.name,
        Icon: icon,
      });
    } catch (error) {
      console.log(error);
      setWeatherData(false);
    }
  };

  

  if (!apiKey) {
    return (
      <>
        <div className="weather">
          <form className="key-form" onSubmit={saveKey}>
            <label htmlFor="api-key">Enter your OpenWeather API key</label>
            <input
              id="api-key"
              type="password"
              autoComplete="off"
              placeholder="API key"
              value={keyInput}
              onChange={(event) => setKeyInput(event.target.value)}
            />
            <button type="submit">Save key</button>
            <p>
              Your key is saved only in this browser and sent only to
              OpenWeather.
            </p>
          </form>
        </div>
        <aside className="key-help">
          <h2>Where do I get a key?</h2>
          <ol>
            <li>
              <a
                href="https://home.openweathermap.org/users/sign_up"
                target="_blank"
                rel="noreferrer"
              >
                Create a free OpenWeather account
              </a>{" "}
              and confirm your email.
            </li>
            <li>
              Open the{" "}
              <a
                href="https://home.openweathermap.org/api_keys"
                target="_blank"
                rel="noreferrer"
              >
                API keys page
              </a>
              .
            </li>
            <li>Copy your key and paste it in the box.</li>
          </ol>
          <p>A new key can take a couple of hours to start working.</p>
        </aside>
      </>
    );
  }

  return (
    <div className="weather">
      <div className="search-bar">
        <input ref={inputRef} type="text" placeholder="Search" />
        <img
          src={search_icon}
          alt=""
          onClick={() => search(inputRef.current.value)}
        />
      </div>
      {weatherData ? (
        <>
          <img src={weatherData.Icon} alt="" className="weather-icon" />
          <p className="temperature">{weatherData.temperature}°c</p>
          <p className="location">{weatherData.location}</p>
          <div className="weather-data">
            <div className="col">
              <img src={humidity_icon} alt="" />
              <div>
                <p>{weatherData.humidity} %</p>
                <span>Humidity</span>
              </div>
            </div>
            <div className="col">
              <img src={wind_icon} alt="" />
              <div>
                <p>{weatherData.windSpeed} km/h</p>
                <span>Wind Speed</span>
              </div>
            </div>
          </div>
        </>
      ) : (
        <></>
      )}
      <button type="button" className="remove-key" onClick={removeKey}>
        Remove API key
      </button>
    </div>
  );
};

export default Weather;
