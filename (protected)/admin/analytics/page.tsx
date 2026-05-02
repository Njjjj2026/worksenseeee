"use client";
import AuthGuard from "@/components/AuthGuard";
import SalaryChart from "./SalaryChart";

export default function AnalyticsPage() {
  return (
    <AuthGuard roleRequired="admin">
      <div className="p-8 w-full">
        <h1 className="text-2xl font-bold text-white mb-2">Department Risk Dashboard</h1>
        <p className="text-zinc-400 mb-8">Organizational health overview across all departments.</p>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-[#111827]/80 border border-white/5 p-6 rounded-2xl shadow-xl min-h-[400px]">
            <h2 className="text-lg font-medium text-white mb-4">Salary Distribution</h2>
            <SalaryChart />
          </div>
          <div className="bg-[#111827]/80 border border-white/5 p-6 rounded-2xl shadow-xl min-h-[400px]">
            <h2 className="text-lg font-medium text-white mb-4">Departments</h2>
            <p className="text-zinc-500 text-sm">Pie chart component coming soon...</p>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}