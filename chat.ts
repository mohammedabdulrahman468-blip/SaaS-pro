let keys = [process.env.API_KEY_1, process.env.API_KEY_2];

async function callAI(message: string, key: any) {
  return fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + key,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "openai/gpt-4o-mini",
      messages: [{ role: "user", content: message }]
    })
  });
}

export default async function handler(req: any, res: any) {
  const { message } = req.body;

  let response: any;

  for (let key of keys) {
    try {
      response = await callAI(message, key);
      if (response.ok) break;
    } catch {}
  }

  const data = await response.json();

  res.json({ reply: data.choices?.[0]?.message?.content });
}