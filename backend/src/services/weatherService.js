const axios = require("axios");

const API_KEY = process.env.WEATHER_API_KEY;

module.exports = async function getWeather(lat, lon) {
  try {
    const url =
      `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}` +
      `&exclude=minutely,hourly&units=metric&appid=${API_KEY}`;

    const res = await axios.get(url);
    return res.data;
  } catch (err) {
    console.error("WEATHER ERROR:", err?.response?.data || err);
    return null;
  }
};
