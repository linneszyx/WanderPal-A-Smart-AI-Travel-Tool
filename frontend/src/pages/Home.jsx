import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <div className="text-center py-16">
            <h1 className="text-4xl font-bold mb-4">WanderPal</h1>
            <p className="mb-6">AI-powered travel planning — generate day-by-day itineraries, check weather, export PDF, and more.</p>
            <div className="flex justify-center gap-4">
                <Link to="/build" className="px-6 py-3 bg-blue-600 text-white rounded">Start Planning</Link>
                <Link to="/signup" className="px-6 py-3 border rounded">Sign up</Link>
            </div>
        </div>
    );
}
