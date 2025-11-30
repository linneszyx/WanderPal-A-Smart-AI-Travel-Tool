import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Polyline, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { getRoute } from "../lib/osrm";

function FitBounds({ points }) {
    const map = useMap();
    useEffect(() => {
        if (points.length > 0) {
            map.fitBounds(points, { padding: [40, 40] });
        }
    }, [points]);
    return null;
}

export default function MapRoute({ cities }) {
    const [route, setRoute] = useState(null);
    const [points, setPoints] = useState([]);

    useEffect(() => {
        if (!cities?.length) return;

        const coords = cities.map(c => [c.lon, c.lat]);

        setPoints(cities.map(c => [c.lat, c.lon]));

        getRoute(coords).then((geojson) => {
            if (geojson) {
                setRoute(geojson.coordinates.map(([lng, lat]) => [lat, lng]));
            }
        });

    }, [cities]);

    if (!cities?.length) return null;

    return (
        <div className="w-full h-[400px] my-4">
            <MapContainer center={[cities[0].lat, cities[0].lon]} zoom={8} className="w-full h-full rounded-lg">
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

                <FitBounds points={points} />

                {cities.map((city, i) => (
                    <Marker key={i} position={[city.lat, city.lon]}>
                        <Popup>{city.name}</Popup>
                    </Marker>
                ))}

                {route && (
                    <Polyline positions={route} color="blue" weight={5} />
                )}
            </MapContainer>
        </div>
    );
}
