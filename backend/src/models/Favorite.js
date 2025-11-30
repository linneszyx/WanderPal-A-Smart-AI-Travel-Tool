const mongoose = require("mongoose");

const FavoriteSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  itineraryId: { type: mongoose.Schema.Types.ObjectId, ref: "Itinerary" },
  type: { type: String, default: "itinerary" },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Favorite", FavoriteSchema);
