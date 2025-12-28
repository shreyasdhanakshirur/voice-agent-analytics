import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import { useState } from "react";
import EmailModal from "./EmailModal";
import { UseUserChart } from "../hooks/UseUserChart";

/**
 * Initial dummy call duration data
 */
const initialData = [
  { time: "0s", duration: 5 },
  { time: "10s", duration: 20 },
  { time: "20s", duration: 55 },
  { time: "30s", duration: 90 },
  { time: "40s", duration: 60 },
  { time: "50s", duration: 30 },
  { time: "60s", duration: 15 }
];

export default function CallDurationChart() {
  const [data, setData] = useState(initialData);
  const [peakValue, setPeakValue] = useState(90);
  const [showEmailModal, setShowEmailModal] = useState(false);

  const { loadPrevious, saveValues } =
    UseUserChart("call_duration");

  const updatePeakValue = () => {
    setData(prev =>
      prev.map(point =>
        point.time === "30s"
          ? { ...point, duration: peakValue }
          : point
      )
    );
  };

  const handleSaveClick = () => {
    setShowEmailModal(true);
  };

  const handleEmailSubmit = async (email: string) => {
    setShowEmailModal(false);

    const previous = await loadPrevious(email);

    if (previous) {
      const ok = window.confirm(
        `You previously saved these values:\n\n${JSON.stringify(
          previous,
          null,
          2
        )}\n\nDo you want to overwrite them?`
      );
      if (!ok) return;
    }

    await saveValues(email, data);
    alert("Custom values saved successfully!");
  };

  return (
    <div className="bg-card/90 backdrop-blur rounded-2xl p-8 shadow-[0_10px_30px_rgba(0,0,0,0.15)]">
      {/* Header */}
      <h2 className="text-2xl font-medium mb-4 text-gray-100 text-center">
        Call Duration Analysis
      </h2>
      <div className="h-px w-full bg-white/10 mb-8" />

      {/* Chart */}
      <div className="px-2">
        <div style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer>
            <AreaChart data={data}>
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />

              <defs>
                <linearGradient
                  id="durationGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="#7db7e8"
                    stopOpacity={0.6}
                  />
                  <stop
                    offset="100%"
                    stopColor="#7db7e8"
                    stopOpacity={0.1}
                  />
                </linearGradient>
              </defs>

              <Area
                type="monotone"
                dataKey="duration"
                stroke="#7db7e8"
                fill="url(#durationGradient)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-10 flex justify-center">
        <div className="flex items-center gap-6">
          {/* Input */}
          <div className="relative">
            <input
              type="number"
              value={peakValue}
              onChange={e => setPeakValue(Number(e.target.value))}
              className="
                w-28 px-4 py-2 rounded-lg
                bg-white/5
                border border-white/10
                text-gray-100
                focus:outline-none
                focus:ring-2 focus:ring-primary/40
                transition
              "
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">
              sec
            </span>
          </div>

          {/* Update Peak */}
          <button
            onClick={updatePeakValue}
            className="
              px-6 py-2 rounded-lg
              bg-white/5
              text-gray-200
              hover:bg-white/10
              active:scale-[0.97]
              transition
            "
          >
            Update Peak
          </button>

          {/* Save Custom Values */}
          <button
            onClick={handleSaveClick}
            className="
              px-6 py-2 rounded-lg
              bg-primary/90
              text-white
              hover:bg-primary
              active:scale-[0.97]
              shadow-lg shadow-primary/20
              transition
            "
          >
            Save Custom Values
          </button>
        </div>
      </div>

      {/* Email Modal */}
      {showEmailModal && (
        <EmailModal
          onSubmit={handleEmailSubmit}
          onClose={() => setShowEmailModal(false)}
        />
      )}
    </div>
  );
}
