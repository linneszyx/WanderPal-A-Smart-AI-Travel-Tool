const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const itineraryRoutes = require("./routes/itinerary");
require("dotenv").config();

const app = express();
const cookieParser = require("cookie-parser");
app.use(cookieParser());

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.get("/", (req, res) => res.send("WanderPal API running"));

app.use("/api/auth", authRoutes);
app.use("/api/itinerary", itineraryRoutes);
app.use("/api/share", require("./routes/share"));
app.use("/api/favorite", require("./routes/favorite"));
app.use("/api/activity-favorite", require("./routes/activityFavorite"));
app.use("/api/chat", require("./routes/chat"));
app.use("/api/packing", require("./routes/packing"));

module.exports = app;
