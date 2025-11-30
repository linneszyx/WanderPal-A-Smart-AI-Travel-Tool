import React from "react";
import getWeatherIcon from "../utils/weatherIcons";

export default function WeatherCard({ city }) {
    if (!city.weather) return null;

    const daily = city.weather.daily;

    return (
        <div className="bg-blue-50 p-4 rounded-lg shadow mb-6">
            <h3 className="font-bold text-lg mb-2">
                Weather Forecast — {city.name}
            </h3>

            {daily.time.slice(0, 3).map((date, i) => (
                <div
                    key={i}
                    className="flex justify-between items-center border-b py-2"
                >
                    <div className="font-medium">
                        {new Date(date).toDateString()}
                    </div>

                    <div className="text-xl">
                        {getWeatherIcon(daily.weathercode[i])}
                    </div>

                    <div className="text-right text-sm">
                        <div>Max: {daily.temperature_2m_max[i]}°C</div>
                        <div>Min: {daily.temperature_2m_min[i]}°C</div>
                        <div>Rain: {daily.precipitation_probability_max[i]}%</div>
                    </div>
                </div>
            ))}
        </div>
    );
}
