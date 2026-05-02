"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function ProfileActivity({ employeeId }: any) {

  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, [employeeId]);

  async function load() {
    try {
      const res = await api.get(`/employee/${employeeId}/activity`);
      setLogs(res.data || []);
    } catch {
      setLogs([]);
    }
    setLoading(false);
  }

  if (loading)
    return <div className="text-zinc-400">Loading activity...</div>;

  if (logs.length === 0)
    return <div className="text-zinc-500">No activity recorded</div>;

  return (
    <div className="space-y-4">

      {logs.map((log, i) => (
        <div key={i} className="flex gap-3">

          {/* timeline dot */}
          <div className="mt-2 w-2 h-2 rounded-full bg-indigo-400" />

          {/* content */}
          <div className="bg-white/5 rounded-xl p-3 flex-1">
            <div className="text-sm text-zinc-200">{log.message}</div>
            <div className="text-xs text-zinc-500 mt-1">
              {formatDate(log.created_at)}
            </div>
          </div>

        </div>
      ))}

    </div>
  );
}

/* -------- helper -------- */

function formatDate(d:string){
  try{
    return new Date(d).toLocaleString();
  }catch{
    return d;
  }
}