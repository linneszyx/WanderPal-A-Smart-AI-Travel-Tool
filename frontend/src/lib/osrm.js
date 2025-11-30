import axios from "axios";

export async function getRoute(coords) {
  try {
    if (coords.length < 2) return null;

    const coordStr = coords.map((c) => c.join(",")).join(";");

    const url = `https://router.project-osrm.org/route/v1/driving/${coordStr}?overview=full&geometries=geojson`;

    const { data } = await axios.get(url);
    if (data?.routes?.length) return data.routes[0].geometry;

    return null;
  } catch (err) {
    console.error("OSRM Route Error:", err);
    return null;
  }
}
