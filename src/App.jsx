import React, { useEffect, useState } from "react";
import { Activity, MapPin, RefreshCw, CloudSun, AlertCircle } from "lucide-react";
import WeatherCard from "./components/WeatherCard";
import RiskPanel from "./components/RiskPanel";
import HeatMap from "./components/HeatMap";
import { getCurrentWeather } from "./services/weatherAPI";
import { calculateRisk } from "./utils/calculateRisk";

const LOCATIONS = {
  Delhi: { lat: 28.6139, lon: 77.2090 },
  Noida: { lat: 28.5355, lon: 77.3910 },
  Gurugram: { lat: 28.4595, lon: 77.0266 },
  Ghaziabad: { lat: 28.6692, lon: 77.4538 },
  Faridabad: { lat: 28.4089, lon: 77.3178 },
  "North Delhi": { lat: 28.7041, lon: 77.1025 },
  "South Delhi": { lat: 28.5245, lon: 77.1855 },
  "West Delhi": { lat: 28.6517, lon: 77.0820 },
  "East Delhi": { lat: 28.6280, lon: 77.2950 },
  "Greater Noida": { lat: 28.4744, lon: 77.5040 }
};

export default function App() {
  const [location, setLocation] = useState("Delhi");
  const [weather, setWeather] = useState(null);
  const [risk, setRisk] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mapLocations, setMapLocations] = useState([]);
  const [mapLoading, setMapLoading] = useState(false);
  const [mapMode, setMapMode] = useState("temperature");

  async function loadMapWeather() {
    setMapLoading(true);
    try {
      const entries = Object.entries(LOCATIONS);
      const results = await Promise.all(entries.map(async ([name, coords]) => {
        const weatherData = await getCurrentWeather(coords);
        return {
          name,
          ...coords,
          weather: weatherData,
          risk: calculateRisk(weatherData)
        };
      }));
      setMapLocations(results);
    } catch (err) {
      console.error("Could not update map readings:", err);
    } finally {
      setMapLoading(false);
    }
  }

  async function loadWeather(area = location) {
    setLoading(true);
    setError("");

    try {
      const result = await getCurrentWeather(LOCATIONS[area]);
      setWeather(result);
      setRisk(calculateRisk(result));
      loadMapWeather();
    } catch (err) {
      setError(err.message || "Something went wrong.");
      setWeather(null);
      setRisk(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadWeather("Delhi");
  }, []);

  function handleLocationChange(event) {
    const newLocation = event.target.value;
    setLocation(newLocation);
    loadWeather(newLocation);
  }

  const updatedTime = weather?.time
    ? new Date(weather.time).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short"
      })
    : "";

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><Activity size={22} /></div>
          <div>
            <strong>HEATGUARD</strong>
            <span>DELHI NCR MONITOR</span>
          </div>
        </div>

        <div className="sidebar-label">PROJECT</div>
        <div className="nav-item active"><CloudSun size={18} /> Live overview</div>
        <div className="sidebar-note">
          <span className="live-dot" /> Weather data connected through Open-Meteo
        </div>

        <div className="sidebar-bottom">
          <p>HEAT SAFETY</p>
          <span>Stay informed. Stay hydrated. Stay safe.</span>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">DELHI NCR / WEATHER INTELLIGENCE</p>
            <h1>Live Heat Risk Overview</h1>
            <p className="subtitle">Understand current outdoor heat conditions in your area.</p>
          </div>
          <div className="status-pill"><span className="live-dot" /> LIVE DATA</div>
        </header>

        <section className="toolbar">
          <label htmlFor="location"><MapPin size={17} /> Select location</label>
          <select id="location" value={location} onChange={handleLocationChange}>
            {Object.keys(LOCATIONS).map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
          <button className="refresh-button" onClick={() => loadWeather()} disabled={loading}>
            <RefreshCw size={16} className={loading ? "spin" : ""} />
            {loading ? "Loading..." : "Refresh"}
          </button>
          {updatedTime && <span className="updated-time">Updated: {updatedTime}</span>}
        </section>

        {error && (
          <div className="error-message">
            <AlertCircle size={18} /> {error}
          </div>
        )}

        {loading && !weather && <div className="loading-state">Fetching current weather...</div>}

        {weather && (
          <>
            <section className="weather-grid">
              <WeatherCard title="Temperature" value={weather.temperature} unit="°C" />
              <WeatherCard title="Humidity" value={weather.humidity} unit="%" />
              <WeatherCard title="Wind speed" value={weather.windSpeed} unit="km/h" />
              <WeatherCard title="Solar radiation" value={weather.solarRadiation} unit="W/m²" />
            </section>

            <section className="map-section">
              <div className="map-toggle" role="group" aria-label="Map display mode">
                <button
                  className={mapMode === "temperature" ? "selected" : ""}
                  onClick={() => setMapMode("temperature")}
                >Temperature map</button>
                <button
                  className={mapMode === "risk" ? "selected" : ""}
                  onClick={() => setMapMode("risk")}
                >Heat-risk map</button>
              </div>
              <HeatMap locations={mapLocations} mode={mapMode} loading={mapLoading} />
            </section>

            <section className="content-grid">
              <RiskPanel risk={risk} />

              <article className="info-panel">
                <p className="eyebrow">ABOUT THIS LOCATION</p>
                <h2>{location}</h2>
                <p>
                  These readings come from the selected location's coordinates.
                  Conditions can vary across neighbourhoods and throughout the day.
                </p>
                <div className="info-divider" />
                <p className="eyebrow">DATA SOURCE</p>
                <strong>Open-Meteo Forecast API</strong>
                <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">
                  View API documentation ↗
                </a>
              </article>
            </section>
          </>
        )}

        <footer>
          HeatGuard is a student prototype. It is not an official warning system.
          Follow local authorities for heat alerts and health guidance.
        </footer>
      </main>
    </div>
  );
}
