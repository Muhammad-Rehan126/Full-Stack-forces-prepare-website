import React, { useState } from "react";
import { Award, Play, FileText, CheckCircle } from "lucide-react";
import { FORCES_CONFIG } from "../data/forcesData";

export default function ForceDashboard({ user, selectedForce, selectedPost, setSelectedPost, onStartCbt }) {
  const forceObj = FORCES_CONFIG[selectedForce] || FORCES_CONFIG.army;
  const activePostObj = forceObj.posts.find((p) => p.title === selectedPost) || forceObj.posts[0];
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="space-y-8">
      <div className={`rounded-2xl p-6 md:p-8 bg-gradient-to-r ${forceObj.bannerGradient} border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4`}>
        <div>
          <span className="text-xs font-bold uppercase tracking-wider bg-black/30 px-3 py-1 rounded-full text-white">
            Personalized {forceObj.name} Dashboard
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mt-2">
            Welcome, {user?.name || "Cadet"}!
          </h2>
          <p className="text-xs md:text-sm text-white/85 mt-1">
            Active Post Page: <strong>{activePostObj.title}</strong> • Status: <strong>{activePostObj.status}</strong>
          </p>
        </div>

        <button
          onClick={() => onStartCbt(activePostObj.title)}
          className="bg-white hover:bg-emerald-300 text-slate-950 font-extrabold px-5 py-3 rounded-xl flex items-center gap-2 text-sm shadow-xl transition"
        >
          <Play className="w-4 h-4 fill-current" /> Start {activePostObj.title} CBT
        </button>
      </div>

      {/* ALL POSTS OF SELECTED FORCE */}
      <div>
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-emerald-400" />
          All {forceObj.name} Posts (Click any post to open its page)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {forceObj.posts.map((post) => {
            const isSelected = activePostObj.title === post.title;
            return (
              <div
                key={post.id}
                onClick={() => setSelectedPost(post.title)}
                className={`tactical-card p-5 rounded-2xl cursor-pointer border ${
                  isSelected ? "border-emerald-400 bg-emerald-950/25" : "border-slate-800"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">
                    {post.status}
                  </span>
                  <span className="text-[11px] text-amber-300">{post.deadline}</span>
                </div>
                <h4 className="font-bold text-white text-base mb-1">{post.title}</h4>
                <p className="text-xs text-slate-400 mb-4">Eligibility: {post.qualification}</p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPost(post.title);
                    onStartCbt(post.title);
                  }}
                  className="w-full py-2 rounded-lg bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-xs font-bold transition"
                >
                  Practice {post.title}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* DEDICATED SELECTED POST PAGE */}
      <div className="tactical-card rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <span className="text-xs text-emerald-400 font-bold uppercase">Selected Post Page</span>
            <h3 className="text-xl font-extrabold text-white">{activePostObj.title} — Details & Prep</h3>
          </div>
          <div className="flex gap-2">
            {[
              { id: "overview", label: "Vacancy Info" },
              { id: "syllabus", label: "Test Syllabus" },
              { id: "pastpapers", label: "Past Papers" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                  activeTab === t.id ? "bg-emerald-500 text-slate-950" : "bg-slate-900 text-slate-300"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {activeTab === "overview" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-300">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <p className="text-slate-400 mb-1">Required Qualification</p>
              <p className="text-sm font-bold text-white">{activePostObj.qualification}</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <p className="text-slate-400 mb-1">Available Seats</p>
              <p className="text-sm font-bold text-emerald-400">{activePostObj.seats}</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <p className="text-slate-400 mb-1">Last Date to Apply</p>
              <p className="text-sm font-bold text-amber-300">{activePostObj.deadline}</p>
            </div>
          </div>
        )}

        {activeTab === "syllabus" && (
          <div className="space-y-2 text-xs text-slate-300">
            <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-400" /> Verbal Intelligence (Series, Coding-Decoding, Analogy)</p>
            <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-400" /> Non-Verbal Intelligence (Matrices & Visual Patterns)</p>
            <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-400" /> Academic Test (English, Physics, Math, Pak Studies)</p>
          </div>
        )}

        {activeTab === "pastpapers" && (
          <div className="space-y-2 text-xs text-slate-300">
            <p className="flex items-center gap-2"><FileText className="w-4 h-4 text-amber-400" /> Most Repeated Initial Test Questions (2022–2026)</p>
            <p className="flex items-center gap-2"><FileText className="w-4 h-4 text-amber-400" /> Physical & Initial Medical Guidelines</p>
          </div>
        )}
      </div>
    </div>
  );
}