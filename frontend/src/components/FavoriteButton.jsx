import React, { useState } from "react";
import api from "../lib/api";

export default function FavoriteButton({ item, onSaved }) {
    const [saving, setSaving] = useState(false);

    const save = async () => {
        setSaving(true);
        try {
            const payload = {
                title: item.title,
                description: item.description || item.desc || "",
                lat: item.lat,
                lon: item.lon,
                sourceItinerary: item.sourceItinerary,
                sourceDayIndex: item.sourceDayIndex,
            };
            const res = await api.favorites.create(payload);
            setSaving(false);
            if (onSaved) onSaved(res.data.favorite);
        } catch (err) {
            setSaving(false);
            console.error(err);
            alert("Failed to save favorite");
        }
    };

    return (
        <button
            onClick={save}
            className="px-2 py-1 bg-yellow-400 rounded text-sm"
            disabled={saving}
            title="Save to favorites"
        >
            {saving ? "Saving..." : "★ Save"}
        </button>
    );
}
