import React, { useState, useEffect } from "react";
import { Lock } from "lucide-react";
import { FORCES_CONFIG } from "../data/forcesData";

export default function ForceAuthForm({ selectedForce, setSelectedForce, initialPost, onAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    targetPost: initialPost || FORCES_CONFIG[selectedForce].posts[0].title,
  });

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      targetPost: initialPost || FORCES_CONFIG[selectedForce].posts[0].title,
    }));
  }, [selectedForce, initialPost]);

  const forceObj = FORCES_CONFIG[selectedForce];

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, force: selectedForce };
    try {
      const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";
      const res = await fetch(`http://localhost:5000${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.user) {
        onAuthSuccess(data.user);
        return;
      }
    } catch {
      // Instant offline fallback
    }
    onAuthSuccess({
      name: form.name || "Cadet Rehan",
      email: form.email || "cadet@pakforces.pk",
      force: selectedForce,
      targetPost: form.targetPost,
    });
  };

  return (
    <div className="max-w-lg mx-auto tactical-card rounded-2xl p-8 border border-emerald-500/30">
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="text-xs font-bold text-emerald-400 uppercase">
            Selected Force: {forceObj.name}
          </span>
          <h2 className="text-2xl font-extrabold text-white mt-1">
            {isLogin ? "Force Portal Login" : "Registration & Force Selection"}
          </h2>
        </div>
        <Lock className="w-7 h-7 text-emerald-400" />
      </div>

      {/* Quick Force Switch */}
      <div className="grid grid-cols-3 gap-2 mb-6 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
        {Object.keys(FORCES_CONFIG).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setSelectedForce(key)}
            className={`py-2 rounded-lg text-xs font-bold uppercase transition ${
              selectedForce === key ? "bg-emerald-500 text-slate-950" : "text-slate-400 hover:text-white"
            }`}
          >
            {key}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {!isLogin && (
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Muhammad Rehan"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-emerald-400 outline-none text-sm"
            />
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Email</label>
          <input
            type="email"
            required
            placeholder="cadet@pakforces.pk"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-emerald-400 outline-none text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
          <input
            type="password"
            required
            placeholder="••••••••"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-emerald-400 outline-none text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-emerald-400 mb-1">
            {forceObj.name} Target Post
          </label>
          <select
            value={form.targetPost}
            onChange={(e) => setForm({ ...form, targetPost: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-emerald-500/40 outline-none text-sm text-white"
          >
            {forceObj.posts.map((p) => (
              <option key={p.id} value={p.title}>
                {p.title} ({p.status})
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm transition"
        >
          {isLogin ? `Login to ${forceObj.name} Posts` : `Register & Open ${forceObj.name} Posts`}
        </button>
      </form>

      <p className="text-center text-xs text-slate-400 mt-5">
        {isLogin ? "New candidate? " : "Already registered? "}
        <button
          onClick={() => setIsLogin(!isLogin)}
          className="text-emerald-400 font-bold hover:underline"
        >
          {isLogin ? "Create Account" : "Login Here"}
        </button>
      </p>
    </div>
  );
}