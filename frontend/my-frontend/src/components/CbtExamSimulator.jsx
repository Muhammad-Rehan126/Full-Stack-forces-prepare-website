import React, { useState, useEffect } from "react";
import { CBT_QUESTIONS } from "../data/forcesData";

export default function CbtExamSimulator({ selectedPost, onFinishExam }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(600);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = () => {
    let correct = 0;
    CBT_QUESTIONS.forEach((q, i) => {
      if (answers[i] === q.correct) correct++;
    });
    const scorePct = Math.round((correct / CBT_QUESTIONS.length) * 100);
    onFinishExam(scorePct);
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 tactical-card rounded-2xl p-6 md:p-8 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
            <div>
              <span className="text-xs text-emerald-400 font-bold uppercase">{selectedPost}</span>
              <h3 className="text-lg font-bold text-white">
                {CBT_QUESTIONS[currentQ].category} — Q{currentQ + 1}/{CBT_QUESTIONS.length}
              </h3>
            </div>
            <div className="px-4 py-1.5 rounded-xl bg-red-500/15 border border-red-500/40 text-red-300 font-mono font-bold text-sm">
              ⏱ {mins}:{secs}
            </div>
          </div>

          <p className="text-base md:text-lg font-medium text-white mb-6">
            {CBT_QUESTIONS[currentQ].question}
          </p>

          <div className="space-y-3">
            {CBT_QUESTIONS[currentQ].options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => setAnswers({ ...answers, [currentQ]: idx })}
                className={`w-full text-left p-3.5 rounded-xl border text-sm transition flex items-center gap-3 ${
                  answers[currentQ] === idx
                    ? "bg-emerald-500/20 border-emerald-400 text-white font-semibold"
                    : "bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-600"
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold">
                  {String.fromCharCode(65 + idx)}
                </span>
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-6 mt-6 border-t border-slate-800">
          <button
            onClick={() => setFlagged({ ...flagged, [currentQ]: !flagged[currentQ] })}
            className="px-4 py-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold"
          >
            {flagged[currentQ] ? "★ Marked for Review" : "☆ Mark for Review"}
          </button>

          <div className="flex gap-2">
            <button
              disabled={currentQ === 0}
              onClick={() => setCurrentQ((c) => c - 1)}
              className="px-4 py-2 rounded-xl bg-slate-800 disabled:opacity-40 text-xs font-bold"
            >
              Prev
            </button>
            {currentQ < CBT_QUESTIONS.length - 1 ? (
              <button
                onClick={() => setCurrentQ((c) => c + 1)}
                className="px-5 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-extrabold"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="px-6 py-2 rounded-xl bg-amber-400 text-slate-950 text-xs font-extrabold"
              >
                Submit Test
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Question Navigation Grid */}
      <div className="tactical-card rounded-2xl p-6 space-y-5">
        <h4 className="font-bold text-white text-sm border-b border-slate-800 pb-3">Question Grid</h4>
        <div className="grid grid-cols-5 gap-2">
          {CBT_QUESTIONS.map((_, i) => {
            let cls = "bg-slate-800 text-slate-300";
            if (flagged[i]) cls = "bg-amber-500 text-slate-950 font-bold";
            else if (answers[i] !== undefined) cls = "bg-emerald-500 text-slate-950 font-bold";
            return (
              <button
                key={i}
                onClick={() => setCurrentQ(i)}
                className={`h-9 rounded-lg text-xs ${cls} ${currentQ === i ? "ring-2 ring-white" : ""}`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}