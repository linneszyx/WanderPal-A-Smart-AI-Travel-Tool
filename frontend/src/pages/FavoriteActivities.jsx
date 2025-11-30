import React, { useEffect, useState } from "react";
import api from "../lib/api";

export default function FavoriteActivities() {
    const [list, setList] = useState([]);

    useEffect(() => {
        api.activityFavorite.list().then(res => {
            setList(res.data.favorites);
        });
    }, []);

    const remove = async (id) => {
        await api.activityFavorite.delete(id);
        setList(list.filter(f => f._id !== id));
    };

    return (
        <div className="max-w-3xl mx-auto py-6">
            <h1 className="text-3xl font-bold mb-4">❤️ Favorite Activities</h1>

            {list.map(fav => (
                <div key={fav._id} className="bg-white p-4 rounded shadow mb-3">
                    <h2 className="font-bold text-xl">{fav.activity.title}</h2>
                    <p className="text-gray-600">{fav.activity.description}</p>
                    <p className="text-sm text-gray-500">
                        Day {fav.dayIndex} — From Itinerary {fav.itineraryId}
                    </p>

                    <button
                        onClick={() => remove(fav._id)}
                        className="mt-2 px-3 py-1 bg-red-500 text-white rounded"
                    >
                        Remove
                    </button>
                </div>
            ))}
        </div>
    );
}
