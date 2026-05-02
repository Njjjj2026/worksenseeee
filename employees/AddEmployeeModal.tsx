"use client";

import { useState } from "react";
import { api } from "@/lib/api"; // Using your central api object

export default function AddEmployeeModal({ onDone }: { onDone: () => void }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    department: "",
    role: "",
    salary: 0,
    email: "",    // 👈 Added to match backend schema
    password: "", // 👈 Added to match backend schema
  });

  async function submit() {
    try {
      // ⚠️ Use the plural path with a trailing slash to avoid 307 redirects
      await api.post("/employees/", form);
      setOpen(false);
      setForm({ name: "", department: "", role: "", salary: 0, email: "", password: "" });
      onDone();
    } catch (err) {
      alert("Failed to create employee. Make sure all fields are filled.");
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-xl text-white font-bold"
      >
        + Add Employee
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#0b0f19] border border-white/10 w-full max-w-md rounded-2xl p-8 space-y-4 shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-4">New Employee Profile</h2>

            {["name", "department", "role", "email"].map((k) => (
              <div key={k} className="space-y-1">
                <label className="text-[10px] uppercase text-zinc-500 font-bold">{k}</label>
                <input
                  placeholder={`Enter ${k}...`}
                  value={(form as any)[k]}
                  onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 px-4 py-2 rounded-lg outline-none text-white focus:border-indigo-500"
                />
              </div>
            ))}

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase text-zinc-500 font-bold">Salary</label>
                <input
                  type="number"
                  value={form.salary}
                  onChange={(e) => setForm({ ...form, salary: Number(e.target.value) })}
                  className="w-full bg-white/5 border border-white/10 px-4 py-2 rounded-lg outline-none text-white focus:border-indigo-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] uppercase text-zinc-500 font-bold">Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 px-4 py-2 rounded-lg outline-none text-white focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <button className="text-zinc-400 hover:text-white" onClick={() => setOpen(false)}>Cancel</button>
              <button
                onClick={submit}
                className="bg-indigo-600 hover:bg-indigo-700 px-6 py-2 rounded-xl text-white font-bold transition-all"
              >
                Create Account
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}