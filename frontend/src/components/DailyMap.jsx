import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Polyline, Marker, Popup } from "react-leaflet";
import L from "leaflet";

const OSRM_MODES = {
    driving: "https://router.project-osrm.org/route/v1/driving/",
    walking: "https://router.project-osrm.org/route/v1/walking/",
    cycling: "https://router.project-osrm.org/route/v1/cycling/",
};

function formatKm(meters) {
    return (meters / 1000).toFixed(2);
}
function formatMinutes(seconds) {
    return Math.round(seconds / 60);
}

const FUEL_PRICE = 110;
const AVERAGE_MILEAGE = 18;

function estimateFuelCost(distanceKm) {
    const litresUsed = distanceKm / AVERAGE_MILEAGE;
    return (litresUsed * FUEL_PRICE).toFixed(0);
}

export default function DailyMap({ day }) {
    const [mode, setMode] = useState("driving");
    const [route, setRoute] = useState(null);

    const points = day.activities.map((a) => [a.lon, a.lat]);

    async function loadRoute() {
        try {
            const coords = points.map((p) => p.join(",")).join(";");
            const url = `${OSRM_MODES[mode]}${coords}?overview=full&geometries=geojson`;

            const res = await fetch(url);
            const data = await res.json();

            if (!data.routes || !data.routes.length) {
                console.error("No route found");
                return;
            }

            setRoute({
                polyline: data.routes[0].geometry.coordinates.map((c) => [c[1], c[0]]),
                distance: data.routes[0].distance,
                duration: data.routes[0].duration,
            });
        } catch (err) {
            console.error("ROUTE ERROR:", err);
        }
    }

    useEffect(() => {
        loadRoute();
    }, [mode]);

    if (!points.length) return <div>No map data</div>;

    return (
        <div className="mt-4">
            <div className="flex space-x-2 mb-2">
                {["driving", "walking", "cycling"].map((m) => (
                    <button
                        key={m}
                        className={`px-3 py-1 rounded ${mode === m ? "bg-blue-600 text-white" : "bg-gray-200"
                            }`}
                        onClick={() => setMode(m)}
                    >
                        {m === "driving" && "🚗 Driving"}
                        {m === "walking" && "🚶 Walking"}
                        {m === "cycling" && "🚴 Cycling"}
                    </button>
                ))}
            </div>

            {route && (
                <div className="bg-gray-100 p-2 rounded mb-2 text-sm">
                    <div>📏 Distance: <b>{formatKm(route.distance)} km</b></div>
                    <div>⏱ Duration: <b>{formatMinutes(route.duration)} min</b></div>

                    {mode === "driving" && (
                        <div>⛽ Fuel Cost: <b>₹{estimateFuelCost(formatKm(route.distance))}</b></div>
                    )}
                </div>
            )}

            <MapContainer
                center={[points[0][1], points[0][0]]}
                zoom={13}
                style={{ height: "320px", width: "100%" }}
            >
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {route && (
                    <Polyline positions={route.polyline} color="blue" weight={4} />
                )}

                {day.activities.map((a, i) => (
                    <Marker key={i} position={[a.lat, a.lon]}>
                        <Popup>
                            <b>{a.title}</b>
                            <br />
                            {a.time}
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
}
