"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Tree, TreeNode } from "react-organizational-chart";
import EmployeePanel from "@/components/employees/EmployeePanel";

/* -------- DEPARTMENT COLORS -------- */
const deptColor: Record<string, string> = {
  Engineering: "bg-blue-600",
  HR: "bg-pink-600",
  Sales: "bg-green-600",
  Marketing: "bg-purple-600",
  Finance: "bg-yellow-600",
};

/* ---------- NODE ---------- */
function Node({ emp, onSelect }: any) {
  const color = deptColor[emp.department] || "bg-indigo-600";

  const salary =
    emp?.salary != null
      ? new Intl.NumberFormat("en-IN", {
          maximumFractionDigits: 0,
        }).format(emp.salary)
      : "N/A";

  return (
    <div className="group relative flex justify-center">
      <div
        onClick={() => onSelect(emp)}
        className={`cursor-pointer px-4 py-2 rounded-lg ${color} hover:brightness-110 transition shadow text-white text-sm min-w-[140px] text-center`}
      >
        <div className="font-semibold">{emp.name}</div>
        <div className="text-xs opacity-90">{emp.role}</div>

        <div className="text-[10px] opacity-70">
          {emp.children?.length
            ? `${emp.children.length} reports`
            : "Individual"}
        </div>
      </div>

      {/* Hover preview */}
      <div className="absolute hidden group-hover:block top-full mt-2 left-1/2 -translate-x-1/2 bg-black text-xs px-3 py-2 rounded-lg border border-white/10 whitespace-nowrap z-50">
        {emp.department} • ₹{salary}
      </div>
    </div>
  );
}

/* ---------- TREE ---------- */
function RenderTree({ node, onSelect }: any) {
  if (!node) return null;

  return (
    <TreeNode label={<Node emp={node} onSelect={onSelect} />}>
      {(node.children || []).map((child: any) => (
        <RenderTree key={child.id} node={child} onSelect={onSelect} />
      ))}
    </TreeNode>
  );
}

/* ---------- MAIN PAGE ---------- */
export default function OrgChartPage() {
  const router = useRouter();

  const [data, setData] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    // 🔒 STRICT ADMIN PROTECTION
    if (!token || role !== "admin") {
      router.replace("/login");
      return;
    }

    axios
      .get("http://127.0.0.1:8000/org-chart/")
      .then((res) => setData(res.data || []))
      .catch((err) => {
        console.error("Org Chart error:", err);
        setData([]);
      })
      .finally(() => setLoading(false));
  }, [router]);

  if (loading) {
    return (
      <div className="p-10 text-zinc-400">
        Loading hierarchy...
      </div>
    );
  }

  if (!data.length) {
    return (
      <div className="p-10 text-red-400">
        No hierarchy found. Add manager_id properly in database.
      </div>
    );
  }

  return (
    <div className="w-full h-[calc(100vh-80px)] bg-[#020617] overflow-auto">

      <div className="min-w-max p-20 flex justify-center">
        <Tree
          lineWidth={"2px"}
          lineColor={"#4f46e5"}
          lineBorderRadius={"10px"}
          label={
            <div className="px-6 py-3 rounded-lg bg-zinc-800 text-white font-semibold">
              Company
            </div>
          }
        >
          {data.map((root) => (
            <RenderTree key={root.id} node={root} onSelect={setSelected} />
          ))}
        </Tree>
      </div>

      {selected && (
        <EmployeePanel
          employee={selected}
          onClose={() => setSelected(null)}
        />
      )}

    </div>
  );
}