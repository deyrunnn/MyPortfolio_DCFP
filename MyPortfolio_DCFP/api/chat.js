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

const MODELS = ['gemini-flash-latest', 'gemini-2.5-flash', 'gemini-2.5-flash-lite'];

async function callGemini(model, apiKey, contents) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents,
        }),
        signal: controller.signal,
      }
    );

    const data = await response.json();
    return { response, data };
  } finally {
    clearTimeout(timeout);
  }
}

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

    let lastStatus = 500;
    let lastError = 'Gemini API error';

    for (const model of MODELS) {
      try {
        const { response, data } = await callGemini(model, apiKey, contents);

        if (response.ok) {
          const reply =
            data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
            "Sorry, I couldn't generate a response right now.";
          return res.status(200).json({ reply });
        }

        lastStatus = response.status;
        lastError = data?.error?.message || lastError;

        // Retry next model only for transient overload / not-found errors
        if (![404, 429, 500, 503, 504].includes(response.status)) {
          break;
        }
      } catch (err) {
        lastStatus = 504;
        lastError = err?.name === 'AbortError' ? `${model} timed out` : (err?.message || lastError);
      }
    }

    return res.status(lastStatus).json({ error: lastError, reply: lastError });
  } catch (err) {
    return res.status(500).json({ error: err?.message || 'Failed to reach AI service' });
  }
}