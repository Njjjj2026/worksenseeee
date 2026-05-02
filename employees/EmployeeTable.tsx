"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { User, Briefcase, Trash2, Loader2, MoreHorizontal } from "lucide-react";

export default function EmployeeTable() {
  const [employees, setEmployees] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. Fetch Employees (Plural /employees to match Backend)
  const fetchEmployees = async () => {
    try {
      const data = await api.get("/employees");
      setEmployees(data);
    } catch (err) {
      console.error("Failed to fetch employees:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // 2. Delete Employee Logic
  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to remove this employee? This action cannot be undone.")) return;

    try {
      // Ensure your backend has: @router.delete("/{emp_id}")
      await (api as any).delete(`/employees/${id}`);
      // Optimistic UI update: Remove from state immediately
      setEmployees(employees.filter(emp => emp.id !== id));
    } catch (err) {
      alert("Error deleting employee. Please check backend connection.");
    }
  };

  if (loading) {
    return (
      <div className="p-20 flex flex-col items-center justify-center gap-4">
        <Loader2 className="animate-spin text-indigo-500" size={40} />
        <p className="text-zinc-500 animate-pulse">Loading workforce data...</p>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden">
      <table className="w-full text-left border-separate border-spacing-y-3 px-4">
        <thead>
          <tr className="text-zinc-500 text-[10px] uppercase tracking-[0.2em] font-bold">
            <th className="px-6 py-2">Member</th>
            <th className="px-6 py-2">Role & Department</th>
            <th className="px-6 py-2 text-right">Status & Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan={3} className="text-center py-20 text-zinc-600 italic">
                No employees found. Start by adding one!
              </td>
            </tr>
          ) : (
            employees.map((emp) => (
              <tr 
                key={emp.id} 
                className="group bg-[#111827]/40 hover:bg-white/[0.04] transition-all duration-300 shadow-sm"
              >
                {/* NAME & AVATAR */}
                <td className="px-6 py-5 rounded-l-[1.5rem] border-y border-l border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center text-indigo-400 border border-indigo-500/10">
                      <User size={20} />
                    </div>
                    <div>
                      <h3 className="text-[15px] font-semibold text-white group-hover:text-indigo-300 transition-colors">
                        {emp.name}
                      </h3>
                      <p className="text-zinc-500 text-xs">ID: {emp.id.toString().padStart(4, '0')}</p>
                    </div>
                  </div>
                </td>

                {/* ROLE & DEPT */}
                <td className="px-6 py-5 border-y border-white/5">
                  <div className="flex flex-col">
                    <span className="text-zinc-300 text-sm font-medium">{emp.role}</span>
                    <span className="text-zinc-500 text-xs flex items-center gap-1 mt-1">
                      <Briefcase size={12} /> {emp.department}
                    </span>
                  </div>
                </td>

                {/* STATUS & DELETE ACTION */}
                <td className="px-6 py-5 rounded-r-[1.5rem] border-y border-r border-white/5 text-right">
                  <div className="flex items-center justify-end gap-6">
                    <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase tracking-wider border border-emerald-500/20">
                      Active
                    </span>
                    
                    {/* DELETE BUTTON (Visible on Hover) */}
                    <button 
                      onClick={() => handleDelete(emp.id)}
                      className="p-2.5 text-zinc-600 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100"
                      title="Remove Employee"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}