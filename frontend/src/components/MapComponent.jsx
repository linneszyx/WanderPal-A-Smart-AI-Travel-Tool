import React, { useEffect } from "react";
import {
    MapContainer,
    TileLayer,
    Marker,
    Polyline,
    Popup,
    useMap,
} from "react-leaflet";
import L from "leaflet";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
    iconUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
    shadowUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

function FitBounds({ points }) {
    const map = useMap();

    useEffect(() => {
        if (!points || points.length === 0) return;

        const bounds = L.latLngBounds(points);
        map.fitBounds(bounds, { padding: [40, 40] });

    }, [points]);

    return null;
}

export default function MapComponent({
    markers = [],
    route = [],
    pois = [],
}) {
    const allPoints = [
        ...(markers || []),
        ...(route || []),
        ...(pois.map((p) => [p.lat, p.lon]) || []),
    ];

    return (
        <MapContainer
            center={[28.7041, 77.1025]}
            zoom={13}
            className="w-full h-[400px] rounded-lg shadow"
        >
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="© OpenStreetMap contributors"
            />

            <FitBounds points={allPoints} />

            {markers.map((m, i) => (
                <Marker key={`marker-${i}`} position={m}>
                    <Popup>
                        <strong>Stop {i + 1}</strong>
                    </Popup>
                </Marker>
            ))}

            {route.length > 1 && (
                <Polyline positions={route} color="blue" weight={4} />
            )}

            {pois.map((p, i) => (
                <Marker key={`poi-${i}`} position={[p.lat, p.lon]}>
                    <Popup>
                        <strong>{p.name}</strong>
                        <br />
                        {p.tags?.tourism || p.tags?.amenity || "Point of Interest"}
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
}
