"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function EmployeeDashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This hits the /profile/me endpoint we fixed in Python
    api.get("/profile/me")
      .then((res) => {
        setData(res);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-8 text-indigo-400 animate-pulse">Loading Workspace...</div>;

  return (
    <div className="p-8 w-full max-w-7xl mx-auto">
      {/* HEADER */}
      <header className="mb-10">
        <p className="text-zinc-400 text-sm font-medium mb-1">
          Welcome back, <span className="text-white">{data?.name || "Aman Verma"}</span>
        </p>
        <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-teal-300 to-indigo-400 bg-clip-text text-transparent">
          Employee Workspace
        </h1>
      </header>

      {/* STATS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-[#111827] p-8 rounded-[2rem] border border-white/5 shadow-2xl">
          <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4">Department</p>
          <p className="text-3xl font-bold text-white">{data?.department || "IT"}</p>
        </div>
        <div className="bg-[#111827] p-8 rounded-[2rem] border border-white/5 shadow-2xl">
          <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4">Current Role</p>
          <p className="text-3xl font-bold text-purple-400">{data?.role || "Developer"}</p>
        </div>
        <div className="bg-[#111827] p-8 rounded-[2rem] border border-white/5 shadow-2xl">
          <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4">Base Salary</p>
          <p className="text-3xl font-bold text-teal-400">₹{data?.salary?.toLocaleString() || "50,000"}</p>
        </div>
      </div>

      {/* AI INSIGHTS */}
      <div className="bg-[#111827] p-10 rounded-[2.5rem] border border-white/5 shadow-2xl">
        <h3 className="text-indigo-400 font-bold text-xs tracking-widest uppercase mb-6 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
          AI Career Insights
        </h3>
        <div className="space-y-4">
          <div className="bg-[#0b0f19] p-6 rounded-2xl border border-white/5 flex items-center justify-between">
            <p className="text-zinc-300 italic text-sm">"Based on your performance, you are on track for a Senior Developer transition in 4 months."</p>
            <span className="text-[9px] bg-indigo-500/10 text-indigo-400 px-3 py-1 rounded-full border border-indigo-500/20 font-bold uppercase">Prediction</span>
          </div>
        </div>
      </div>
    </div>
  );












}