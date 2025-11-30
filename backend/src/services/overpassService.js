const axios = require("axios");

async function findHotels(lat, lon, radius = 3000) {
  try {
    const q = `
      [out:json][timeout:25];
      (
        node["tourism"="hotel"](around:${radius},${lat},${lon});
        node["tourism"="guest_house"](around:${radius},${lat},${lon});
        node["tourism"="hostel"](around:${radius},${lat},${lon});
        way["tourism"="hotel"](around:${radius},${lat},${lon});
      );
      out center 10;
    `;
    const url = "https://overpass-api.de/api/interpreter";
    const res = await axios.post(url, q, {
      headers: { "Content-Type": "text/plain" },
    });
    const elements = res.data?.elements || [];
    return elements.map((el) => {
      const latE = el.lat || el.center?.lat;
      const lonE = el.lon || el.center?.lon;
      return {
        id: el.id,
        name: el.tags?.name || el.tags?.tourism || "Hotel",
        lat: latE,
        lon: lonE,
        tags: el.tags || {},
      };
    });
  } catch (err) {
    console.error("Overpass error:", err.message);
    return [];
  }
}

module.exports = { findHotels };
