import axios from "axios";

export const fetchPOIs = async (bbox, type = "hotel", limit = 10) => {
  const bboxStr = `${bbox[0]},${bbox[1]},${bbox[2]},${bbox[3]}`;
  const query = `
    [out:json][timeout:25];
    (
      node["tourism"="${type}"](${bboxStr});
      way["tourism"="${type}"](${bboxStr});
      relation["tourism"="${type}"](${bboxStr});
      node["amenity"="${type}"](${bboxStr});
      way["amenity"="${type}"](${bboxStr});
      relation["amenity"="${type}"](${bboxStr});
    );
    out center ${limit};
  `;
  const url = `https://overpass-api.de/api/interpreter`;
  const res = await axios.post(url, query, {
    headers: { "Content-Type": "text/plain" },
  });
  return res.data.elements
    .map((el) => {
      const lat = el.lat ?? el.center?.lat;
      const lon = el.lon ?? el.center?.lon;
      const name = el.tags?.name ?? (el.tags?.brand || "Unknown");
      return { lat, lon, name, tags: el.tags || {} };
    })
    .slice(0, limit);
};
