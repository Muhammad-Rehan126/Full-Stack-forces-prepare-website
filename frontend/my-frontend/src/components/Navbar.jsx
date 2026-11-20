import React from "react";
import { Shield, Briefcase } from "lucide-react";

export default function Navbar({ activeView, setActiveView, user, vacancyCount }) {
  const navItems = [
    { id: "landing", label: "1. Forces" },
    { id: "vacancies", label: "Live Vacancies", badge: vacancyCount },
    { id: "auth", label: "2. Login" },
    { id: "dashboard", label: "3. Dashboard" },
    { id: "cbt", label: "4. CBT Test" },
    { id: "analytics", label: "5. Analytics" },
    { id: "tools", label: "6. Physical" },
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#06090D]/90 backdrop-blur-md border-b border-slate-800 px-6 py-3.5">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <div
          onClick={() => setActiveView("landing")}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center group-hover:scale-105 transition">
            <Shield className="w-5 h-5 text-emerald-400" />
          </div>
          <span className="font-extrabold tracking-wider text-white text-base">
            PAKFORCES <span className="text-emerald-400">COMMAND</span>
          </span>
        </div>

        <nav className="flex flex-wrap items-center gap-2 text-xs">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition ${
                activeView === item.id
                  ? "bg-emerald-500 text-slate-950 font-bold"
                  : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              {item.id === "vacancies" && <Briefcase className="w-3.5 h-3.5 text-amber-400" />}
              {item.label}
              {item.badge !== undefined && (
                <span className="bg-amber-400 text-slate-950 text-[10px] font-extrabold px-1.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          ))}

          {user && (
            <span className="ml-2 px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-bold">
              {user.name}
            </span>
          )}
        </nav>
      </div>
    </header>
  );
}