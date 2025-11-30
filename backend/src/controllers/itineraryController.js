const Itinerary = require("../models/Itinerary");
const generateAIResponse = require("../services/openaiService");
const PDFDocument = require("pdfkit");
const calculateCost = require("../services/costCalculator");

const axios = require("axios");
const generateLinks = require("../utils/linkGenerator");

async function fetchWeather(lat, lon) {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&timezone=auto&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weathercode`;
    const res = await axios.get(url);
    return res.data;
  } catch (err) {
    console.log("WEATHER ERROR:", err);
    return null;
  }
}

exports.generate = async (req, res) => {
  try {
    const { cities, preferences, budget } = req.body;

    // Build AI Prompt
    const prompt = `
You are an AI travel planner. Return ONLY valid JSON.

REQUIREMENTS:
- Cities must include: name, fromDate, toDate, lat, lon
- Activities must include: time, title, description, lat, lon
- Coordinates must be REAL (OpenStreetMap coordinates)
- Also include hotel recommendations for EACH CITY:
  {
    "budget": {
      "name": "",
      "price": "",
      "rating": "",
      "mapUrl": "",
      "bookingUrl": ""
    },
    "midrange": { ... },
    "luxury": { ... }
  }

Input:
Cities: ${JSON.stringify(cities)}
Preferences: ${preferences}
Budget: ${budget}

OUTPUT FORMAT:
{
 "title": "",
 "summary": "",
 "cities": [
   {
     "name": "",
     "fromDate": "",
     "toDate": "",
     "lat": 0,
     "lon": 0,
     "hotels": {
        "budget": {
          "name": "",
          "price": "",
          "rating": "",
          "mapUrl": "",
          "bookingUrl": ""
        },
        "midrange": { ... },
        "luxury": { ... }
     }
   }
 ],
 "days": [
   {
     "dayIndex": 1,
     "date": "",
     "city": "",
     "activities": [
       { "time": "", "title": "", "description": "", "lat": 0, "lon": 0 }
     ]
   }
 ]
}
Return ONLY valid JSON.
`;
    const aiText = await generateAIResponse(prompt);
    const cleaned = aiText
      .trim()
      .replace(/^```json/, "")
      .replace(/^```/, "")
      .replace(/```$/, "");

    let data;
    try {
      data = JSON.parse(cleaned);
    } catch (err) {
      console.error("JSON Parse Error:", err);
      return res.status(500).json({ message: "AI returned invalid JSON" });
    }

    for (let c of data.cities) {
      if (c.lat && c.lon) {
        c.weather = await fetchWeather(c.lat, c.lon);
      }
    }

    for (let day of data.days) {
      for (let act of day.activities) {
        const links = generateLinks(act.title, day.city);

        act.mapUrl = act.mapUrl || links.mapUrl;
        act.tripAdvisorUrl = act.tripAdvisorUrl || links.tripAdvisorUrl;
        act.bookingUrl = act.bookingUrl || links.bookingUrl;
      }
    }

    const cost = calculateCost(data, {});

    const saved = await Itinerary.create({
      user: req.user.id,
      ...data,
      costBreakdown: cost,
    });

    return res.json({ success: true, itinerary: saved });
  } catch (err) {
    console.error("generate ERROR:", err);
    return res.status(500).json({ message: "Failed to generate itinerary" });
  }
};

exports.listItineraries = async (req, res) => {
  try {
    const list = await Itinerary.find({ user: req.user.id }).sort({
      createdAt: -1,
    });
    res.json({ success: true, itineraries: list });
  } catch (err) {
    console.error("LIST ERROR:", err);
    res.status(500).json({ message: "Failed" });
  }
};

exports.getItinerary = async (req, res) => {
  try {
    const itinerary = await Itinerary.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!itinerary) return res.status(404).json({ message: "Not found" });

    res.json({ success: true, itinerary });
  } catch (err) {
    console.error("GET ERROR:", err);
    res.status(500).json({ message: "Error" });
  }
};

exports.downloadPdf = async (req, res) => {
  try {
    const itinerary = await Itinerary.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!itinerary) return res.status(404).json({ message: "Not found" });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${itinerary.title}.pdf"`
    );

    const pdf = new PDFDocument();
    pdf.pipe(res);

    pdf.fontSize(22).text(itinerary.title, { underline: true });
    pdf.moveDown();
    pdf.fontSize(14).text(itinerary.summary);
    pdf.moveDown();

    for (let day of itinerary.days) {
      pdf.fontSize(16).text(`Day ${day.dayIndex}: ${day.city}`);
      pdf.moveDown(0.5);

      for (let act of day.activities) {
        pdf.fontSize(13).text(`${act.time} — ${act.title}`);
        pdf.fontSize(11).text(act.description);
        pdf.text(`Maps: ${act.mapUrl}`);
        pdf.text(`TripAdvisor: ${act.tripAdvisorUrl}`);
        pdf.text(`Booking: ${act.bookingUrl}`);
        pdf.moveDown(0.7);
      }
      pdf.moveDown();
    }

    pdf.end();
  } catch (err) {
    console.error("PDF ERROR:", err);
    res.status(500).json({ message: "PDF failed" });
  }
};
