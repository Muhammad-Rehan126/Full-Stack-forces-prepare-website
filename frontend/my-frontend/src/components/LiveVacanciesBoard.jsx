import React, { useState } from "react";
import { Briefcase, Calendar, GraduationCap, Users, ArrowUpRight } from "lucide-react";

export default function LiveVacanciesBoard({ vacancies, onApplyVacancy }) {
  const [filterForce, setFilterForce] = useState("all");

  const filtered =
    filterForce === "all"
      ? vacancies
      : vacancies.filter((v) => v.forceId === filterForce);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
            <Briefcase className="w-4 h-4" /> Real-Time Recruitment Updates
          </span>
          <h2 className="text-3xl font-extrabold text-white mt-1">Live Vacancies & Post Pages</h2>
          <p className="text-slate-400 text-sm mt-1">
            Jis bhi post ki vacancy aati hai, uska page aur test preparation yahan live show hota hai.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: "all", label: "All Forces" },
            { id: "army", label: "Pak Army" },
            { id: "navy", label: "Pak Navy" },
            { id: "airforce", label: "Pak Air Force" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterForce(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                filterForce === tab.id
                  ? "bg-emerald-500 text-slate-950"
                  : "bg-slate-900 text-slate-300 border border-slate-700 hover:border-emerald-400"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((job, idx) => (
          <div key={idx} className="tactical-card rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  {job.forceName}
                </span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-green-500/20 text-green-400">
                  ● {job.status || "Active"}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-3">{job.title}</h3>

              <div className="space-y-2 text-xs text-slate-300 mb-6">
                <p className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-emerald-400" />
                  <span>Qualification: <strong>{job.qualification}</strong></span>
                </p>
                <p className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-sky-400" />
                  <span>Seats: <strong>{job.seats}</strong></span>
                </p>
                <p className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-amber-400" />
                  <span>Last Date: <strong className="text-amber-300">{job.deadline}</strong></span>
                </p>
              </div>
            </div>

            <button
              onClick={() => onApplyVacancy(job)}
              className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition"
            >
              Open {job.title} Page & Login <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}