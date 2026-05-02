"use client";

import React, { useState, useEffect } from "react";
import { api } from "@/lib/api";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"employee" | "admin">("employee");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Clear any stuck sessions on load
  useEffect(() => {
    localStorage.clear();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = await api.post("/auth/login", { email, password });
      const token = data.access_token || data.token;

      if (!token) throw new Error("No token received");

      // Role check
      if (data.role !== role) {
        setError(`Account is ${data.role}, but you selected ${role}.`);
        setLoading(false);
        return;
      }

      // Save to Storage
      localStorage.setItem("token", token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("username", data.name || "User");

      // 🚀 THE FAIL-SAFE REDIRECT
      // We use window.location.href which works in every browser 
      // and doesn't require importing any hooks or variables.
      if (data.role === "admin") {
        window.location.href = "/admin/dashboard";
      } else {
        window.location.href = "/employee/dashboard";
      }

    } catch (err: any) {
      console.error("Login failed:", err);
      setError("Invalid Email or Password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] flex items-center justify-center p-6 text-white font-sans">
      <div className="w-full max-w-md bg-[#111827] p-10 rounded-[2rem] border border-white/5 shadow-2xl">
        <h1 className="text-4xl font-bold text-center mb-2 tracking-tight">WorkSense AI</h1>
        <p className="text-zinc-500 text-center mb-10 text-sm">Enterprise Login</p>
        
        {/* ROLE TOGGLE */}
        <div className="flex gap-2 mb-8 p-1.5 bg-[#0b0f19] rounded-2xl border border-white/5">
          {(["employee", "admin"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={`flex-1 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                role === r ? "bg-indigo-600 text-white" : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {r === "admin" ? "Admin" : "Employee"}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-zinc-500 uppercase ml-1">Email</label>
            <input
              type="email"
              className="w-full p-4 rounded-2xl bg-[#0b0f19] border border-white/10 outline-none focus:border-indigo-500 transition-all"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-zinc-500 uppercase ml-1">Password</label>
            <input
              type="password"
              className="w-full p-4 rounded-2xl bg-[#0b0f19] border border-white/10 outline-none focus:border-indigo-500 transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl text-xs text-center">
              {error}
            </div>
          )}
          
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-indigo-600 rounded-2xl font-bold hover:bg-indigo-500 active:scale-[0.98] transition-all disabled:opacity-50"
          >
            {loading ? "Authenticating..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );


}