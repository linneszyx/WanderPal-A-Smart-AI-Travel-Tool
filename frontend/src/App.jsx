import React, { useEffect, useState } from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";
import api from "./lib/api";
import 'leaflet/dist/leaflet.css';
import ChatBot from "./components/ChatBot";

export default function App() {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const loadUser = async () => {
            try {
                const res = await api.auth.me();
                setUser(res.data.user);
                localStorage.setItem("user", JSON.stringify(res.data.user));
            } catch (err) {
                setUser(null);
                localStorage.removeItem("user");
            }
        };
        loadUser();
    }, []);

    async function logoutUser() {
        try {
            await api.auth.logout();
        } catch (e) {
            console.error("Logout error:", e);
        }

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setUser(null);
        navigate("/login");
    }
    return (
        <div className="min-h-screen bg-slate-50">
            <header className="bg-white shadow">
                <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">

                    <Link to="/" className="text-2xl font-bold text-blue-600">
                        WanderPal
                    </Link>

                    <nav className="flex items-center space-x-4">

                        <Link to="/build" className="font-medium">Build Itinerary</Link>
                        <Link to="/favorites" className="font-medium">Favorites</Link>

                        {user ? (
                            <>
                                <Link to="/my-itineraries" className="font-medium">
                                    My Trips
                                </Link>

                                <Link to="/profile" className="font-medium">
                                    {user.name || user.email}
                                </Link>

                                <button
                                    onClick={logoutUser}
                                    className="font-medium text-red-600"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="font-medium">Login</Link>
                                <Link to="/signup" className="font-medium">Signup</Link>
                            </>
                        )}
                    </nav>
                    <ChatBot />
                </div>
            </header>

            <main className="max-w-5xl mx-auto p-6">
                <Outlet />
            </main>
        </div>
    );
}
