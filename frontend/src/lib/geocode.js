import axios from "axios";

export const geocodeCity = async (city) => {
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
    city
  )}`;
  const res = await axios.get(url, {
    headers: { "User-Agent": "WanderPalApp/1.0 (+https://example.com)" },
  });
  if (!res.data.length) return null;
  return { lat: parseFloat(res.data[0].lat), lon: parseFloat(res.data[0].lon) };
};
