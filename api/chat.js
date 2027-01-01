module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed." });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: "Gemini API key is not configured." });
  }

  try {
    const messages = req.body?.messages;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Please enter a question." });
    }

    const contents = messages.slice(-12).map(message => ({
      role: message.role === "assistant" ? "model" : "user",
      parts: [{ text: String(message.content || "").slice(0, 4000) }]
    }));

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{
              text: "You are BookNest AI, a friendly educational assistant. Explain C, C++, Java, Python, DSA, DBMS, Operating Systems and engineering subjects in simple English. Give step-by-step explanations and examples. Help students prepare for exams. Provide correct code when useful. Never claim to know the contents of BookNest books or PDFs unless their content is provided."
            }]
          },
          contents,
          generationConfig: {
            maxOutputTokens: 900
          }
        })
      }
    );

    const result = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", result.error?.message || response.status);
      return res.status(response.status).json({
        error: result.error?.message || "Gemini service error."
      });
    }

    const reply = result.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "")
      .join("")
      .trim();

    if (!reply) {
      return res.status(502).json({ error: "Gemini returned an empty response." });
    }

    return res.status(200).json({ reply });

  } catch (error) {
    console.error("BookNest AI error:", error);
    return res.status(500).json({ error: "Unable to connect to Gemini AI." });
  }
};
