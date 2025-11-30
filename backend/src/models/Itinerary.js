const mongoose = require("mongoose");

const ActivitySchema = new mongoose.Schema({
  time: String,
  title: String,
  description: String,
  lat: Number,
  lon: Number,
});

const DaySchema = new mongoose.Schema({
  dayIndex: Number,
  date: String,
  city: String,
  activities: [ActivitySchema],
});

const CitySchema = new mongoose.Schema({
  name: String,
  fromDate: String,
  toDate: String,
  lat: Number,
  lon: Number,
  hotels: {
    budget: {
      name: String,
      price: String,
      rating: String,
      mapUrl: String,
      bookingUrl: String,
    },
    midrange: {
      name: String,
      price: String,
      rating: String,
      mapUrl: String,
      bookingUrl: String,
    },
    luxury: {
      name: String,
      price: String,
      rating: String,
      mapUrl: String,
      bookingUrl: String,
    },
  },
  weather: { type: Object },
});

const CostBreakdownSchema = new mongoose.Schema({
  transport: { type: Number, default: 0 },
  food: { type: Number, default: 0 },
  hotel: { type: Number, default: 0 },
  activities: { type: Number, default: 0 },
  total: { type: Number, default: 0 },
});

const ItinerarySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: String,
    summary: String,

    cities: [CitySchema],

    days: [DaySchema],

    costBreakdown: CostBreakdownSchema,

    isShared: { type: Boolean, default: false },

    isFavorite: { type: Boolean, default: false },
    packingList: { type: [String], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Itinerary", ItinerarySchema);
