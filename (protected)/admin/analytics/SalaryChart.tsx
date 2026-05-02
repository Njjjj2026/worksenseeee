"use client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
  { name: 'Aman V.', salary: 38742 },
  { name: 'Sneha P.', salary: 46119 },
  { name: 'Priya S.', salary: 59056 },
  { name: 'Rahul S.', salary: 33483 },
];

const COLORS = ['#818cf8', '#a78bfa', '#c084fc', '#e879f9']; 

export default function SalaryChart() {
  return (
    // The fixed height here is crucial so Recharts knows how big to render!
    <div className="h-[300px] w-full mt-4"> 
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
          <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value / 1000}k`} />
          <Tooltip 
            cursor={{ fill: '#ffffff05' }}
            contentStyle={{ backgroundColor: '#0b0f19', borderColor: '#ffffff20', borderRadius: '8px', color: '#fff' }}
            itemStyle={{ color: '#818cf8' }}
            formatter={(value: any) => [`₹${Number(value).toLocaleString()}`, 'Salary']}
          />
          <Bar dataKey="salary" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}