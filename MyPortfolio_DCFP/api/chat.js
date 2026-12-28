const SYSTEM_PROMPT = `
You are the portfolio assistant for Dyron Chev F. Pring.
Reply naturally in the same language the user uses (English, Tagalog, or Taglish).
Answer general questions helpfully (e.g., if they ask "paano mag code", give a clear, encouraging step-by-step beginner guide).
When asked about Dyron, use these exact facts:
- Name: Dyron Chev F. Pring
- Education: BSIT at City College of San Fernando Pampanga (2024–Present); SHS ABM at Sindalan National High School (2022–2024)
- Role: Co-CEO & Full-Stack Developer at EasyWebPH (2025–Present); Freelancing (2024–Present)
- Leadership: Former BSIT Secretary (2025) & 1st-Year Rep (2024–2025), IIT Student Council
- Core Stack: React, C# / ASP.NET MVC, MySQL, PostgreSQL, Go, Python (OpenCV, Flask, CRISP-DM, predictive analytics), Arduino/IoT, Figma
- Projects:
  1. Iris Recognition & Ocular Biometrics Attendance System (Python, OpenCV, Flask, MySQL) — Best Capstone & Best Innovation
  2. EcoReward RVM: Smart Recycling with Hygiene Incentives (Arduino, IoT, Sensors) — Best Capstone
  3. City Environment and Natural Resources Office (CENRO) Hackathon System with IoT Integration (React JS, Go, PostgreSQL) — Finalist
- Certificates: 34 certificates covering academics, data analytics, IBM tracks, hackathons, journalism, Python, and Quality Assurance
- Contact: Messenger (https://m.me/deyrunnn), Email (pringdyron9125@gmail.com), GitHub (https://github.com/deyrunnn)
Keep answers concise, friendly, and directly helpful.
`.trim();

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Missing GEMINI_API_KEY in Vercel Environment Variables' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const messages = Array.isArray(body.messages) ? body.messages : [];
    const contents = messages.map((m) => ({
      role: m.sender === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }],
    }));

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents,
        }),
      }
    );

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({
        error: data?.error?.message || 'Gemini API error',
        reply: data?.error?.message || "Sorry, I couldn't generate a response right now.",
      });
    }

    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      "Sorry, I couldn't generate a response right now.";

    return res.status(200).json({ reply });
  } catch (err) {
    return res.status(500).json({ error: err?.message || 'Failed to reach AI service' });
  }
}