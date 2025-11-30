import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import "./index.css";
import 'leaflet/dist/leaflet.css';

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ItineraryBuilder from "./pages/ItineraryBuilder";
import MapRoute from "./pages/MapRoute";
import Profile from "./pages/Profile";
import MyItineraries from "./pages/MyItineraries";
import ProtectedRoute from "./components/ProtectedRoute";
import ShareView from "./pages/ShareView";
import Favorites from "./pages/Favorites";

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<App />}>
                    <Route index element={<Home />} />

                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />

                    <Route path="build" element={
                        <ProtectedRoute><ItineraryBuilder /></ProtectedRoute>
                    } />

                    <Route path="map" element={<MapRoute />} />

                    <Route path="profile" element={
                        <ProtectedRoute><Profile /></ProtectedRoute>
                    } />

                    <Route path="my-itineraries" element={
                        <ProtectedRoute><MyItineraries /></ProtectedRoute>
                    } />
                    <Route path="/share/:shareId" element={<ShareView />} />
                    <Route path="/favorites" element={<ProtectedRoute><Favorites /></ProtectedRoute>} />
                </Route>
            </Routes>
        </BrowserRouter>
    </React.StrictMode>
);