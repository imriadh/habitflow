const DEV_API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const MODEL = "openai/gpt-oss-120b";

// dev: Vite proxy + key in browser (fine locally)
// production: serverless function, key stays hidden
function getRequestConfig() {
  if (import.meta.env.DEV) {
    return {
      url: "/groq-api/openai/v1/chat/completions",
      authHeaders: { Authorization: `Bearer ${DEV_API_KEY}` },
    };
  }
  return {
    url: "/api/coach",
    authHeaders: {},
  };
}

export async function getHabitTip(habitTitle, recentCompletions) {
  const { url, authHeaders } = getRequestConfig();

  const completionText = recentCompletions.length > 0
    ? recentCompletions.join(", ")
    : "none";

  const prompt = `You are a supportive habit coach. The user has a habit called "${habitTitle}". In the last 7 days they completed it on these days: ${completionText}. Give a short, kind, and practical tip (maximum 3 sentences). Do not use markdown formatting.`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders,
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [{ role: "user", content: prompt }],
      temperature: 0.4,
      max_tokens: 150,
    }),
  });

  const rawText = await response.text();

  let data;
  try {
    data = JSON.parse(rawText);
  } catch {
    throw new Error("AI returned invalid data. Please try again.");
  }

  if (!response.ok) {
    throw new Error(data.error?.message || `AI request failed (${response.status})`);
  }

  return data.choices[0].message.content.trim();
}