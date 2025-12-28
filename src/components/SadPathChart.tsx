import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip
} from "recharts";

const data = [
  { name: "Unsupported Language", value: 35, color: "#8fbad9" },
  { name: "Caller Identification Failed", value: 25, color: "#cfe3f1" },
  { name: "Verbal Aggression", value: 15, color: "#b6e3c6" },
  { name: "Customer Hostility", value: 25, color: "#9fc9b3" }
];

export default function SadPathChart() {
  return (
    <div className="bg-card/90 backdrop-blur rounded-2xl p-8 shadow-[0_10px_30px_rgba(0,0,0,0.15)]">

      <h2 className="text-2xl font-medium mb-6 text-gray-100">
        Sad Path Analysis
      </h2>
<div className="h-px w-full bg-white/10 mb-6" />

      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              innerRadius={70}
              outerRadius={120}
              paddingAngle={3}
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
