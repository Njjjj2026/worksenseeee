"use client";

import { useEffect, useState } from "react";

export default function ProfileOverview({ profile, skills }: any) {

  const [aiText, setAIText] = useState("");
  const [loading, setLoading] = useState(false);

  /* ---------------- STREAM AI ---------------- */

  useEffect(() => {
    if (!profile?.id) return;

    let cancelled = false;

    async function streamAI() {
      setAIText("");
      setLoading(true);

      try {
        const res = await fetch(
          `http://127.0.0.1:8000/ai/employee/${profile.id}/stream`
        );

        const reader = res.body?.getReader();
        const decoder = new TextDecoder();

        while (true) {
          const { done, value } = await reader!.read();
          if (done || cancelled) break;

          const chunk = decoder.decode(value);
          setAIText(prev => prev + chunk);
        }
      } catch (e) {
        setAIText("Failed to analyze employee.");
      }

      setLoading(false);
    }

    streamAI();

    return () => {
      cancelled = true;
    };

  }, [profile?.id]);

  /* ---------------- UI ---------------- */

  return (
    <div className="space-y-8">

      {/* SKILLS */}
      <div>
        <div className="text-indigo-300 font-semibold mb-2">Skills</div>

        <div className="flex flex-wrap gap-2">
          {skills.length === 0 && (
            <span className="text-zinc-500">No skills added</span>
          )}

          {skills.map((s:any,i:number)=>(
            <span key={i} className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-200 text-sm">
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* AI INSIGHT STREAM */}
      <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-400/20">
        <div className="text-indigo-300 font-semibold mb-2">AI Insights</div>

        {!aiText && loading && (
          <div className="text-zinc-400 animate-pulse">
            Analyzing employee...
          </div>
        )}

        <pre className="whitespace-pre-wrap text-sm text-zinc-200">
          {aiText}
        </pre>
      </div>

    </div>
  );
}