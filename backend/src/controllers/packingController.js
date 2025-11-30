const Itinerary = require("../models/Itinerary");
const generateAIResponse = require("../services/openaiService");

exports.generate = async (req, res) => {
  try {
    let itinerary = req.body.itinerary || null;

    if (!itinerary && req.body.itineraryId) {
      itinerary = await Itinerary.findOne({
        _id: req.body.itineraryId,
        user: req.user.id,
      }).lean();
      if (!itinerary)
        return res.status(404).json({ message: "Itinerary not found" });
    }

    if (!itinerary)
      return res
        .status(400)
        .json({ message: "Provide itineraryId or itinerary body" });

    const weatherBrief = (itinerary.cities || [])
      .map((c) => {
        const w = c.weather?.daily;
        if (!w) return `${c.name}: weather unknown`;
        const todayIdx = 0;
        const max = w.temperature_2m_max?.[todayIdx];
        const min = w.temperature_2m_min?.[todayIdx];
        return `${c.name}: ${min ?? "?"}—${max ?? "?"}°C`;
      })
      .join("; ");

    const activities = (itinerary.days || [])
      .flatMap((d) =>
        (d.activities || []).map((a) => `${d.city} - ${a.time} - ${a.title}`)
      )
      .slice(0, 50)
      .join("\n");

    const days = itinerary.days
      ? itinerary.days.length
      : itinerary.cities?.length || 1;

    const prompt = `
You are an expert travel assistant. Produce a short, practical packing checklist (bullet points).
Return ONLY newline-separated items (no extra explanation). Use quantities when appropriate.

Inputs:
- Title: ${itinerary.title || "Trip"}
- Days: ${days}
- Budget: ${itinerary.budget ?? req.body.budget ?? "not specified"}
- Weather summary: ${weatherBrief}
- City types: ${
      (itinerary.cities || [])
        .map((c) => c.name + (c.type ? " (" + c.type + ")" : ""))
        .join(", ") || "unknown"
    }
- Activities (examples): 
${activities || "none"}

Rules:
- Cover clothing (by days), rain items if rain likely, warm layers if cold, footwear suited to activities, electronics (chargers, powerbank), travel docs, toiletries basics, medicines, and a small “optional” list for luxury items.
- Keep list concise (20 items max).
- Output format: each item on a separate line, starting with quantity when applicable (e.g., "2 T-shirts", "1 rain jacket").
`;

    const aiText = await generateAIResponse(prompt);

    const lines = String(aiText || "")
      .replace(/```/g, "")
      .split(/\r?\n/)
      .map((l) => l.replace(/^\s*[-•\d\.\)]*\s*/, "").trim())
      .filter((l) => l.length > 0);

    const seen = new Set();
    const items = [];
    for (const l of lines) {
      const key = l.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        items.push(l);
      }
    }

    try {
      if (req.body.itineraryId) {
        await Itinerary.findByIdAndUpdate(
          req.body.itineraryId,
          { packingList: items },
          { new: true }
        );
      }
    } catch (err) {
      console.warn("Could not save packing list on itinerary:", err.message);
    }

    return res.json({ success: true, packing: items });
  } catch (err) {
    console.error("PACKING GENERATE ERROR:", err);
    return res.status(500).json({ message: "Failed to generate packing list" });
  }
};
