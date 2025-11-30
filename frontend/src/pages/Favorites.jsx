import React, { useEffect, useState } from "react";
import api from "../lib/api";
import { Link } from "react-router-dom";

export default function Favorites() {
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const res = await api.favorite.list();
                setFavorites(res.data.favorites || []);
            } catch (err) {
                console.error("Favorite Load Error:", err);
            }
            setLoading(false);
        };
        load();
    }, []);

    const removeFavorite = async (id) => {
        try {
            await api.favorite.delete(id);
            setFavorites(favorites.filter(f => f._id !== id));
        } catch (err) {
            console.error("Delete favorite error:", err);
            alert("Failed to remove favorite");
        }
    };

    if (loading) return <div>Loading favorites...</div>;

    return (
        <div className="max-w-4xl mx-auto py-6">
            <h1 className="text-3xl font-bold mb-4">⭐ My Favorites</h1>

            {favorites.length === 0 && (
                <p className="text-gray-600">No favorites yet.</p>
            )}

            {favorites.map((fav) => (
                <div
                    key={fav._id}
                    className="bg-white p-4 rounded shadow mb-4 flex justify-between items-center"
                >
                    <div>
                        <h2 className="text-xl font-bold">
                            {fav.itineraryId?.title || "Untitled Trip"}
                        </h2>
                        <p className="text-gray-600">
                            {fav.itineraryId?.summary?.slice(0, 100)}...
                        </p>

                        <Link
                            to={`/share/${fav.shareId || ""}`}
                            className="text-blue-600 underline mt-1 inline-block"
                        >
                            View Itinerary
                        </Link>
                    </div>

                    <button
                        onClick={() => removeFavorite(fav._id)}
                        className="px-3 py-2 bg-red-500 text-white rounded"
                    >
                        Remove ❌
                    </button>
                </div>
            ))}
        </div>
    );
}
