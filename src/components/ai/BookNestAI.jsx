import { useState } from "react";
import { MessageCircle, X, Send, Bot, Loader2 } from "lucide-react";

export default function BookNestAI() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! I'm BookNest AI. Ask me about C, Java, Python, DSA, Operating Systems, exam preparation or programming."
    }
  ]);

  async function sendMessage(e) {
    e?.preventDefault();
    const question = input.trim();
    if (!question || loading) return;

    const updated = [...messages, { role: "user", content: question }];
    setMessages(updated);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updated.slice(-12).map(({ role, content }) => ({ role, content }))
        })
      });

      const responseText = await response.text();
      let data;

      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch {
        throw new Error(
          `Server returned an invalid response (HTTP ${response.status}).`
        );
      }

      if (!response.ok) {
        throw new Error(data.error || `AI request failed (HTTP ${response.status}).`);
      }

      if (!data.reply) {
        throw new Error(data.error || "Gemini returned an empty reply.");
      }
      if (!response.ok) throw new Error(data.error || "AI request failed.");

      setMessages(prev => [
        ...prev,
        { role: "assistant", content: data.reply }
      ]);
    } catch (error) {
      setMessages(prev => [
        ...prev,
        { role: "assistant", content: "Sorry, I couldn't connect to BookNest AI. " + error.message }
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Open BookNest AI"
        style={{
          position: "fixed", right: 24, bottom: 24, zIndex: 9998,
          width: 62, height: 62, borderRadius: "50%", border: 0,
          background: "#245f91", color: "white", cursor: "pointer",
          boxShadow: "0 5px 20px #0003", display: "grid", placeItems: "center"
        }}
      >
        {open ? <X size={27} /> : <MessageCircle size={27} />}
      </button>

      {open && (
        <section style={{
          position: "fixed", right: 24, bottom: 98, zIndex: 9999,
          width: "min(370px, calc(100vw - 32px))", height: "min(520px, 70vh)",
          background: "white", borderRadius: 18, overflow: "hidden",
          boxShadow: "0 8px 35px #0003", border: "1px solid #e5eaf0",
          display: "flex", flexDirection: "column", color: "#243047"
        }}>
          <header style={{
            padding: 17, background: "#245f91", color: "white",
            display: "flex", alignItems: "center", gap: 11
          }}>
            <Bot size={27} />
            <div>
              <strong>BookNest AI</strong>
              <div style={{ fontSize: 11, opacity: 0.85 }}>Your learning assistant</div>
            </div>
            <button onClick={() => setOpen(false)} style={{
              marginLeft: "auto", background: "transparent",
              color: "white", border: 0, cursor: "pointer"
            }} aria-label="Close chat"><X size={21} /></button>
          </header>

          <div style={{
            flex: 1, overflowY: "auto", padding: 14,
            background: "#f7f9fc", display: "flex",
            flexDirection: "column", gap: 12
          }}>
            {messages.map((message, index) => (
              <div key={index} style={{
                alignSelf: message.role === "user" ? "flex-end" : "flex-start",
                maxWidth: "88%", padding: "11px 13px", borderRadius: 13,
                background: message.role === "user" ? "#245f91" : "white",
                color: message.role === "user" ? "white" : "#243047",
                fontSize: 13, lineHeight: 1.6, whiteSpace: "pre-wrap",
                overflowWrap: "anywhere",
                border: message.role === "assistant" ? "1px solid #e7ebf1" : "none"
              }}>
                {message.content}
              </div>
            ))}
            {loading && (
              <div style={{ alignSelf: "flex-start", color: "#567", fontSize: 13 }}>
                <Loader2 size={16} /> Thinking...
              </div>
            )}
          </div>

          <form onSubmit={sendMessage} style={{
            display: "flex", gap: 8, padding: 12,
            borderTop: "1px solid #e8edf3", background: "white"
          }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask your study question..."
              disabled={loading}
              style={{
                flex: 1, minWidth: 0, padding: 12, borderRadius: 10,
                border: "1px solid #dce3eb", outlineColor: "#245f91"
              }}
            />
            <button type="submit" disabled={loading || !input.trim()} style={{
              width: 44, border: 0, borderRadius: 10,
              background: "#245f91", color: "white",
              cursor: "pointer", display: "grid", placeItems: "center"
            }}>
              <Send size={18} />
            </button>
          </form>
        </section>
      )}
    </>
  );
}

