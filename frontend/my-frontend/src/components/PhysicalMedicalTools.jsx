import React, { useState } from "react";

export default function PhysicalMedicalTools() {
  const [height, setHeight] = useState(175);
  const [weight, setWeight] = useState(68);
  const [bmi, setBmi] = useState({ val: "22.2", status: "Normal / Fit" });
  const [checks, setChecks] = useState({ pushups: true, situps: true, run: false });

  const calculateBmi = () => {
    const val = (weight / Math.pow(height / 100, 2)).toFixed(1);
    const status = val < 18.5 ? "Underweight" : val > 25 ? "Overweight" : "Normal / Fit";
    setBmi({ val, status });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="tactical-card p-6 rounded-2xl space-y-4">
        <h3 className="text-lg font-bold text-white">BMI Calculator</h3>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-slate-400 block mb-1">Height (cm)</label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(Number(e.target.value))}
              className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm"
            />
          </div>
          <div>
            <label className="text-xs text-slate-400 block mb-1">Weight (kg)</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
              className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm"
            />
          </div>
        </div>
        <button
          onClick={calculateBmi}
          className="w-full py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs"
        >
          Calculate Medical Fitness
        </button>
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
          <span className="text-2xl font-extrabold text-white">{bmi.val}</span>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300">
            {bmi.status}
          </span>
        </div>
      </div>

      <div className="tactical-card p-6 rounded-2xl space-y-3">
        <h3 className="text-lg font-bold text-white">Physical Benchmark Checklist</h3>
        {[
          { k: "pushups", label: "Push-ups (22 Reps in 2 Mins)" },
          { k: "situps", label: "Sit-ups (25 Reps in 2 Mins)" },
          { k: "run", label: "1.6 km Running (Under 7:30)" },
        ].map((item) => (
          <div
            key={item.k}
            onClick={() => setChecks({ ...checks, [item.k]: !checks[item.k] })}
            className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center cursor-pointer"
          >
            <span className="text-xs font-semibold text-slate-200">{item.label}</span>
            <span
              className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                checks[item.k] ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-300"
              }`}
            >
              {checks[item.k] ? "Passed" : "Pending"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}