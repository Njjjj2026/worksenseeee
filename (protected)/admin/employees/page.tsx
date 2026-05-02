"use client";

import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import Link from "next/link";
import { Trash2, Eye, UserPlus, Loader2, X, AlertCircle } from "lucide-react";

export default function EmployeeManagement() {
  const [employees, setEmployees] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // 1. Fetch Employees
  const fetchEmployees = async () => {
    try {
      const data = await api.get("/employees/");
      setEmployees(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Load failed", err);
    } finally {
      setLoading(false);
    }
  };

  // 2. Handle Delete Logic
  const handleDelete = async (id: number) => {
    if (!confirm("⚠️ This will permanently remove the employee and their login access. Continue?")) return;
    
    try {
      await api.delete(`/employees/${id}`);
      setEmployees((prev) => prev.filter((e) => e.id !== id));
    } catch (err) {
      console.error("Delete failed", err);
      alert("Error: Could not delete employee. Check if they have assigned tasks.");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <Loader2 className="animate-spin text-indigo-500" size={40} />
      <p className="text-zinc-500 font-black uppercase text-[10px] tracking-widest">Accessing Directory...</p>
    </div>
  );

  return (
    <div className="p-8 max-w-7xl mx-auto min-h-screen">
      {/* --- HEADER --- */}
      <div className="flex justify-between items-end mb-12">
        <div>
          <h1 className="text-6xl font-black text-white tracking-tighter">Workforce</h1>
          <p className="text-zinc-500 mt-2 font-medium uppercase text-[10px] tracking-widest">Employee Management Protocol</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="group bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-[1.5rem] font-bold flex items-center gap-3 transition-all shadow-xl shadow-indigo-600/20 active:scale-95"
        >
          <UserPlus size={20} className="group-hover:rotate-12 transition-transform" /> 
          Add Employee
        </button>
      </div>

      {/* --- TABLE --- */}
      <div className="bg-[#0b0f19] border border-white/5 rounded-[3rem] overflow-hidden shadow-2xl backdrop-blur-md">
        <table className="w-full text-left border-collapse">
          <thead className="bg-white/5 text-[10px] font-black uppercase text-zinc-500 tracking-[0.3em]">
            <tr>
              <th className="p-8">Identification</th>
              <th className="p-8">Designation</th>
              <th className="p-8 text-right">Access Protocol</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {employees.length === 0 ? (
              <tr>
                <td colSpan={3} className="p-20 text-center text-zinc-600 font-medium italic">
                  No active employee records found.
                </td>
              </tr>
            ) : (
              employees.map((emp) => (
                <tr key={emp.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="p-8 font-bold text-white text-lg">
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20">
                          {emp.name?.charAt(0) || "U"}
                       </div>
                       {emp.name}
                    </div>
                  </td>
                  <td className="p-8 text-zinc-400 font-medium">
                    {emp.role} <span className="text-zinc-700 mx-2">/</span> {emp.department}
                  </td>
                  <td className="p-8 text-right space-x-3">
                    <Link href={`/admin/employees/${emp.id}`}>
                      <button className="p-4 bg-white/5 hover:bg-indigo-500/20 text-zinc-500 hover:text-indigo-400 rounded-2xl transition-all border border-white/5">
                        <Eye size={18} />
                      </button>
                    </Link>
                    <button 
                      onClick={() => handleDelete(emp.id)}
                      className="p-4 bg-white/5 hover:bg-red-500/20 text-zinc-500 hover:text-red-400 rounded-2xl transition-all border border-white/5"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* --- ADD EMPLOYEE MODAL --- */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xl flex items-center justify-center z-[100] p-4">
          <div className="bg-[#0b0f19] border border-white/10 p-10 rounded-[3rem] w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h2 className="text-3xl font-black text-white">Add Employee</h2>
                <p className="text-zinc-500 text-xs font-bold mt-1 uppercase tracking-widest">Create new staff account</p>
              </div>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                <X className="text-zinc-500" />
              </button>
            </div>
            
            <form onSubmit={async (e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              try {
                await api.post("/employees/", Object.fromEntries(formData));
                setShowModal(false);
                fetchEmployees(); 
              } catch (err) { 
                alert("Failed to add employee. Email might already exist."); 
              }
            }} className="space-y-4">
              
              <div className="space-y-1">
                <label className="text-[10px] font-black text-zinc-600 uppercase ml-2 tracking-widest">Employee Details</label>
                <input name="name" placeholder="Full Name" required className="w-full bg-white/5 p-4 rounded-2xl text-white border border-white/10 outline-none focus:border-indigo-500 transition-all" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <input name="email" type="email" placeholder="Email Address" required className="w-full bg-white/5 p-4 rounded-2xl text-white border border-white/10 outline-none focus:border-indigo-500 transition-all" />
                <input name="password" type="password" placeholder="Account Password" required className="w-full bg-white/5 p-4 rounded-2xl text-white border border-white/10 outline-none focus:border-indigo-500 transition-all" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <input name="role" placeholder="Role (e.g. Developer)" required className="w-full bg-white/5 p-4 rounded-2xl text-white border border-white/10 outline-none focus:border-indigo-500 transition-all" />
                <input name="department" placeholder="Department" required className="w-full bg-white/5 p-4 rounded-2xl text-white border border-white/10 outline-none focus:border-indigo-500 transition-all" />
              </div>

              <input name="salary" type="number" placeholder="Salary (₹)" required className="w-full bg-white/5 p-4 rounded-2xl text-white border border-white/10 outline-none focus:border-indigo-500 transition-all" />
              
              <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 py-5 rounded-[1.5rem] font-black text-white mt-8 shadow-lg shadow-indigo-600/20 transition-all active:scale-95">
                ADD EMPLOYEE
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );



}