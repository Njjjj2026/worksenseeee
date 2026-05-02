"use client";

import { useEffect, useState, use } from "react";
import { api } from "@/lib/api";
import { 
  User, Mail, MapPin, Shield, ExternalLink, 
  Edit3, MessageSquare, Loader2, ChevronLeft, Clock 
} from "lucide-react";
import Link from "next/link";

export default function EmployeeProfile({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const id = resolvedParams.id;

  const [emp, setEmp] = useState<any>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (id && id !== "undefined") {
      api.get(`/employees/${id}`)
        .then((data) => {
          if (data.detail) throw new Error();
          setEmp(data);
        })
        .catch(() => setError(true));
    }
  }, [id]);

  if (error) return (
    <div className="flex flex-col items-center justify-center min-h-screen text-zinc-500">
      <h2 className="text-xl font-bold text-white">Operator Not Found</h2>
      <Link href="/admin/employees" className="mt-4 text-indigo-400 hover:underline flex items-center gap-2">
        <ChevronLeft size={16}/> Return to Directory
      </Link>
    </div>
  );

  if (!emp) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <Loader2 className="animate-spin text-indigo-500" size={32} />
      <p className="text-zinc-500 font-black uppercase text-[10px] tracking-widest">Decrypting Profile...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#05070a] text-white pb-20 overflow-y-auto">
      {/* Header Banner */}
      <div className="relative h-56 w-full bg-gradient-to-br from-indigo-900 via-slate-950 to-black border-b border-white/5">
         <Link href="/admin/employees" className="absolute top-8 left-8 z-10 flex items-center gap-2 text-white/50 hover:text-white transition-all font-bold text-sm">
            <ChevronLeft size={20} /> Back to Directory
         </Link>
      </div>

      <div className="max-w-5xl mx-auto px-8 relative -mt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="w-40 h-40 rounded-[3rem] bg-[#0b0f19] p-1.5 border-8 border-[#05070a] shadow-2xl">
            <div className="w-full h-full rounded-[2.2rem] bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20">
              <User size={64} />
            </div>
          </div>
          <div className="flex gap-3 pb-4">
            <button className="bg-indigo-600 hover:bg-indigo-500 px-8 py-3 rounded-2xl font-bold transition-all shadow-xl shadow-indigo-600/20">Message</button>
            <button className="bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-3 rounded-2xl font-bold transition-all">Edit Profile</button>
          </div>
        </div>

        <div className="mt-8">
          <h1 className="text-5xl font-black tracking-tighter text-white">{emp.name}</h1>
          <p className="text-xl text-zinc-400 font-medium mt-2">{emp.role} • {emp.department}</p>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-12">
            <div className="lg:col-span-2 space-y-8">
              <section className="bg-[#0b0f19]/50 border border-white/5 p-10 rounded-[3rem] backdrop-blur-xl">
                <h2 className="text-xl font-bold mb-4">Professional Summary</h2>
                <p className="text-zinc-400 leading-relaxed text-lg">
                  Specializing in {emp.department} operations. ID verified under WorkSense protocol {id}.
                </p>
              </section>
            </div>
            
            <div className="bg-[#0b0f19]/50 border border-white/5 p-8 rounded-[3rem]">
              <h3 className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mb-6">Verification</h3>
              <div className="space-y-4">
                 <div className="flex items-center gap-4">
                    <Mail className="text-indigo-400" size={18} />
                    <span className="text-sm text-zinc-300">{emp.email || "Confidential"}</span>
                 </div>
                 <div className="flex items-center gap-4">
                    <Shield className="text-emerald-500" size={18} />
                    <span className="text-xs font-black text-emerald-500 uppercase">Status: Active</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );




}