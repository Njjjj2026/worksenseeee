"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api"; // Your custom API handler
import AuthGuard from "@/components/AuthGuard";
import EmployeePanel from "@/components/employees/EmployeePanel";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null); // For viewing existing
  const [isAddingMode, setIsAddingMode] = useState(false); // For creating new
  const [loading, setLoading] = useState(true);

  // 1. Wrapped fetch in a reusable function to avoid window.location.reload()
  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const data = await api.get("/employee/");
      setEmployees(data);
    } catch (error) {
      console.error("Failed to fetch employees:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <AuthGuard roleRequired="admin">
      <div className="p-6 text-white relative h-full">
        <h1 className="text-2xl font-bold mb-6">Employees</h1>

        {/* ➕ ADD BUTTON */}
        <button
          onClick={() => {
            setSelected(null); // Clear any open profile
            setIsAddingMode(true); // Open the creation form
          }}
          className="mb-6 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 rounded-lg transition-colors font-medium"
        >
          + Add Employee
        </button>

        {/* LIST */}
        {loading ? (
          <div className="animate-pulse text-indigo-400">Loading employees...</div>
        ) : (
          <div className="space-y-3">
            {employees.map((emp) => (
              <div
                key={emp.id}
                onClick={() => {
                  setIsAddingMode(false); // Close add form if open
                  setSelected(emp);       // Open profile panel
                }}
                className="p-4 bg-[#0b0f19] border border-white/10 rounded-lg cursor-pointer hover:bg-white/5 transition-colors"
              >
                <div className="font-semibold text-indigo-100">{emp.name}</div>
                <div className="text-sm text-zinc-400">
                  {emp.department} • {emp.role}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* VIEW PANEL (For Existing Employees) */}
        {selected && (
          <EmployeePanel
            employee={selected}
            onClose={() => setSelected(null)}
            onUpdated={() => {
              setSelected(null);
              fetchEmployees(); // Clean background refresh
            }}
          />
        )}

        {/* ADD EMPLOYEE MODAL (For New Employees) */}
        {isAddingMode && (
          <AddEmployeeModal
            onClose={() => setIsAddingMode(false)}
            onSuccess={() => {
              setIsAddingMode(false);
              fetchEmployees(); // Clean background refresh
            }}
          />
        )}
      </div>
    </AuthGuard>
  );
}

// ==========================================
// ADD EMPLOYEE MODAL COMPONENT
// ==========================================
function AddEmployeeModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "tempPassword123", // Default backend requirement usually
    department: "",
    role: "",
    salary: 0,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Assuming your api.ts automatically attaches the 'token' header.
      // If it doesn't, you need to use standard fetch() here and pass the header manually.
      await api.post("/employee/", formData);
      onSuccess();
    } catch (error) {
      console.error("Error creating employee:", error);
      alert("Failed to create employee. Check console for Pydantic/422 errors.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-[#0b0f19] border border-white/10 p-6 rounded-2xl w-full max-w-md shadow-2xl">
        <h2 className="text-xl font-bold text-white mb-4">Add New Employee</h2>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            required
            type="text"
            placeholder="Full Name"
            className="p-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <input
            required
            type="email"
            placeholder="Email Address"
            className="p-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          <input
            required
            type="text"
            placeholder="Department (e.g., Engineering)"
            className="p-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
            onChange={(e) => setFormData({ ...formData, department: e.target.value })}
          />
          <input
            required
            type="text"
            placeholder="Job Role (e.g., Frontend Developer)"
            className="p-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          />
          <input
            required
            type="number"
            placeholder="Salary"
            className="p-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
            onChange={(e) => setFormData({ ...formData, salary: Number(e.target.value) })}
          />

          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-zinc-400 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition-colors disabled:opacity-50"
            >
              {isSubmitting ? "Saving..." : "Save Employee"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}