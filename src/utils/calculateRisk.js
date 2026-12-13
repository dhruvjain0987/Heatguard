// A simple educational score, not an official WBGT calculation.
export function calculateRisk(weather) {
  let score = 0;

  // Temperature: maximum 40 points
  score += Math.max(0, Math.min(40, (weather.temperature - 25) * 2));

  // Humidity: maximum 25 points
  score += Math.max(0, Math.min(25, (weather.humidity - 40) * 0.5));

  // Lower wind speed can increase heat discomfort
  if (weather.windSpeed < 5) {
    score += 15;
  } else if (weather.windSpeed < 10) {
    score += 8;
  }

  // Solar radiation: maximum 20 points
  score += Math.max(0, Math.min(20, weather.solarRadiation / 50));

  score = Math.round(Math.min(100, score));

  let level;
  let advice;

  if (score < 30) {
    level = "Low";
    advice = "Stay hydrated and take normal precautions when outdoors.";
  } else if (score < 60) {
    level = "Moderate";
    advice = "Drink water regularly, wear light clothing and take breaks in shaded areas.";
  } else {
    level = "High";
    advice = "Limit strenuous outdoor activity during hot periods. Seek a cool place, hydrate regularly and follow official local heat alerts.";
  }

  return { score, level, advice };
}
