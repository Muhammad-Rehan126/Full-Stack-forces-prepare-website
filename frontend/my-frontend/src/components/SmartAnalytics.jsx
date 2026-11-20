import React from "react";

export default function SmartAnalytics({ score = 78, selectedPost }) {
  const segments = [
    { name: "Verbal Intelligence", pct: 84, color: "bg-emerald-500" },
    { name: "Non-Verbal Logic", pct: 74, color: "bg-sky-500" },
    { name: "Physics & Math", pct: 65, color: "bg-amber-500" },
    { name: "General Knowledge", pct: 90, color: "bg-teal-400" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold text-emerald-400 uppercase">{selectedPost}</span>
        <h2 className="text-2xl md:text-3xl font-extrabold text-white">Detailed Analytics & Insights</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="tactical-card p-6 rounded-2xl flex flex-col items-center justify-center text-center">
          <span className="text-xs font-bold text-slate-400 uppercase mb-3">Overall CBT Score</span>
          <div className="w-28 h-28 rounded-full border-8 border-emerald-500 flex items-center justify-center text-3xl font-extrabold text-emerald-400">
            {score}%
          </div>
          <p className="text-xs text-emerald-300 mt-4 font-semibold">
            {score >= 60 ? "Recommended / On Track" : "Needs More Practice"}
          </p>
        </div>

        <div className="md:col-span-2 tactical-card p-6 rounded-2xl space-y-4">
          <h3 className="font-bold text-white text-base">Segment Breakdown</h3>
          {segments.map((b, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span>{b.name}</span>
                <span className="text-emerald-400">{b.pct}%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                <div className={`h-full ${b.color}`} style={{ width: `${b.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}