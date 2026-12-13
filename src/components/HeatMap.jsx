import React from "react";
import { MapContainer, TileLayer, Circle, Tooltip } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function getTemperatureColor(value) {
  if (value >= 40) return "#b91c1c";
  if (value >= 37) return "#ea580c";
  if (value >= 34) return "#f59e0b";
  if (value >= 30) return "#eab308";
  return "#16a34a";
}

function getRiskColor(level) {
  if (level === "High") return "#dc2626";
  if (level === "Moderate") return "#f59e0b";
  return "#16a34a";
}

export default function HeatMap({ locations, mode, loading }) {
  const isRisk = mode === "risk";

  return (
    <section className="map-panel">
      <div className="map-heading">
        <div>
          <p className="eyebrow">GEOGRAPHIC OVERVIEW</p>
          <h2>{isRisk ? "Heat-risk zones" : "Temperature distribution"}</h2>
          <p className="map-subtitle">
            {isRisk
              ? "Estimated risk by sampled location across Delhi NCR."
              : "Current air temperature from Open-Meteo at sampled locations."}
          </p>
        </div>
        <span className="map-count">{locations.length} locations</span>
      </div>

      {loading && <div className="map-loading">Updating map readings…</div>}
      <MapContainer
        center={[28.55, 77.18]}
        zoom={10}
        scrollWheelZoom={true}
        className="heat-map"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {locations.map((place) => {
          const color = isRisk
            ? getRiskColor(place.risk.level)
            : getTemperatureColor(place.weather.temperature);
          return (
            <Circle
              key={place.name}
              center={[place.lat, place.lon]}
              radius={isRisk ? 1250 : 1100}
              pathOptions={{
                color,
                fillColor: color,
                fillOpacity: 0.48,
                weight: 2
              }}
            >
              <Tooltip>
                <strong>{place.name}</strong>
                <br />
                {place.weather.temperature.toFixed(1)}°C
                <br />
                Risk: {place.risk.level} ({place.risk.score}/100)
              </Tooltip>
            </Circle>
          );
        })}
      </MapContainer>

      <div className="map-legend">
        {isRisk ? (
          <>
            <span><i className="legend-dot low" /> Low risk</span>
            <span><i className="legend-dot moderate" /> Moderate risk</span>
            <span><i className="legend-dot high" /> High risk</span>
          </>
        ) : (
          <>
            <span><i className="legend-dot cool" /> Below 30°C</span>
            <span><i className="legend-dot warm" /> 30–33.9°C</span>
            <span><i className="legend-dot hot" /> 34–36.9°C</span>
            <span><i className="legend-dot very-hot" /> 37°C and above</span>
          </>
        )}
      </div>
      <p className="map-disclaimer">
        Coloured circles represent readings at sampled points, not official administrative boundaries
        or a continuous satellite-derived heat surface.
      </p>
    </section>
  );
}
