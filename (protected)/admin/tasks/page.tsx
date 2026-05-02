"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Send, UserPlus, Calendar } from "lucide-react";

export default function AssignTasks() {
  const [employees, setEmployees] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    title: "",
    emp_id: "",
    deadline: ""
  });

  useEffect(() => {
    // Fetch all employees so we can pick one from a dropdown
    api.get("/employees").then(setEmployees);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      
     
     
     
     
     
     
     
     
     
     
     
      await api.post(`/tasks/assign?title=${formData.title}&emp_id=${formData.emp_id}&deadline=${formData.deadline}`, {});
      alert("Task assigned successfully!");
      setFormData({ title: "", emp_id: "", deadline: "" });
    } catch (err) {
      alert("Failed to assign task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          Assign New Task
        </h1>
        <p className="text-zinc-500 mt-2">Assign work to your team and track progress.</p>
      </header>

      <form onSubmit={handleSubmit} className="bg-[#111827]/50 border border-white/5 p-10 rounded-[2.5rem] space-y-6 shadow-2xl backdrop-blur-md">
        {/* TASK TITLE */}
        <div>
          <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2 block">Task Title</label>
          <div className="relative">
            <input 
              required
              type="text"
              placeholder="e.g. Update API Documentation"
              className="w-full bg-[#0b0f19] border border-white/10 rounded-xl px-4 py-3 text-white focus:border-indigo-500 outline-none transition-all"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
            />
          </div>
        </div>

        {/* SELECT EMPLOYEE */}
        <div>
          <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2 block">Assign To</label>
          <select 
            required
            className="w-full bg-[#0b0f19] border border-white/10 rounded-xl px-4 py-3 text-white focus:border-indigo-500 outline-none transition-all appearance-none"
            value={formData.emp_id}
            onChange={(e) => setFormData({...formData, emp_id: e.target.value})}
          >
            <option value="">Select an employee...</option>
            {employees.map(emp => (
              <option key={emp.id} value={emp.id}>{emp.name} ({emp.role})</option>
            ))}
          </select>
        </div>

        {/* DEADLINE */}
        <div>
          <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2 block">Deadline</label>
          <input 
            type="date"
            className="w-full bg-[#0b0f19] border border-white/10 rounded-xl px-4 py-3 text-white focus:border-indigo-500 outline-none transition-all"
            value={formData.deadline}
            onChange={(e) => setFormData({...formData, deadline: e.target.value})}
          />
        </div>

        <button 
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20"
        >
          {loading ? "Assigning..." : <><Send size={18} /> Assign Task</>}
        </button>
      </form>
    </div>
  );





}