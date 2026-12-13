import React from "react";
import { Thermometer, Droplets, Wind, Sun } from "lucide-react";

const icons = {
  Temperature: Thermometer,
  Humidity: Droplets,
  "Wind speed": Wind,
  "Solar radiation": Sun
};

export default function WeatherCard({ title, value, unit }) {
  const Icon = icons[title];

  return (
    <article className="weather-card">
      <div className="card-top">
        <span>{title}</span>
        {Icon && <Icon size={19} />}
      </div>
      <div className="metric">
        {value}<small>{unit}</small>
      </div>
    </article>
  );
}
