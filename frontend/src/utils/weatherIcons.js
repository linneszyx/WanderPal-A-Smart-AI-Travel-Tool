const weatherIcons = {
  0: "☀️ Clear Sky",
  1: "🌤 Mostly Clear",
  2: "⛅ Partly Cloudy",
  3: "☁️ Cloudy",

  45: "🌫 Foggy",
  48: "🌫 Rime Fog",

  51: "🌦 Light Drizzle",
  53: "🌧 Drizzle",
  55: "🌧 Heavy Drizzle",

  61: "🌦 Light Rain",
  63: "🌧 Rain",
  65: "🌧 Heavy Rain",

  71: "🌨 Light Snow",
  73: "❄ Snow",
  75: "❄ Heavy Snow",

  95: "⛈ Thunderstorm",
  96: "⛈ Thunderstorm with Hail",
  99: "🌩 Severe Storm",
};

export default function getWeatherIcon(code) {
  return weatherIcons[code] || "🌍";
}
