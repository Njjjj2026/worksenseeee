"use client";
import AuthGuard from "@/components/AuthGuard";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [userName, setUserName] = useState("Admin");
  
  useEffect(() => {
    const storedName = localStorage.getItem("name") || "Nilesh";
    setUserName(storedName);
  }, []);

  return (
    <AuthGuard roleRequired="admin">
      <div className="p-8 w-full h-full flex flex-col">
        {/* HEADER */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold text-white mb-1 tracking-wide">
            Good Morning, {userName}
          </h2>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent pb-2">
            Workforce Overview
          </h1>
        </div>

        {/* METRIC CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-[#13192b]/80 border border-white/5 rounded-2xl p-8 flex flex-col items-center justify-center shadow-lg">
            <span className="text-xs tracking-[0.2em] text-zinc-400 uppercase font-semibold mb-6">Employees</span>
            <span className="text-5xl font-bold text-indigo-300">5</span>
          </div>
          <div className="bg-[#13192b]/80 border border-white/5 rounded-2xl p-8 flex flex-col items-center justify-center shadow-lg">
            <span className="text-xs tracking-[0.2em] text-zinc-400 uppercase font-semibold mb-6">Departments</span>
            <span className="text-5xl font-bold text-purple-300">2</span>
          </div>
          <div className="bg-[#13192b]/80 border border-white/5 rounded-2xl p-8 flex flex-col items-center justify-center shadow-lg">
            <span className="text-xs tracking-[0.2em] text-zinc-400 uppercase font-semibold mb-6">Average Salary</span>
            <span className="text-5xl font-bold text-teal-400">₹45666.</span>
          </div>
          <div className="bg-[#13192b]/80 border border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center shadow-lg">
            <span className="text-xs tracking-[0.2em] text-zinc-400 uppercase font-semibold mb-4">Highest Paid</span>
            <span className="text-4xl font-bold bg-gradient-to-r from-indigo-300 via-purple-300 to-teal-300 bg-clip-text text-transparent text-center leading-tight">
              Priya<br />Singh
            </span>
          </div>
        </div>

        {/* AI INSIGHT */}
        <div className="bg-[#13192b]/60 border border-white/5 rounded-3xl p-8 shadow-xl mt-4">
          <h3 className="text-xl font-semibold text-indigo-400 mb-6">AI Promotion Intelligence</h3>
          <div className="bg-[#0b0f19] border border-white/5 rounded-xl p-5 flex justify-between items-center shadow-inner">
            <span className="text-zinc-300 text-sm md:text-base">HR department is overpaid by 15.2%</span>
            <span className="text-xs tracking-wider text-indigo-500/70 font-medium uppercase bg-indigo-500/10 px-3 py-1 rounded-full">AI Detected</span>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}