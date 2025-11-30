import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../lib/api";

export default function Navbar() {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const loadUser = async () => {
            try {
                const res = await api.auth.me();
                setUser(res.data.user);
            } catch {
                setUser(null);
            }
        };
        loadUser();
    }, []);

    const logout = async () => {
        await api.auth.logout();
        localStorage.removeItem("token");
        setUser(null);
        navigate("/login");
    };

    return (
        <nav className="w-full bg-white shadow p-4 flex justify-between items-center">
            <Link to="/" className="text-xl font-bold text-blue-600">
                WanderPal
            </Link>

            <div className="flex gap-4">
                {!user && (
                    <>
                        <Link to="/login" className="hover:text-blue-600">Login</Link>
                        <Link to="/signup" className="hover:text-blue-600">Signup</Link>
                    </>
                )}

                {user && (
                    <>
                        <Link to="/build" className="hover:text-blue-600">Build</Link>
                        <Link to="/my-itineraries" className="hover:text-blue-600">
                            My Trips
                        </Link>

                        <button
                            onClick={logout}
                            className="px-3 py-1 bg-red-500 text-white rounded"
                        >
                            Logout
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
}
