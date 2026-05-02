"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation"; // 1. Added Import

export default function Home() {
  const router = useRouter(); // 2. Added Initialization

  useEffect(() => {
    const role = localStorage.getItem("role");

    // Auto-redirect if already logged in
    if (role === "admin") {
      router.replace("/admin/dashboard");
    } else if (role === "employee") {
      router.replace("/employee/dashboard");
    }
  }, [router]);

  const handleGetStarted = () => {
    router.push("/login");
  };

  const handleDemo = () => {
    const role = localStorage.getItem("role");
    if (role === "admin") {
      router.push("/admin/dashboard");
    } else if (role === "employee") {
      router.push("/employee/dashboard");
    } else {
      // If no role, just send them to login to "Get Started"
      router.push("/login");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#070b14] via-[#0f172a] to-[#020617] text-white relative overflow-hidden">
      {/* Glow background */}
      <div className="absolute w-[600px] h-[600px] bg-indigo-600/20 blur-[140px] rounded-full top-[-200px] left-[-200px]" />
      <div className="absolute w-[500px] h-[500px] bg-purple-600/20 blur-[140px] rounded-full bottom-[-200px] right-[-200px]" />

      <div className="text-center max-w-3xl px-6 z-10">
        <h1 className="text-6xl font-bold tracking-tight bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          WorkSense AI
        </h1>

        <p className="mt-6 text-zinc-300 text-lg leading-relaxed">
          Intelligent workplace collaboration platform with AI HR Copilot,
          real-time workspace chat, employee insights, and productivity analytics.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex gap-4 justify-center">
          <button
            onClick={handleGetStarted}
            className="px-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition font-medium shadow-lg shadow-indigo-600/30"
          >
            Get Started
          </button>

          <button
            onClick={handleDemo}
            className="px-8 py-3 rounded-xl border border-white/20 hover:bg-white/10 transition"
          >
            Explore Demo
          </button>
        </div>

        {/* Feature highlights */}
        <div className="mt-16 grid grid-cols-3 gap-6 text-sm text-zinc-300">
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-4 border border-white/10">
            🤖 AI HR Assistant
          </div>
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-4 border border-white/10">
            💬 Workspace Chat
          </div>
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-4 border border-white/10">
            📊 Employee Insights
          </div>
        </div>
      </div>
    </main>
  );
}