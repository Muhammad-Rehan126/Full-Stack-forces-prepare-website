import React from "react";
import { Radio } from "lucide-react";

export default function LiveVacancyBar({ vacancies, onOpenVacancies }) {
  const latest = vacancies[0];

  return (
    <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border-b border-emerald-500/30 py-2 px-4 flex items-center justify-between gap-3 text-xs">
      <div className="flex items-center gap-2.5 overflow-hidden">
        <span className="bg-red-600 text-white font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 shrink-0 animate-pulse">
          <Radio className="w-3 h-3" /> LIVE VACANCY
        </span>
        <p className="truncate text-emerald-100 font-medium">
          {latest
            ? `🔥 ${latest.forceName}: ${latest.title} (${latest.qualification}) — Last Date: ${latest.deadline}`
            : "Latest Armed Forces Recruitment Alerts Open Now"}
        </p>
      </div>
      <button
        onClick={onOpenVacancies}
        className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold px-3 py-1 rounded-lg shrink-0 transition"
      >
        All Vacancies ({vacancies.length})
      </button>
    </div>
  );
}