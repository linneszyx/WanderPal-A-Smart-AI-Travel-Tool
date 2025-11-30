import React, { useEffect, useState } from "react";
import api from "../lib/api";

export default function Profile() {
    const [me, setMe] = useState(JSON.parse(localStorage.getItem("user") || "null"));

    useEffect(() => {
        const fetchMe = async () => {
            try {
                const res = await api.auth.me();
                setMe(res.data);
                localStorage.setItem("user", JSON.stringify(res.data));
            } catch (err) {
                console.error("fetch me", err);
            }
        };
        if (!me) fetchMe();
    }, []);

    if (!me) return <div>Loading...</div>;

    return (
        <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
            <h2 className="text-2xl font-bold mb-4">Profile</h2>
            <p><strong>Name:</strong> {me.name || "-"}</p>
            <p><strong>Email:</strong> {me.email}</p>
            <p className="text-sm text-slate-500 mt-2">User id: {me.id || me._id}</p>
        </div>
    );
}
