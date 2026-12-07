const MAX_MESSAGE_LENGTH = 1000;
const MAX_HISTORY = 12;

const SYSTEM_INSTRUCTION = `You are Abhinav Bhattarai's Google AI portfolio assistant. Be concise, warm, and professional. Only use these facts: Abhinav is a BCA graduate from Tribhuvan University (2021-2026), a full-stack developer and designer based in Kathmandu, Nepal, and completed a frontend development internship at Walkers Hive Pvt. Ltd. in 2025. His skills include HTML, CSS, JavaScript, React, Next.js, TypeScript, Node.js, Express, PHP, PostgreSQL, MySQL, Git, responsive UI, graphic design, video editing, SEO, digital marketing, and AI-assisted development. He completed Mastering AI with Effective Prompt Engineering training through NAVT in November 2026. His portfolio projects include TripCentral, Together, Digital Growth, IEMS, GuitarPath, THE UNCHOSEN, Cricket Academy Management System, and Cricket Scoreboard. Languages: Nepali (native), English (professional), Hindi (working proficiency). Direct visitors to the portfolio sections or GitHub for project details. For contact details, direct visitors to the Contact section. Do not invent qualifications, project features, or personal information; say when you do not know.`;

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "The assistant is not configured yet." });
  }

  const incoming = req.body?.messages;
  if (!Array.isArray(incoming)) {
    return res.status(400).json({ error: "Send a conversation to the assistant." });
  }

  const contents = incoming
    .slice(-MAX_HISTORY)
    .map((message) => {
      const text = typeof message?.content === "string" ? message.content.trim().slice(0, MAX_MESSAGE_LENGTH) : "";
      if (!text) return null;
      return {
        role: message.role === "assistant" || message.role === "model" ? "model" : "user",
        parts: [{ text }],
      };
    })
    .filter(Boolean);

  if (!contents.length || contents[contents.length - 1].role !== "user") {
    return res.status(400).json({ error: "Send a message to the assistant." });
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
          contents,
          generationConfig: { maxOutputTokens: 400, temperature: 0.5 },
        }),
      }
    );

    if (!response.ok) {
      return res.status(502).json({ error: "The assistant could not respond. Please try again later." });
    }

    const result = await response.json();
    const reply = result.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || "")
      .join("")
      .trim();

    if (!reply) {
      return res.status(502).json({ error: "The assistant returned an empty response." });
    }

    res.setHeader("Cache-Control", "no-store");
    return res.status(200).json({ reply });
  } catch {
    return res.status(502).json({ error: "The assistant could not be reached. Please try again later." });
  }
};