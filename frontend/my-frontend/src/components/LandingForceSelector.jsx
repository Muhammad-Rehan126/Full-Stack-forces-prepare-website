import React from "react";
import { Shield, Anchor, Plane, ArrowRight, Sparkles, Radio, Clock, BarChart3, Activity } from "lucide-react";
import { FORCES_CONFIG } from "../data/forcesData";

export default function LandingForceSelector({ onSelectForce, onNavigate }) {
  const cards = [
    {
      key: "army",
      icon: Shield,
      title: "PAK ARMY",
      desc: "PMA Long Course, Soldier (Sipahi), LCC & TCC",
      gradient: "from-emerald-500/20 via-emerald-950/40 to-slate-950",
      iconColor: "text-emerald-400",
      hoverGlow: "hover:ring-2 hover:ring-emerald-400 hover:shadow-emerald-500/30",
      btnClass: "bg-emerald-500 group-hover:bg-emerald-400 text-slate-950",
    },
    {
      key: "navy",
      icon: Anchor,
      title: "PAK NAVY",
      desc: "PN Cadet, Navy Sailor & Commissioned Officers",
      gradient: "from-sky-500/20 via-blue-950/40 to-slate-950",
      iconColor: "text-sky-400",
      hoverGlow: "hover:ring-2 hover:ring-sky-400 hover:shadow-sky-500/30",
      btnClass: "bg-sky-500 group-hover:bg-sky-400 text-slate-950",
    },
    {
      key: "airforce",
      icon: Plane,
      title: "PAK AIR FORCE",
      desc: "GD Pilot (GDP), PAF Airmen & Engineering",
      gradient: "from-amber-500/20 via-amber-950/30 to-slate-950",
      iconColor: "text-amber-400",
      hoverGlow: "hover:ring-2 hover:ring-amber-400 hover:shadow-amber-500/30",
      btnClass: "bg-amber-500 group-hover:bg-amber-400 text-slate-950",
    },
  ];

  return (
    <div className="space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase">
          <Sparkles className="w-3.5 h-3.5" /> Join PakForces — Live Vacancy & Test Platform
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
          Select Your Force & Enter <span className="text-emerald-400">Filtered Command</span>
        </h1>
        <p className="text-slate-400 text-sm md:text-base">
          Kisi bhi force ke box par hover karein aur click karke login karein — aapko sirf usi force ki saari posts aur live vacancies milengi.
        </p>
      </div>

      {/* 3 HOVER BOXES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
        {cards.map((c) => {
          const Icon = c.icon;
          const activeCount = FORCES_CONFIG[c.key].posts.filter((p) => p.status === "Active").length;
          return (
            <div
              key={c.key}
              onClick={() => onSelectForce(c.key)}
              className={`group rounded-2xl p-7 bg-gradient-to-b ${c.gradient} border border-slate-800 ${c.hoverGlow} transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl cursor-pointer flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-slate-900/90 border border-slate-700 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                    <Icon className={`w-7 h-7 ${c.iconColor}`} />
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-emerald-300">
                    {activeCount} Live Vacancies
                  </span>
                </div>

                <h2 className="text-2xl font-extrabold text-white mb-2">{c.title}</h2>
                <p className="text-xs text-slate-300 mb-5">{c.desc}</p>

                <div className="space-y-2 border-t border-slate-800/80 pt-4 mb-6">
                  {FORCES_CONFIG[c.key].posts.slice(0, 3).map((post) => (
                    <div key={post.id} className="flex items-center justify-between text-xs text-slate-300">
                      <span>• {post.title}</span>
                      <span className="text-emerald-400 font-semibold">{post.status}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                className={`w-full py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition ${c.btnClass}`}
              >
                Select {c.title} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Bottom USP Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Radio, label: "Live Vacancies", view: "vacancies" },
          { icon: Clock, label: "CBT Simulator", view: "cbt" },
          { icon: BarChart3, label: "Smart Analytics", view: "analytics" },
          { icon: Activity, label: "Physical & BMI", view: "tools" },
        ].map((u, idx) => {
          const UspIcon = u.icon;
          return (
            <button
              key={idx}
              onClick={() => onNavigate(u.view)}
              className="tactical-card p-4 rounded-xl flex items-center gap-3 text-left"
            >
              <UspIcon className="w-5 h-5 text-emerald-400 shrink-0" />
              <span className="text-xs font-bold text-white">{u.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}