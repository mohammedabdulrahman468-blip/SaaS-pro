import { useState } from "react";

export default function Home() {
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState<any[]>([]);

  async function send() {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: msg })
    });

    const data = await res.json();

    setChat([...chat, { role: "user", text: msg }, { role: "ai", text: data.reply }]);
    setMsg("");
  }

  return (
    <div style={{ maxWidth: 700, margin: "auto", fontFamily: "Arial" }}>
      <h2>AI SaaS Pro</h2>

      <div style={{ minHeight: 300, border: "1px solid #ccc", padding: 10 }}>
        {chat.map((c, i) => (
          <p key={i}><b>{c.role}:</b> {c.text}</p>
        ))}
      </div>

      <input value={msg} onChange={(e) => setMsg(e.target.value)} style={{ width: "80%" }} />
      <button onClick={send}>Send</button>
    </div>
  );
}