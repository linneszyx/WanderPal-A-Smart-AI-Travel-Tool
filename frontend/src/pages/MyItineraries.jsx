import React, { useEffect, useState } from "react";
import api from "../lib/api";

export default function MyItineraries() {
    const [list, setList] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadItineraries = async () => {
            try {
                const res = await api.itinerary.list();
                const data = res.data.itineraries;

                if (Array.isArray(data)) {
                    setList(data);
                } else {
                    setList([]);
                }
            } catch (err) {
                console.error("Error loading itineraries:", err);
                setList([]);
            }

            setLoading(false);
        };

        loadItineraries();
    }, []);

    if (loading) return <p>Loading your trips...</p>;

    if (list.length === 0)
        return <p className="text-gray-500">No itineraries saved yet.</p>;

    return (
        <div className="max-w-4xl mx-auto py-6">
            <h1 className="text-2xl font-bold mb-4">My Itineraries</h1>

            {list.map((item, index) => (
                <div key={item._id || index} className="bg-white p-4 rounded shadow mb-4">
                    <h3 className="font-bold text-lg">Trip #{index + 1}</h3>
                    <p className="text-gray-600">{item.summary}</p>

                    <a
                        href={`http://localhost:4000/api/itinerary/${item._id}/pdf`}
                        className="text-blue-600 underline"
                    >
                        Download PDF
                    </a>
                </div>
            ))}
        </div>
    );
}
