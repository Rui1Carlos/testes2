"use client";
import React, { useState, useEffect } from "react";

function WeatherApp() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    const apiKey = "debd2df40418175cc145aa0f20baff95"; // substitua pela sua chave da API
    const city = "Luanda";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=pt`;

    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        setWeather(data);
      })
      .catch((error) => {
        console.error("Erro ao buscar dados da API:", error);
      });
  }, []);

  return (
    <div style={{ fontFamily: "Arial", padding: "20px" }}>
      <h2>Clima em Luanda</h2>
      {weather && weather.main ? (
        <div>
          <p>🌡️ Temperatura: {weather.main.temp} °C</p>
          <p>☁️ Condição: {weather.weather[0].description}</p>
          <p>💨 Vento: {weather.wind.speed} m/s</p>
        </div>
      ) : (
        <p>Carregando dados...</p>
      )}
    </div>
  );
}

export default WeatherApp;