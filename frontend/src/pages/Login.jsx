import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../lib/api";

export default function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const res = await api.auth.login({ email, password });

            localStorage.setItem("token", res.data.token);

            navigate("/build");
        } catch (err) {
            console.error(err);
            setError("Invalid email or password");
        }

        setLoading(false);
    };

    return (
        <div className="flex justify-center mt-10">
            <form
                className="w-96 p-6 bg-white rounded shadow"
                onSubmit={handleLogin}
            >
                <h2 className="text-2xl font-bold mb-4">Login</h2>

                {error && (
                    <div className="mb-3 text-red-500 text-sm">{error}</div>
                )}

                <input
                    type="email"
                    placeholder="Email"
                    className="border p-2 w-full rounded mb-3"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="border p-2 w-full rounded mb-3"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-2 rounded"
                >
                    {loading ? "Logging in..." : "Login"}
                </button>
            </form>
        </div>
    );
}
