const Groq = require("groq-sdk");

module.exports = async function generateAIResponse(prompt) {
  try {
    const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
    });

    let msg = response?.choices?.[0]?.message?.content;

    if (Array.isArray(msg)) {
      msg = msg.map((part) => (part.text ? part.text : "")).join(" ");
    }

    if (typeof msg !== "string") {
      msg = JSON.stringify(msg);
    }

    return msg.trim();
  } catch (err) {
    console.error("GROQ CHAT ERROR:", err);
    throw new Error("AI failed to generate content");
  }
};
