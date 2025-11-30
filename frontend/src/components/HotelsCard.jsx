import React from "react";

export default function HotelsCard({ hotels }) {
    if (!hotels) return null;

    const types = [
        { key: "budget", label: "💸 Budget" },
        { key: "midrange", label: "💼 Mid-Range" },
        { key: "luxury", label: "✨ Luxury" },
    ];

    return (
        <div className="bg-white p-4 rounded-lg shadow mb-6">
            <h3 className="font-bold text-lg mb-3">🏨 Recommended Hotels</h3>

            {types.map(({ key, label }) => {
                const h = hotels[key];
                if (!h) return null;

                return (
                    <div
                        key={key}
                        className="border-b py-3 flex justify-between items-start"
                    >
                        <div>
                            <div className="font-semibold">
                                {label}: {h.name}
                            </div>
                            <div className="text-sm text-gray-600">
                                ⭐ Rating: {h.rating || "N/A"}
                            </div>
                            <div className="text-sm text-gray-600">
                                💰 Price: {h.price || "N/A"}
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <a
                                href={h.mapUrl}
                                target="_blank"
                                className="text-blue-600 underline"
                            >
                                📍 Map
                            </a>
                            <a
                                href={h.bookingUrl}
                                target="_blank"
                                className="text-purple-600 underline"
                            >
                                🔗 Book Now
                            </a>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
