"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { CheckCircle2, Circle, Clock, Loader2, AlertCircle } from "lucide-react";

export default function MyTasks() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const me = await api.get("/employees/profile/me");
      const myId = me.employee_id || me.id;

      if (myId) {
        const taskData = await api.get(`/tasks/my-tasks/${myId}`);
        setTasks(Array.isArray(taskData) ? taskData : []);
      } else {
        setError(true);
      }
    } catch (err) {
      console.error("Data Load Error:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // ---------------------------------------------------------
  // FIXED: Handle Status Updates (Matching Backend Patch Route)
  // ---------------------------------------------------------
  const handleUpdateStatus = async (taskId: number, currentStatus: string) => {
    let nextStatus = "To Do";
    if (currentStatus === "To Do") nextStatus = "In Progress";
    else if (currentStatus === "In Progress") nextStatus = "Completed";
    else if (currentStatus === "Completed") nextStatus = "To Do";

    try {
      /**
       * BACKEND REQUIREMENTS SYNC:
       * 1. Method must be PATCH
       * 2. Path must be /tasks/{id}/status
       * 3. Parameter 'new_status' must be passed in the URL (Query Param)
       */
      const queryParam = `?new_status=${encodeURIComponent(nextStatus)}`;
      await api.patch(`/tasks/${taskId}/status${queryParam}`);
      
      // Optimistic UI Update
      setTasks(prev => 
        prev.map(t => t.id === taskId ? { ...t, status: nextStatus } : t)
      );
    } catch (err) {
      console.error("Failed to update task:", err);
      alert("Could not update task status.");
    }
  };

  if (loading) return (
    <div className="p-20 flex flex-col items-center justify-center gap-4">
      <Loader2 className="animate-spin text-indigo-500" size={32} />
      <p className="text-zinc-500 font-medium animate-pulse tracking-widest uppercase text-[10px]">Retrieving assignments...</p>
    </div>
  );

  if (error) return (
    <div className="p-20 text-center">
      <AlertCircle className="mx-auto text-red-400 mb-4" size={48} />
      <h2 className="text-xl font-bold text-white">Identity Sync Error</h2>
      <p className="text-zinc-500 mt-2 text-sm">We couldn't verify your employee ID. Please try re-logging.</p>
    </div>
  );

  return (
    <div className="p-8 w-full max-w-5xl mx-auto min-h-screen">
      <header className="mb-12">
        <h1 className="text-5xl font-black text-white tracking-tighter mb-3">My Assignments</h1>
        <p className="text-zinc-500 font-medium font-mono uppercase text-[10px] tracking-[0.3em]">WorkSense Protocol v1.0</p>
      </header>

      <div className="grid gap-5">
        {tasks.length === 0 ? (
          <div className="p-20 border-2 border-dashed border-white/5 rounded-[3rem] text-center flex flex-col items-center gap-4">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center text-zinc-600">
              <CheckCircle2 size={32} />
            </div>
            <p className="text-zinc-500 font-medium text-lg">No tasks assigned yet. Enjoy your free time!</p>
          </div>
        ) : (
          tasks.map((task) => (
            <div 
              key={task.id} 
              className="group bg-[#0b0f19] border border-white/5 p-8 rounded-[2.5rem] flex items-center justify-between hover:bg-white/[0.02] hover:border-indigo-500/30 transition-all shadow-2xl"
            >
              <div className="flex items-center gap-6">
                <StatusIcon status={task.status} />
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                    {task.title}
                  </h3>
                  <div className="flex items-center gap-4 text-xs font-bold text-zinc-500 mt-2 uppercase tracking-widest">
                    <span className="flex items-center gap-1.5">
                      <Clock size={14} className="text-indigo-500" />
                      Due: {task.deadline ? new Date(task.deadline).toLocaleDateString() : "No Deadline"}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => handleUpdateStatus(task.id, task.status)}
                className={`
                  px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all active:scale-95
                  ${task.status === "Completed" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.1)]" : 
                    task.status === "In Progress" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-[0_0_20px_rgba(245,158,11,0.1)]" : 
                    "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shadow-[0_0_20px_rgba(99,102,241,0.1)]"}
                `}
              >
                {task.status}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function StatusIcon({ status }: { status: string }) {
  if (status === "Completed") return <CheckCircle2 className="text-emerald-400" size={28} />;
  if (status === "In Progress") return <Loader2 className="text-amber-400 animate-spin" size={28} />;
  return <Circle className="text-zinc-700" size={28} strokeWidth={3} />;
}