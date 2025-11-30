import React, { useState } from "react";
import api from "../lib/api";
import { useNavigate } from "react-router-dom";

export default function Signup() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: "", email: "", password: "" });

    const submit = async (e) => {
        e.preventDefault();

        try {
            await api.auth.signup(form);
            alert("Signup successful! Please login.");
            navigate("/login");
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || "Signup failed");
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded shadow">
            <h2 className="text-2xl font-bold mb-4">Create Account</h2>

            <form onSubmit={submit} className="space-y-3">
                <input
                    className="border p-2 w-full"
                    placeholder="Name"
                    value={form.name}
                    onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                    }
                />

                <input
                    className="border p-2 w-full"
                    placeholder="Email"
                    value={form.email}
                    onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                    }
                />

                <input
                    type="password"
                    className="border p-2 w-full"
                    placeholder="Password"
                    value={form.password}
                    onChange={(e) =>
                        setForm({ ...form, password: e.target.value })
                    }
                />

                <button
                    className="px-4 py-2 bg-blue-600 text-white rounded w-full"
                    type="submit"
                >
                    Sign Up
                </button>
            </form>
        </div>
    );
}
