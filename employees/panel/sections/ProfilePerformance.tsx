"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

export default function ProfilePerformance({ employeeId }: any) {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    load();
  }, [employeeId]);

  async function load() {
    try {
      const res = await api.get(`/analytics/employee/${employeeId}/performance`)
      setData(res.data);
    } catch {
      setData(null);
    }
  }

  if (!data)
    return <div className="text-zinc-400">Loading performance analytics...</div>;

  const goalPercent = Math.round(
    (data.goals.completed / data.goals.total) * 100
  );

  return (
    <div className="space-y-10">

      {/* PERFORMANCE TREND */}
      <div>
        <div className="text-indigo-300 font-semibold mb-3">
          Performance Trend
        </div>

        <div className="h-64 bg-white/5 rounded-xl p-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.scores}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="month" stroke="#aaa" />
              <YAxis stroke="#aaa" domain={[60, 100]} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#6366f1"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* GOAL COMPLETION */}
      <div>
        <div className="text-indigo-300 font-semibold mb-3">
          Goal Completion
        </div>

        <div className="bg-white/5 rounded-xl p-5">
          <div className="flex justify-between text-sm mb-2">
            <span>{data.goals.completed} / {data.goals.total} goals completed</span>
            <span>{goalPercent}%</span>
          </div>

          <div className="w-full h-3 bg-white/10 rounded-full">
            <div
              className="h-3 bg-emerald-500 rounded-full transition-all"
              style={{ width: `${goalPercent}%` }}
            />
          </div>
        </div>
      </div>
       {/* PROMOTION READINESS */}
<div>
  <div className="text-indigo-300 font-semibold mb-3">
    Promotion Readiness
  </div>

  <div className="bg-white/5 rounded-xl p-5 space-y-3">
    <div className="flex justify-between text-lg font-semibold">
      <span>{data.promotion.label}</span>
      <span className="text-indigo-400">
        {data.promotion.score}%
      </span>
    </div>

    <div className="w-full h-3 bg-white/10 rounded-full">
      <div
        className="h-3 bg-indigo-500 rounded-full transition-all"
        style={{ width: `${data.promotion.score}%` }}
      />
    </div>
  </div>
</div>
      {/* AI SUMMARY */}
      <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-400/20">
        <div className="text-indigo-300 font-semibold mb-2">
          AI Performance Insight
        </div>
        <p className="text-sm text-zinc-200">
          {data.summary}
        </p>
      </div>

    </div>
  );
}