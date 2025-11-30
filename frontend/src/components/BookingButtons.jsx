import React, { useState } from "react";

export default function BookingButtons({ activity }) {
    const [copied, setCopied] = useState(null);

    if (!activity) return null;

    const fallbackQuery = encodeURIComponent(`${activity.title} ${activity.city || ""}`);
    const mapUrl =
        activity.mapUrl ||
        `https://www.google.com/maps/search/?api=1&query=${fallbackQuery}`;
    const tripAdvisorUrl =
        activity.tripAdvisorUrl || `https://www.tripadvisor.com/Search?q=${fallbackQuery}`;
    const bookingUrl =
        activity.bookingUrl ||
        `https://www.viator.com/searchResults/all?text=${fallbackQuery}`;

    const copy = async (url, label) => {
        try {
            await navigator.clipboard.writeText(url);
            setCopied(label);
            setTimeout(() => setCopied(null), 2000);
        } catch (err) {
            alert("Could not copy automatically — open link and copy manually:\n" + url);
        }
    };

    return (
        <div className="mt-2 flex flex-wrap items-center gap-2">
            <a
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-sky-100 hover:bg-sky-200 text-sky-800 text-sm"
                title="Open in Google Maps"
            >
                <span>📍 Maps</span>
            </a>

            <a
                href={tripAdvisorUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-green-100 hover:bg-green-200 text-green-800 text-sm"
                title="Search on TripAdvisor"
            >
                <span>🏆 TripAdvisor</span>
            </a>

            <a
                href={bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-purple-100 hover:bg-purple-200 text-purple-800 text-sm"
                title="Book tickets / tours"
            >
                <span>🎟️ Book</span>
            </a>

            <button
                onClick={() => copy(mapUrl, "Maps")}
                className="px-2 py-1 rounded-md bg-gray-100 hover:bg-gray-200 text-xs"
                title="Copy Maps link"
            >
                {copied === "Maps" ? "Copied ✓" : "Copy"}
            </button>

            <button
                onClick={() => {
                    if (navigator.share) {
                        navigator
                            .share({
                                title: activity.title,
                                text: `${activity.title} — ${activity.city || ""}`,
                                url: bookingUrl,
                            })
                            .catch(() => { });
                    } else {
                        copy(bookingUrl, "Booking");
                    }
                }}
                className="px-2 py-1 rounded-md bg-gray-100 hover:bg-gray-200 text-xs"
                title="Share / copy booking link"
            >
                Share
            </button>
        </div>
    );
}
