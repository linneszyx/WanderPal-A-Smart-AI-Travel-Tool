import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../lib/api";
import DailyMap from "../components/DailyMap";

export default function ShareView() {

    const { shareId } = useParams();   // <-- Get from URL
    const [it, setIt] = useState(null);


    useEffect(() => {
        const load = async () => {
            try {
                const res = await api.share.view(shareId);
                setIt(res.data.itinerary);
            } catch (err) {
                console.error(err);
            }
        };
        load();
    }, [shareId]);

    if (!it) return <div>Loading itinerary...</div>;

    return (
        <div className="max-w-4xl mx-auto py-6">
            <h1 className="text-2xl font-bold mb-2">{it.title}</h1>
            <p className="mb-4">{it.summary}</p>

            <a
                href={`${import.meta.env.VITE_API_URL}/share/${shareId}/pdf`}
                className="px-4 py-2 bg-blue-600 text-white rounded mb-4 inline-block"
                target="_blank"
                rel="noopener noreferrer"
            >
                Download PDF
            </a>
            console.log("Share PDF URL:",
            `${import.meta.env.VITE_API_URL}/share/${shareId}/pdf`
            );

            {it.days.map((d, i) => (
                <div key={i} className="bg-white p-4 rounded shadow mb-4">
                    <h3 className="font-bold text-lg mb-2">
                        Day {d.dayIndex} — {d.city}
                    </h3>
                    {d.weather && (
                        <div className="bg-blue-50 p-3 rounded mt-2">
                            <h4 className="font-bold">Weather in {d.city}</h4>

                            {d.weather.daily.time.slice(0, 3).map((date, i) => (
                                <div key={i}>
                                    <div>{new Date(date).toDateString()}</div>
                                    <div>🌡 {d.weather.daily.temperature_2m_max[i]}°C</div>
                                    <div>💧 {d.weather.daily.precipitation_probability_max[i]}%</div>
                                </div>
                            ))}
                        </div>
                    )}

                    <DailyMap day={d} />
                </div>
            ))}
        </div>
    );
}
