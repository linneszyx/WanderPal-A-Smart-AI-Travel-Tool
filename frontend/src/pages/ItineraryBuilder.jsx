import React, { useState } from "react";
import api from "../lib/api";
import DailyMap from "../components/DailyMap";
import WeatherCard from "../components/WeatherCard";
import PackingList from "../components/PackingList";
import BookingButtons from "../components/BookingButtons";
import HotelsCard from "../components/HotelsCard";

export default function ItineraryBuilder() {
    const [cities, setCities] = useState([
        { name: "", fromDate: "", toDate: "" },
    ]);

    const [preferences, setPreferences] = useState("");
    const [budget, setBudget] = useState("");
    const [loading, setLoading] = useState(false);
    const [itinerary, setItinerary] = useState(null);

    const updateCity = (index, key, value) => {
        const updated = [...cities];
        updated[index][key] = value;
        setCities(updated);
    };

    const addCity = () => {
        setCities([
            ...cities,
            { name: "", fromDate: "", toDate: "" },
        ]);
    };

    const generateItinerary = async () => {
        setLoading(true);
        setItinerary(null);

        try {
            const response = await api.itinerary.generate({
                cities,
                preferences,
                budget,
            });

            setItinerary(response.data.itinerary);
        } catch (err) {
            console.error(err);
            alert("Failed to generate itinerary. Check console for details.");
        }

        setLoading(false);
    };
    const addToFavorites = async (it) => {
        try {
            await api.favorite.add({
                type: "itinerary",
                itineraryId: it._id,
            });
            alert("Added to favorites!");
        } catch (err) {
            console.error(err);
            alert("Failed to add favorite");
        }
    };
    return (
        <div className="max-w-4xl mx-auto py-6">
            <h1 className="text-2xl font-bold mb-4">Build Your Itinerary</h1>

            <div className="bg-white p-5 rounded shadow">
                {cities.map((city, index) => (
                    <div
                        key={index}
                        className="grid grid-cols-3 gap-3 mb-3"
                    >
                        <input
                            className="border p-2 rounded"
                            placeholder="City name"
                            value={city.name}
                            onChange={(e) =>
                                updateCity(index, "name", e.target.value)
                            }
                        />

                        <input
                            type="date"
                            className="border p-2 rounded"
                            value={city.fromDate}
                            onChange={(e) =>
                                updateCity(index, "fromDate", e.target.value)
                            }
                        />

                        <input
                            type="date"
                            className="border p-2 rounded"
                            value={city.toDate}
                            onChange={(e) =>
                                updateCity(index, "toDate", e.target.value)
                            }
                        />
                    </div>
                ))}

                <button
                    onClick={addCity}
                    className="px-3 py-2 bg-gray-200 rounded mb-3"
                >
                    + Add another city
                </button>

                <input
                    className="border p-2 w-full rounded mb-3"
                    placeholder="Preferences (Food, Adventure, Hidden Gems...)"
                    value={preferences}
                    onChange={(e) => setPreferences(e.target.value)}
                />

                <input
                    type="number"
                    className="border p-2 w-full rounded mb-3"
                    placeholder="Budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                />

                <button
                    onClick={generateItinerary}
                    className="px-6 py-2 bg-blue-600 text-white rounded"
                    disabled={loading}
                >
                    {loading ? "Generating..." : "Generate Itinerary"}
                </button>
            </div>

            {itinerary && (
                <div className="mt-6">
                    <h2 className="text-xl font-bold mb-1">
                        {itinerary.title || "Your Itinerary"}
                    </h2>
                    <p className="text-gray-700 mb-4">
                        {itinerary.summary}
                    </p>
                    {itinerary.costBreakdown && (
                        <div className="bg-white p-5 rounded-lg shadow-lg mb-6 border border-gray-200">
                            <h2 className="text-xl font-bold mb-3">💰 Trip Cost Breakdown</h2>

                            <div className="grid grid-cols-2 gap-3 text-lg">
                                <div>🚖 Transport</div>
                                <div className="text-right font-medium">₹{itinerary.costBreakdown.transport}</div>

                                <div>🍽 Food</div>
                                <div className="text-right font-medium">₹{itinerary.costBreakdown.food}</div>

                                <div>🏨 Hotel</div>
                                <div className="text-right font-medium">₹{itinerary.costBreakdown.hotel}</div>

                                <div>🎟 Activities</div>
                                <div className="text-right font-medium">₹{itinerary.costBreakdown.activities}</div>

                                <div className="font-bold text-xl">TOTAL</div>
                                <div className="font-bold text-green-600 text-xl text-right">
                                    ₹{itinerary.costBreakdown.total}
                                </div>
                            </div>
                        </div>
                    )}

                    <PackingList itineraryId={itinerary._id} itinerary={itinerary} />


                    {itinerary.cities?.map((city, i) => (
                        <WeatherCard key={i} city={city} />
                    ))}

                    {/* Hotels for each city */}
                    {itinerary.cities.map((c, i) => (
                        <HotelsCard key={i} hotels={c.hotels} />
                    ))}
                    <button
                        className="px-3 py-2 bg-yellow-400 rounded shadow"
                        onClick={() => addToFavorites(itinerary)}
                    >
                        ⭐ Add Itinerary to Favorites
                    </button>


                    {itinerary.days.map((day, index) => (
                        <div
                            key={index}
                            className="bg-white p-5 rounded shadow mb-6"
                        >
                            <h3 className="font-bold text-xl mb-3">
                                Day {day.dayIndex} — {day.city}
                                <span className="text-gray-500 text-sm">({day.date})</span>
                            </h3>
                            <div className="mt-2 ml-4">
                                {day.activities.map((a, i) => (
                                    <div key={i} className="mb-4">
                                        <div className="flex justify-between items-start">
                                            <div className="pr-4">
                                                <div className="font-semibold">{a.time} — {a.title}</div>
                                                <div className="text-gray-600">{a.description}</div>
                                            </div>

                                            <div className="flex flex-col items-end space-y-2">
                                                <button
                                                    className="text-red-500 text-xl"
                                                    onClick={() =>
                                                        api.activityFavorite.add({
                                                            itineraryId: itinerary._id,
                                                            dayIndex: day.dayIndex,
                                                            activity: a
                                                        }).then(() => alert("Saved to Favorites ❤️"))
                                                            .catch(() => alert("Failed to save"))
                                                    }
                                                    title="Save activity to favorites"
                                                >
                                                    ❤️
                                                </button>
                                            </div>
                                        </div>

                                        <BookingButtons activity={a} />
                                    </div>
                                ))}
                            </div>


                            {day.activities.every(
                                (a) => a.lat && a.lon
                            ) ? (
                                <DailyMap day={day} />
                            ) : (
                                <div className="p-3 text-red-600 text-sm">
                                    ⚠️ Map unavailable — missing coordinates
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
