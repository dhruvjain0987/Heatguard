# HeatGuard React — Delhi NCR

A React + JavaScript student prototype that displays current weather and an educational heat-risk estimate for sampled Delhi NCR locations.

## Run locally

1. Install Node.js (LTS recommended).
2. Open a terminal in this project folder.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL printed by Vite.

## Features

- Current weather from the Open-Meteo Forecast API.
- Dashboard for Delhi, Noida, Gurugram, Ghaziabad and Faridabad.
- Interactive Leaflet map with a toggle between temperature and estimated heat-risk views.
- Map readings are fetched from Open-Meteo for ten sample points around Delhi NCR.
- Risk score is a simple educational heuristic, not official WBGT, a medical assessment, or an official warning.

## Map interpretation

The map uses coloured circles at sampled coordinates. It is not a continuous satellite-derived heat surface and the circles are not official administrative boundaries. Temperature colours are based on the current air temperature returned by Open-Meteo. Risk colours use the project's educational `calculateRisk` function.

## Data and map providers

- Weather: [Open-Meteo](https://open-meteo.com/)
- Map tiles: [OpenStreetMap](https://www.openstreetmap.org/copyright)
- Map library: [Leaflet](https://leafletjs.com/) via React Leaflet
