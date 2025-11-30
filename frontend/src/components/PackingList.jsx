import React, { useState } from "react";
import api from "../lib/api";

export default function PackingList({ itineraryId, itinerary }) {
    const [loading, setLoading] = useState(false);
    const [items, setItems] = useState(itinerary?.packingList || null);
    const [error, setError] = useState(null);

    const generate = async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await api.packing.generate({ itineraryId });
            setItems(res.data.packing || []);
        } catch (err) {
            console.error("Packing error", err);
            setError("Failed to generate packing list");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-4 rounded shadow my-4">
            <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold">Smart Packing List</h3>
                <button
                    className="px-3 py-1 bg-blue-600 text-white rounded"
                    onClick={generate}
                    disabled={loading}
                >
                    {loading ? "Generating..." : "Generate"}
                </button>
            </div>

            {error && <div className="text-red-600 mb-2">{error}</div>}

            {!items && (
                <div className="text-gray-500 text-sm">No packing list generated yet.</div>
            )}

            {items && items.length > 0 && (
                <ul className="list-disc ml-5 space-y-1">
                    {items.map((it, idx) => (
                        <li key={idx}>{it}</li>
                    ))}
                </ul>
            )}
        </div>
    );
}
