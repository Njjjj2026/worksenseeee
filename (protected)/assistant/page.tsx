"use client";

import { useEffect, useRef, useState } from "react";
import { api } from "@/lib/api";
import AuthGuard from "@/components/AuthGuard";

type Msg = { role: "user" | "ai"; text: string };

export default function Assistant() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  /* ---------------- AUTO SCROLL ---------------- */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  /* ---------------- SEND MESSAGE ---------------- */
  async function sendMessage() {
    if (!input.trim() || loading) return;

    const question = input;

    setMessages(prev => [...prev, { role: "user", text: question }]);
    setInput("");
    setLoading(true);

    try {
      const res = await api.post("/ai/company/", { q: question });

      setMessages(prev => [
        ...prev,
        { role: "ai", text: res.data.answer }
      ]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        { role: "ai", text: "AI failed to respond." }
      ]);
    }

    setLoading(false);
    inputRef.current?.focus();
  }

  /* ---------------- UI ---------------- */
  return (
    <AuthGuard>
      <div className="flex flex-col h-full max-h-[calc(100vh-80px)]">

        {/* HEADER */}
        <div className="px-8 py-4 border-b border-white/10 backdrop-blur-xl bg-white/5">
          <h1 className="text-2xl font-semibold gradient-text">
            HR Copilot
          </h1>
          <div className="text-sm text-zinc-400">
            Ask anything about your company workforce
          </div>
        </div>

        {/* MESSAGES */}
        <div className="flex-1 overflow-y-auto px-6 py-8 space-y-6">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`
                  max-w-[720px] px-5 py-3 rounded-2xl whitespace-pre-wrap leading-relaxed
                  ${m.role === "user"
                    ? "bg-indigo-600 text-white"
                    : "bg-white/10 backdrop-blur-md border border-white/10 text-zinc-100"}
                `}
              >
                {m.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="text-zinc-400 animate-pulse">
              AI is thinking...
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* INPUT BAR */}
        <div className="p-6 border-t border-white/10 backdrop-blur-xl bg-[#0b0f19]">
          <div className="flex gap-3 max-w-4xl mx-auto">

            <input
              ref={inputRef}
              className="
                flex-1 rounded-xl px-5 py-4
                bg-white/5 border border-white/10
                outline-none focus:border-indigo-400
                transition
              "
              placeholder="Ask HR anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />

            <button
              onClick={sendMessage}
              disabled={loading}
              className="
                px-6 rounded-xl bg-indigo-600
                hover:bg-indigo-500 transition
                disabled:opacity-40
              "
            >
              Send
            </button>

          </div>
        </div>

      </div>
    </AuthGuard>
  );
}