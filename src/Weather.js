import React, { useState } from "react";
import axios from "axios";

export default function Weather() {
  const [city, setCity] = useState();
  const [weather, setWeather] = useState();

  const handleCityChange = (event) => {
    setCity(event.target.value);
  };

  const fetchWeather = async () => {
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${'044832b780334d221438df66ae5a2c82'}`,
      )
    //   console.log(response);
    setWeather(response)
    } catch (error) {
    console.log(error.response?.data);
    console.log(error.message);
    }
  };

  const handleClick = () => {
    fetchWeather();
  };
  return (
    <div className="weather-container">
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={handleCityChange}
      />
      <br></br>
      <button onClick={handleClick}>Get Weather</button>
      {weather && (<>
        <div className="weather-info">
            <h3>{weather.data.name}</h3>
            <p>Temp is : {weather.data.main.temp}</p>
            <p>{weather.data.weather[0].description}</p>
        </div>
      </>)}
    </div>
  );
}
