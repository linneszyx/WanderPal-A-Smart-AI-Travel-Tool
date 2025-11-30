const express = require("express");
const router = express.Router();
const generateAIResponse = require("../services/openaiService");

router.post("/ask", async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ message: "No message given" });

    const reply = await generateAIResponse(message);

    return res.json({ success: true, reply });
  } catch (err) {
    console.error("CHAT API ERROR:", err);
    return res.status(500).json({ message: "AI failed" });
  }
});

module.exports = router;
