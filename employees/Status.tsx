export default function Status({ salary }: { salary: number }) {
  if (salary > 90000)
    return <span className="text-emerald-400">High Value</span>;

  if (salary < 30000)
    return <span className="text-red-400">Attrition Risk</span>;

  return <span className="text-yellow-400">Stable</span>;
}
