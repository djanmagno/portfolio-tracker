"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";

const data = [
  { date: "Jan", equity: 100, spy: 100 },
  { date: "Feb", equity: 103, spy: 101 },
  { date: "Mar", equity: 102, spy: 99 },
  { date: "Apr", equity: 106, spy: 104 },
  { date: "May", equity: 110, spy: 107 },
  { date: "Jun", equity: 112, spy: 109 },
  { date: "Jul", equity: 115, spy: 112 },
  { date: "Aug", equity: 114, spy: 111 },
  { date: "Sep", equity: 118, spy: 113 },
  { date: "Oct", equity: 121, spy: 115 },
  { date: "Nov", equity: 123, spy: 118 },
  { date: "Dec", equity: 126, spy: 120 },
];

export function EquityCurve() {
  return (
    <div className="h-[320px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
          <XAxis dataKey="date" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="equity" stroke="var(--chart-2)" strokeWidth={2} dot={false} name="Equity" />
          <Line type="monotone" dataKey="spy" stroke="var(--chart-3)" strokeWidth={2} dot={false} name="SPY" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default EquityCurve;


