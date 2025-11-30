const mongoose = require("mongoose");

const ActivityFavoriteSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  itineraryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Itinerary",
    required: true,
  },
  dayIndex: Number,
  activity: {
    time: String,
    title: String,
    description: String,
    lat: Number,
    lon: Number,
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("ActivityFavorite", ActivityFavoriteSchema);
