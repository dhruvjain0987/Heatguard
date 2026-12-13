const API_URL = "https://api.open-meteo.com/v1/forecast";

export async function getCurrentWeather(location) {
  const params = new URLSearchParams({
    latitude: location.lat,
    longitude: location.lon,
    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "wind_speed_10m",
      "shortwave_radiation"
    ].join(","),
    timezone: "Asia/Kolkata",
    wind_speed_unit: "kmh"
  });

  const response = await fetch(`${API_URL}?${params}`);

  if (!response.ok) {
    throw new Error("Weather service is unavailable. Please try again.");
  }

  const data = await response.json();

  if (!data.current) {
    throw new Error("The weather API did not return current conditions.");
  }

  return {
    temperature: data.current.temperature_2m,
    humidity: data.current.relative_humidity_2m,
    windSpeed: data.current.wind_speed_10m,
    solarRadiation: data.current.shortwave_radiation ?? 0,
    time: data.current.time
  };
}
