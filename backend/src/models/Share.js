const mongoose = require("mongoose");
const shareSchema = new mongoose.Schema(
  {
    token: { type: String, required: true, unique: true },
    itinerary: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Itinerary",
      required: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { timestamps: true }
);
module.exports = mongoose.model("Share", shareSchema);
