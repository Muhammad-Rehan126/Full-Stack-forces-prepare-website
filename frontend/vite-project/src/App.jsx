import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  Shield,
  Anchor,
  Plane,
  Briefcase,
  Clock,
  Layers,
  Activity,
  Sparkles,
  Sun,
  Moon,
  Settings,
  UserCheck,
  ArrowLeft,
  Lock,
  Unlock,
  Timer,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Award,
  Play,
  Video,
} from "lucide-react";
import "./index.css";

const PROGRESS_STORAGE_KEY = "pakforces_cadet_progress_v2";
const LEVELS = [1, 2, 3, 4, 5];
const SESSION_SECONDS = 300; // 5-minute timed session

const FORCES_DATA = {
  army: {
    id: "army",
    name: "PAK ARMY",
    commandTitle: "PAK ARMY COMMAND CENTER",
    subtitle: "PMA Long Course, TCC, AFNS, AMC, Clerk & Sepahi",
    image: "/images/army-bg.jpg",
    bannerClass: "from-emerald-950 via-teal-900 to-emerald-800 text-white",
    btnClass: "bg-emerald-500 hover:bg-emerald-600 text-white",
    accentText: "text-emerald-600 dark:text-emerald-400",
    cardClass: "force-card-army",
    Icon: Shield,
    posts: [
      {
        id: "pma",
        title: "PMA Long Course",
        qual: "FA / FSc or equivalent with minimum 50–60% marks (hopefuls awaiting result eligible per PMA rules)",
        age: "17 to 22 years (serving Army soldiers: 17 to 23 years)",
        height: "Minimum 5 ft 4 in (162.5 cm) for male candidates",
        stages: "Initial Intelligence (Verbal & Non-Verbal), Academic MCQs, Physical Test & ISSB",
        seats: "1,200+",
        lastDate: "15 Dec 2026",
        status: "Active",
      },
      {
        id: "tcc",
        title: "TCC (Technical Cadet Course)",
        qual: "FSc Pre-Engineering with minimum 60% marks",
        age: "17 to 21 years",
        height: "Minimum 5 ft 4 in (162.5 cm)",
        stages: "Initial Test, Engineering Academic MCQs, Physical Test & ISSB",
        seats: "350+",
        lastDate: "20 Dec 2026",
        status: "Active",
      },
      {
        id: "afns",
        title: "AFNS (Armed Forces Nursing Service)",
        qual: "FSc Pre-Medical with minimum 50–60% marks",
        age: "17 to 25 years (Unmarried Female)",
        height: "Minimum 5 ft (152.4 cm)",
        stages: "Initial Intelligence & Academic Test, Medical & Interview",
        seats: "600+",
        lastDate: "28 Dec 2026",
        status: "Active",
      },
      {
        id: "amc",
        title: "AMC (Army Medical Corps)",
        qual: "MBBS / Pre-Medical with PMDC registration",
        age: "Up to 28 years",
        height: "Standard Army medical & height criteria",
        stages: "Initial Written/Interview, Medical Examination & Selection Board",
        seats: "250+",
        lastDate: "05 Jan 2027",
        status: "Active",
      },
      {
        id: "clerk",
        title: "Clerk",
        qual: "Intermediate (FA / FSc / ICS)",
        age: "17.5 to 23 years",
        height: "Minimum 5 ft 3 in (160 cm)",
        stages: "Initial Test, Typing/Computer Test, Physical & Medical",
        seats: "400+",
        lastDate: "12 Jan 2027",
        status: "Active",
      },
      {
        id: "sepahi",
        title: "Sepahi (Soldier)",
        qual: "Matric (Science / Arts)",
        age: "17.5 to 23 years",
        height: "Minimum 5 ft 6 in (167.6 cm)",
        stages: "Physical Test (Run, Push-ups, Sit-ups), Written Test & Medical",
        seats: "1,500+",
        lastDate: "18 Jan 2027",
        status: "Active",
      },
    ],
  },
  navy: {
    id: "navy",
    name: "PAK NAVY",
    commandTitle: "PAK NAVY COMMAND CENTER",
    subtitle: "PN Cadet, Marine Sailor, Technical Sailor & SSC Officers",
    image: "/images/navy-bg.jpg",
    bannerClass: "from-sky-950 via-blue-900 to-cyan-800 text-white",
    btnClass: "bg-sky-500 hover:bg-sky-600 text-white",
    accentText: "text-sky-600 dark:text-sky-400",
    cardClass: "force-card-navy",
    Icon: Anchor,
    posts: [
      {
        id: "pn-cadet",
        title: "PN Cadet (Permanent Commission)",
        qual: "FSc / ICS with Physics & Math (minimum 60% marks)",
        age: "16.5 to 21 years",
        height: "Minimum 5 ft 4 in (162.5 cm)",
        stages: "Intelligence Test, Academic MCQs, Physical, Medical & ISSB",
        seats: "450+",
        lastDate: "18 Dec 2026",
        status: "Active",
      },
      {
        id: "marine-sailor",
        title: "Marine Sailor",
        qual: "Matric Science with minimum 60% marks",
        age: "17 to 21 years",
        height: "Minimum 5 ft 6 in (167.6 cm)",
        stages: "Initial Test, Physical & Swim Fitness, Medical & Interview",
        seats: "500+",
        lastDate: "24 Dec 2026",
        status: "Active",
      },
      {
        id: "technical-sailor",
        title: "Technical Sailor",
        qual: "Matric Science with minimum 65% marks",
        age: "17 to 21 years",
        height: "Minimum 5 ft 6 in (167.6 cm)",
        stages: "Initial Intelligence & Technical MCQs, Physical & Medical",
        seats: "550+",
        lastDate: "30 Dec 2026",
        status: "Active",
      },
      {
        id: "ssc-navy",
        title: "Short Service Commission (SSC)",
        qual: "BS / BE / Master's degree with minimum 2.5 CGPA or 60% marks",
        age: "Up to 28–30 years",
        height: "Minimum 5 ft 4 in (162.5 cm)",
        stages: "Written/Intelligence Screening, Medical & Selection Board",
        seats: "200+",
        lastDate: "10 Jan 2027",
        status: "Active",
      },
    ],
  },
  airforce: {
    id: "airforce",
    name: "PAK AIR FORCE",
    commandTitle: "PAK AIR FORCE COMMAND CENTER",
    subtitle: "GD Pilot, Aeronautical Engg, Airmen & Logistics/Admin",
    image: "/images/airforce-bg.jpg",
    bannerClass: "from-amber-950 via-yellow-900 to-amber-800 text-white",
    btnClass: "bg-amber-400 hover:bg-amber-500 text-slate-950",
    accentText: "text-amber-600 dark:text-amber-400",
    cardClass: "force-card-airforce",
    Icon: Plane,
    posts: [
      {
        id: "gd-pilot",
        title: "GD Pilot (General Duty Pilot)",
        qual: "FA / FSc / ICS with minimum 60% marks",
        age: "16.5 to 22 years",
        height: "Minimum 5 ft 4 in (162.5 cm) & strict aviation eyesight",
        stages: "Intelligence Test, Academic MCQs, Medical, Physical & ISSB",
        seats: "300+",
        lastDate: "22 Dec 2026",
        status: "Active",
      },
      {
        id: "aero-engg",
        title: "Aeronautical Engineering",
        qual: "FSc Pre-Engineering with minimum 60% marks",
        age: "16.5 to 22 years",
        height: "Minimum 5 ft 4 in (162.5 cm)",
        stages: "Intelligence & Engineering MCQs, Medical & ISSB",
        seats: "220+",
        lastDate: "27 Dec 2026",
        status: "Active",
      },
      {
        id: "airmen",
        title: "Airmen",
        qual: "Matric Science with minimum 60% marks",
        age: "16 to 22 years",
        height: "Minimum 5 ft 4 in (162.5 cm)",
        stages: "Initial Test, Physical Test, Medical & Interview",
        seats: "750+",
        lastDate: "08 Jan 2027",
        status: "Active",
      },
      {
        id: "logistics-admin",
        title: "Logistics & Admin",
        qual: "Intermediate (FA / FSc / ICS) with minimum 60% marks",
        age: "16.5 to 22 years",
        height: "Minimum 5 ft 4 in (162.5 cm)",
        stages: "Initial Intelligence & Academic Test, Medical & ISSB",
        seats: "280+",
        lastDate: "15 Jan 2027",
        status: "Active",
      },
    ],
  },
};

const VACANCIES_LIST = [
  {
    id: "v1",
    force: "army",
    forceName: "PAK ARMY",
    post: "PMA Long Course",
    qual: "FA / FSc or equivalent with minimum 50–60% marks",
    age: "17–22 Yrs",
    seats: "1,200+",
    lastDate: "15 Dec 2026",
  },
  {
    id: "v2",
    force: "navy",
    forceName: "PAK NAVY",
    post: "PN Cadet (Permanent Commission)",
    qual: "FSc / ICS with Physics & Math (60%+)",
    age: "16.5–21 Yrs",
    seats: "450+",
    lastDate: "18 Dec 2026",
  },
  {
    id: "v3",
    force: "airforce",
    forceName: "PAK AIR FORCE",
    post: "GD Pilot (General Duty Pilot)",
    qual: "FA / FSc / ICS with minimum 60% marks",
    age: "16.5–22 Yrs",
    seats: "300+",
    lastDate: "22 Dec 2026",
  },
  {
    id: "v4",
    force: "army",
    forceName: "PAK ARMY",
    post: "AFNS (Armed Forces Nursing Service)",
    qual: "FSc Pre-Medical with minimum 50–60% marks",
    age: "17–25 Yrs",
    seats: "600+",
    lastDate: "28 Dec 2026",
  },
];

const GUIDANCE_SHORT_VIDEO = {
  title: "Cadet Guidance: Initial Test, 5-Level MCQs, CBT & Medical",
  duration: "02:45 Guidance Short",
  src: "/videos/guidance.mp4",
  tips: [
    "Har level mein 320 MCQs hain — timer ke saath solve karein aur session complete hone par progress report dekhein.",
    "Kam az kam 60% score par agla level unlock hota hai aur aapki progress browser mein save rehti hai.",
    "Initial test ke saath Physical/BMI standards aur CBT speed par rozana practice karein.",
  ],
};

// Academic & Intelligence question bank (Nazam Sattar Khokhar Super Excellent Academic Intelligence style)
const ACADEMIC_INTELLIGENCE_BANK = {
  "Verbal Intelligence": [
    { q: "Complete the number series: 3, 6, 12, 24, 48, ?", options: ["72", "84", "96", "108"], ans: 2, exp: "48 x 2 = 96." },
    { q: "Book is to Reading as Knife is to:", options: ["Writing", "Cutting", "Drawing", "Cooking"], ans: 1, exp: "Knife is used for cutting." },
    { q: "Next number in 5, 10, 20, 35, 55, ?:", options: ["75", "80", "85", "90"], ans: 1, exp: "Differences +5, +10, +15, +20, +25 -> 80." },
    { q: "Odd word out: Captain, Major, Colonel, Admiral, Brigadier", options: ["Captain", "Major", "Admiral", "Brigadier"], ans: 2, exp: "Admiral is Navy; others are Army ranks." },
  ],
  "Non-Verbal Intelligence": [
    { q: "Rotating an upward arrow 90 degrees clockwise points:", options: ["Left", "Right", "Down", "Up"], ans: 1, exp: "90 deg clockwise from Up is Right." },
    { q: "Next dot count in 2, 4, 8, 16, ?:", options: ["20", "24", "30", "32"], ans: 3, exp: "Doubles each step -> 32." },
    { q: "Water image of a dot above a horizontal line puts the dot:", options: ["Above", "Below", "Left", "Right"], ans: 1, exp: "Water image flips top and bottom." },
    { q: "Odd shape out: Square, Rectangle, Rhombus, Triangle", options: ["Square", "Rectangle", "Rhombus", "Triangle"], ans: 3, exp: "Triangle has 3 sides; others have 4." },
  ],
  Physics: [
    { q: "SI unit of force is:", options: ["Joule", "Newton", "Pascal", "Watt"], ans: 1, exp: "Force is measured in Newton." },
    { q: "Formula for Ohm's Law is:", options: ["V = I / R", "V = I * R", "P = V * R", "R = I * V"], ans: 1, exp: "V = IR." },
    { q: "Time period of a simple pendulum depends on:", options: ["Mass", "Length & g", "Color", "Weight"], ans: 1, exp: "T = 2*pi*sqrt(L/g)." },
    { q: "Wave that travels through vacuum:", options: ["Sound", "Light", "Water", "Seismic"], ans: 1, exp: "Light travels through vacuum." },
  ],
  Mathematics: [
    { q: "What is 25% of 240?", options: ["48", "50", "60", "75"], ans: 2, exp: "0.25 x 240 = 60." },
    { q: "If 3x + 6 = 21, what is x?", options: ["3", "4", "5", "6"], ans: 2, exp: "3x = 15 => x = 5." },
    { q: "Area of triangle with base 10 cm and height 6 cm:", options: ["60 sq cm", "30 sq cm", "16 sq cm", "20 sq cm"], ans: 1, exp: "1/2 x 10 x 6 = 30 sq cm." },
    { q: "Square root of 144 is:", options: ["11", "12", "13", "14"], ans: 1, exp: "12 x 12 = 144." },
  ],
  "General Knowledge": [
    { q: "Capital city of Pakistan is:", options: ["Karachi", "Lahore", "Islamabad", "Rawalpindi"], ans: 2, exp: "Islamabad is the capital." },
    { q: "Highest peak in Pakistan is:", options: ["Nanga Parbat", "K2", "Rakaposhi", "Tirich Mir"], ans: 1, exp: "K2 (8,611 m)." },
    { q: "National poet of Pakistan is:", options: ["Faiz", "Allama Iqbal", "Mir", "Faraz"], ans: 1, exp: "Allama Muhammad Iqbal." },
    { q: "Longest river flowing through Pakistan is:", options: ["Jhelum", "Chenab", "Indus", "Ravi"], ans: 2, exp: "Indus River." },
  ],
  English: [
    { q: "Synonym of 'DILIGENT' is:", options: ["Lazy", "Hardworking", "Careless", "Reluctant"], ans: 1, exp: "Diligent means hardworking." },
    { q: "Antonym of 'EXPAND' is:", options: ["Widen", "Contract", "Increase", "Stretch"], ans: 1, exp: "Opposite of expand is contract." },
    { q: "He has been serving ___ the forces since 2022.", options: ["in", "at", "on", "to"], ans: 0, exp: "Serving in the forces." },
    { q: "Correct spelling is:", options: ["Acknowlegment", "Acknowledgment", "Acknowladgment", "Aknoladgment"], ans: 1, exp: "Acknowledgment." },
  ],
};

function generateLevelQuestionBank(forceId, postTitle, level, count = 320) {
  const total = Math.min(350, Math.max(300, count));
  const subjects = Object.keys(ACADEMIC_INTELLIGENCE_BANK);
  return Array.from({ length: total }, (_, idx) => {
    const subject = subjects[idx % subjects.length];
    const pool = ACADEMIC_INTELLIGENCE_BANK[subject];
    const item = pool[idx % pool.length];
    return {
      id: `${forceId}-${postTitle}-L${level}-${idx + 1}`,
      number: idx + 1,
      level,
      subject,
      question: `L${level} [${subject}]: ${item.q}`,
      options: item.options,
      correctAnswer: item.ans,
      explanation: item.exp,
    };
  });
}

function loadSavedProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeRoute, setActiveRoute] = useState("home"); // home | login | levels | progress | cbt | medical | dashboard | vacancies | video
  const [selectedForce, setSelectedForce] = useState("army");
  const [selectedPost, setSelectedPost] = useState("PMA Long Course");
  const [cadetName, setCadetName] = useState("");
  const [cadetEmail, setCadetEmail] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showFiveMinModal, setShowFiveMinModal] = useState(false);

  const [progressMap, setProgressMap] = useState(loadSavedProgress);
  const [latestProgressReport, setLatestProgressReport] = useState(null);

  // Command level state
  const [activeLevel, setActiveLevel] = useState(1);
  const [subjectFilter, setSubjectFilter] = useState("All");
  const [pageIdx, setPageIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(SESSION_SECONDS);
  const [lockNotice, setLockNotice] = useState("");

  // CBT state
  const [cbtIdx, setCbtIdx] = useState(0);
  const [cbtAnswers, setCbtAnswers] = useState({});
  const [cbtSecs, setCbtSecs] = useState(600);
  const [cbtSubmitted, setCbtSubmitted] = useState(false);

  // Physical & BMI state
  const [heightCm, setHeightCm] = useState(175);
  const [weightKg, setWeightKg] = useState(68);
  const [fitness, setFitness] = useState({ eyesight: true, run1600m: true, pushups: false });

  // Login form state
  const [loginPost, setLoginPost] = useState("PMA Long Course");
  const [loginName, setLoginName] = useState("");
  const [loginEmail, setLoginEmail] = useState("");

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progressMap));
    } catch {
      // ignore storage errors
    }
  }, [progressMap]);

  useEffect(() => {
    if (isLoggedIn) return;
    const timer = setTimeout(() => setShowFiveMinModal(true), 300000);
    return () => clearTimeout(timer);
  }, [isLoggedIn]);

  const forceConfig = FORCES_DATA[selectedForce] || FORCES_DATA.army;
  const postDetails =
    forceConfig.posts.find((p) => p.title === selectedPost) || forceConfig.posts[0];

  const progressKey = `${selectedForce}-${selectedPost}`;
  const currentProgress = progressMap[progressKey] || {
    unlockedLevel: 1,
    completedLevels: [],
    scores: {},
  };

  const openForceLogin = (forceId) => {
    const f = FORCES_DATA[forceId] || FORCES_DATA.army;
    setSelectedForce(forceId);
    setLoginPost(f.posts[0].title);
    setShowFiveMinModal(false);
    setActiveRoute("login");
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const cleanName = loginName.trim();
    const key = `${selectedForce}-${loginPost}`;
    const resumeLevel = progressMap[key]?.unlockedLevel || 1;

    setSelectedPost(loginPost);
    setCadetName(cleanName);
    setCadetEmail(loginEmail.trim());
    setIsLoggedIn(true);
    setActiveLevel(resumeLevel);
    setPageIdx(0);
    setSelectedAnswers({});
    setSecondsLeft(SESSION_SECONDS);
    setLockNotice("");
    setActiveRoute("levels");
  };

  const questionBank = useMemo(
    () => generateLevelQuestionBank(selectedForce, selectedPost, activeLevel, 320),
    [selectedForce, selectedPost, activeLevel]
  );

  const filteredQuestions = useMemo(
    () =>
      subjectFilter === "All"
        ? questionBank
        : questionBank.filter((q) => q.subject === subjectFilter),
    [questionBank, subjectFilter]
  );

  const PER_PAGE = 10;
  const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / PER_PAGE));
  const currentQuestions = filteredQuestions.slice(
    pageIdx * PER_PAGE,
    pageIdx * PER_PAGE + PER_PAGE
  );

  const finalizeLevelSession = useCallback(() => {
    const attemptedCount = Object.keys(selectedAnswers).length;
    let correctCount = 0;
    questionBank.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctAnswer) correctCount += 1;
    });

    const basis = attemptedCount > 0 ? attemptedCount : 20;
    const scorePct = Math.min(100, Math.round((correctCount / basis) * 100));
    const passed = scorePct >= 60;

    const nextUnlocked = passed
      ? Math.min(5, Math.max(currentProgress.unlockedLevel, activeLevel + 1))
      : currentProgress.unlockedLevel;

    setProgressMap((prev) => {
      const existing = prev[progressKey] || {
        unlockedLevel: 1,
        completedLevels: [],
        scores: {},
      };
      const best = Math.max(existing.scores[activeLevel] || 0, scorePct);
      const nextDone = passed
        ? Array.from(new Set([...existing.completedLevels, activeLevel]))
        : existing.completedLevels;
      const nextUnl = passed
        ? Math.min(5, Math.max(existing.unlockedLevel, activeLevel + 1))
        : existing.unlockedLevel;

      return {
        ...prev,
        [progressKey]: {
          unlockedLevel: nextUnl,
          completedLevels: nextDone,
          scores: { ...existing.scores, [activeLevel]: best },
        },
      };
    });

    setLatestProgressReport({
      forceName: forceConfig.name,
      postTitle: selectedPost,
      level: activeLevel,
      scorePct,
      attempted: attemptedCount,
      totalCount: questionBank.length,
      passed,
      unlockedLevel: nextUnlocked,
    });

    setActiveRoute("progress");
  }, [
    selectedAnswers,
    questionBank,
    currentProgress.unlockedLevel,
    activeLevel,
    progressKey,
    forceConfig.name,
    selectedPost,
  ]);

  useEffect(() => {
    if (activeRoute !== "levels") return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          finalizeLevelSession();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [activeRoute, finalizeLevelSession]);

  useEffect(() => {
    if (activeRoute !== "cbt" || cbtSubmitted || cbtSecs <= 0) return;
    const t = setInterval(() => setCbtSecs((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [activeRoute, cbtSubmitted, cbtSecs]);

  const cbtQuestions = useMemo(
    () => generateLevelQuestionBank(selectedForce, selectedPost, 1, 320).slice(0, 10),
    [selectedForce, selectedPost]
  );

  const bmi = Number((weightKg / Math.pow(heightCm / 100, 2)).toFixed(1));
  const bmiStatus = bmi < 18.5 ? "Underweight" : bmi > 25 ? "Overweight" : "Standard Fit";

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="cmd-shell">
      {/* TOP RED LIVE VACANCIES TICKER + VIEW ALL JOBS */}
      <div className="bg-[#991b1b] text-white py-1.5 px-4 text-xs flex items-center gap-3 overflow-hidden">
        <span className="font-extrabold uppercase tracking-wider shrink-0 bg-red-950/60 px-2 py-0.5 rounded text-[11px]">
          LIVE VACANCIES
        </span>

        <div className="flex-1 overflow-hidden whitespace-nowrap">
          <div className="animate-vacancy-ticker text-xs">
            {[...VACANCIES_LIST, ...VACANCIES_LIST].map((v, idx) => (
              <span key={`${v.id}-${idx}`} className="mx-6">
                <strong>{v.forceName}:</strong> {v.post} ({v.qual}) — Last Date:{" "}
                <span className="underline font-bold">{v.lastDate}</span>
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setActiveRoute("vacancies")}
          className="px-3 py-1 rounded bg-white text-[#991b1b] hover:bg-amber-100 font-extrabold text-[11px] shrink-0 cursor-pointer"
        >
          View All Jobs
        </button>
      </div>

      {/* CLEAN NAVBAR */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-white/90 dark:bg-[#070b0e]/90 border-b border-slate-200 dark:border-white/10 px-5 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveRoute("home")}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <span className="w-9 h-9 rounded-lg bg-emerald-600 text-white font-extrabold text-xs flex items-center justify-center">
              PF
            </span>
            <div>
              <div className="font-extrabold text-sm tracking-wide">PAKFORCES COMMAND</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                READINESS: {Math.min(100, currentProgress.completedLevels.length * 20)}% • LEVEL:{" "}
                {currentProgress.unlockedLevel}/5
              </div>
            </div>
          </button>

          <nav className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
            {[
              { id: "home", label: "Home" },
              { id: "dashboard", label: "Dashboard" },
              { id: "vacancies", label: "Live Vacancies" },
              { id: "cbt", label: "CBT Simulator" },
              { id: "medical", label: "Medical & BMI" },
              { id: "video", label: "Short Guide" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveRoute(item.id)}
                className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                  activeRoute === item.id
                    ? "bg-emerald-600 text-white font-extrabold"
                    : "bg-slate-100 dark:bg-white/5 hover:bg-emerald-500/15"
                }`}
              >
                {item.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setActiveRoute("dashboard")}
              className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 flex items-center gap-1 cursor-pointer"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Settings</span>
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 flex items-center gap-1.5 cursor-pointer"
            >
              {darkMode ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-slate-700" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>

            {isLoggedIn && cadetName ? (
              <button
                type="button"
                onClick={() => setActiveRoute("dashboard")}
                className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold flex items-center gap-1.5 cursor-pointer"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>{cadetName}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => openForceLogin(selectedForce)}
                className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold cursor-pointer"
              >
                Cadet Login
              </button>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 py-7 space-y-7">
        {/* 1. HOME */}
        {activeRoute === "home" && (
          <>
            <div className="text-center space-y-2.5 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                <Sparkles className="w-3.5 h-3.5" />
                <span>NEXT-GEN ISSB &amp; INITIAL TEST PREPARATION</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                Select Your Force &amp; Launch Your{" "}
                <span className="text-emerald-600 dark:text-emerald-400">Command Career</span>
              </h1>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                Aage barhne ke liye kisi bhi force card par click karein — login ke baad post select karein, 5 levels unlock karein aur 300–350 MCQs/level practice karein.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {Object.values(FORCES_DATA).map((f) => {
                const ForceIcon = f.Icon;
                return (
                  <div
                    key={f.id}
                    onClick={() => openForceLogin(f.id)}
                    className={`cmd-surface ${f.cardClass} rounded-2xl p-5 flex flex-col justify-between cursor-pointer`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/10 flex items-center justify-center">
                          <ForceIcon className={`w-5 h-5 ${f.accentText}`} />
                        </div>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-white/10">
                          {f.posts.length} Live Posts
                        </span>
                      </div>

                      <h3 className="text-lg font-extrabold">{f.name}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{f.subtitle}</p>

                      <div className="mt-4 space-y-1.5 text-xs">
                        {f.posts.slice(0, 2).map((p) => (
                          <div
                            key={p.id}
                            className="flex items-center justify-between py-1.5 border-b border-slate-200/80 dark:border-white/10"
                          >
                            <span className="font-medium">• {p.title}</span>
                            <span className={`font-bold ${f.accentText}`}>{p.status}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      className={`mt-5 w-full py-2.5 px-3 rounded-lg text-xs font-extrabold cursor-pointer transition ${f.btnClass}`}
                    >
                      Select {f.name} &amp; Login →
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div
                onClick={() => setActiveRoute("vacancies")}
                className="cmd-surface rounded-2xl p-4 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-extrabold mb-1.5">
                    <span className="flex items-center gap-1.5">
                      <Briefcase className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      Live Vacancy Radar
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                      Live
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Instant alerts &amp; post-wise eligibility criteria.
                  </p>
                </div>
                <div className="mt-2.5 text-[11px] font-extrabold text-emerald-600 dark:text-emerald-400 flex items-center justify-end gap-1">
                  <span>Open</span>
                  <span className="cmd-arrow">→</span>
                </div>
              </div>

              <div
                onClick={() => setActiveRoute("cbt")}
                className="cmd-surface rounded-2xl p-4 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-extrabold mb-1.5">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                      Real CBT Simulator
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-sky-500/15 text-sky-700 dark:text-sky-300">
                      Timed
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Verbal, Non-Verbal &amp; Academic MCQs with timer.
                  </p>
                </div>
                <div className="mt-2.5 text-[11px] font-extrabold text-sky-600 dark:text-sky-400 flex items-center justify-end gap-1">
                  <span>Start</span>
                  <span className="cmd-arrow">→</span>
                </div>
              </div>

              <div
                onClick={() => setActiveRoute("levels")}
                className="cmd-surface rounded-2xl p-4 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-extrabold mb-1.5">
                    <span className="flex items-center gap-1.5">
                      <Layers className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                      5-Level MCQ Bank
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-amber-400/20 text-amber-800 dark:text-amber-300">
                      320/Lvl
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Locked progression with saved level score.
                  </p>
                </div>
                <div className="mt-2.5 text-[11px] font-extrabold text-amber-600 dark:text-amber-400 flex items-center justify-end gap-1">
                  <span>Practice</span>
                  <span className="cmd-arrow">→</span>
                </div>
              </div>

              <div
                onClick={() => setActiveRoute("medical")}
                className="cmd-surface rounded-2xl p-4 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-extrabold mb-1.5">
                    <span className="flex items-center gap-1.5">
                      <Activity className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      Physical &amp; BMI Lab
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                      BMI {bmi}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Height/Weight medical standard &amp; fitness check.
                  </p>
                </div>
                <div className="mt-2.5 text-[11px] font-extrabold text-emerald-600 dark:text-emerald-400 flex items-center justify-end gap-1">
                  <span>Check</span>
                  <span className="cmd-arrow">→</span>
                </div>
              </div>
            </div>
          </>
        )}

        {/* 2. SPLIT FORCE LOGIN PAGE */}
        {activeRoute === "login" && (
          <div className="cmd-surface rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
            <div
              className="min-h-[300px] p-7 flex flex-col justify-between text-white"
              style={{
                backgroundImage: `linear-gradient(180deg, rgba(7, 11, 14, 0.5), rgba(7, 11, 14, 0.92)), url("${forceConfig.image}")`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <span className="w-fit text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white/15 border border-white/25">
                {forceConfig.name}
              </span>
              <div>
                <h2 className="text-2xl font-extrabold">{forceConfig.name} Cadet Login</h2>
                <p className="text-xs text-slate-200 mt-1">{forceConfig.subtitle}</p>
              </div>
            </div>

            <form onSubmit={handleLoginSubmit} className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-extrabold">{forceConfig.name} Post &amp; Login</h3>
                <button
                  type="button"
                  onClick={() => setActiveRoute("home")}
                  className={`text-xs font-bold flex items-center gap-1 cursor-pointer ${forceConfig.accentText}`}
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to Forces
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1.5">Select {forceConfig.name} Post</label>
                <select
                  value={loginPost}
                  onChange={(e) => setLoginPost(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-black/35 border border-slate-300 dark:border-white/15 text-xs font-semibold"
                >
                  {forceConfig.posts.map((p) => (
                    <option key={p.id} value={p.title}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1.5">Cadet Name</label>
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={loginName}
                  onChange={(e) => setLoginName(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-black/35 border border-slate-300 dark:border-white/15 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1.5">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="cadet@example.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-black/35 border border-slate-300 dark:border-white/15 text-xs"
                />
              </div>

              <button
                type="submit"
                className={`w-full py-3 rounded-xl font-extrabold text-xs cursor-pointer transition ${forceConfig.btnClass}`}
              >
                Login &amp; Enter {loginPost} →
              </button>
            </form>
          </div>
        )}

        {/* 3. COMMAND AREA: 5 LOCKED LEVELS + 320 MCQS/LEVEL + TIMER */}
        {activeRoute === "levels" && (
          <div className="space-y-5">
            <div className={`rounded-2xl p-6 bg-gradient-to-r ${forceConfig.bannerClass} flex flex-wrap items-center justify-between gap-4`}>
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider opacity-90">
                  {forceConfig.commandTitle} {cadetName ? `• CADET ${cadetName.toUpperCase()}` : ""}
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold mt-1">
                  {selectedPost} — Command Prep Area
                </h2>
                <p className="text-xs opacity-90 mt-1">
                  Qualification: {postDetails.qual} • Age: {postDetails.age}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="px-3.5 py-2 rounded-xl bg-black/35 border border-white/20 flex items-center gap-1.5 font-mono text-xs font-extrabold">
                  <Timer className="w-4 h-4 text-amber-300" />
                  <span>
                    {mins}:{secs}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveRoute("dashboard")}
                  className="px-4 py-2 rounded-xl bg-white text-slate-900 font-extrabold text-xs cursor-pointer"
                >
                  Dashboard
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {LEVELS.map((lvl) => {
                const isUnlocked = lvl <= currentProgress.unlockedLevel;
                const isDone = currentProgress.completedLevels.includes(lvl);
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => {
                      if (!isUnlocked) {
                        setLockNotice(
                          `Security Lock: Level ${lvl} abhi locked hai! Pehle Level ${currentProgress.unlockedLevel} pass (≥60%) karein.`
                        );
                        return;
                      }
                      setLockNotice("");
                      setActiveLevel(lvl);
                      setPageIdx(0);
                      setSelectedAnswers({});
                      setSecondsLeft(SESSION_SECONDS);
                    }}
                    className={`cmd-surface rounded-xl p-3.5 text-left cursor-pointer ${
                      activeLevel === lvl ? "ring-2 ring-emerald-500" : ""
                    } ${!isUnlocked ? "opacity-65" : ""}`}
                  >
                    <div className="flex items-center justify-between text-xs font-extrabold">
                      <span>Level {lvl}</span>
                      {isUnlocked ? (
                        <Unlock className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <Lock className="w-4 h-4 text-red-500" />
                      )}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                      {isDone
                        ? `Passed (${currentProgress.scores[lvl]}%)`
                        : isUnlocked
                        ? "Unlocked • 320 MCQs"
                        : "Locked"}
                    </div>
                  </button>
                );
              })}
            </div>

            {lockNotice && (
              <div className="p-3.5 rounded-xl bg-amber-500/15 border border-amber-500/40 text-xs font-bold text-amber-800 dark:text-amber-300">
                {lockNotice}
              </div>
            )}

            <div className="cmd-surface rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "All",
                    "Verbal Intelligence",
                    "Non-Verbal Intelligence",
                    "Physics",
                    "Mathematics",
                    "General Knowledge",
                    "English",
                  ].map((sub) => (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => {
                        setSubjectFilter(sub);
                        setPageIdx(0);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                        subjectFilter === sub ? forceConfig.btnClass : "bg-slate-100 dark:bg-white/10"
                      }`}
                    >
                      {sub}
                    </button>
                  ))}
                </div>
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  {questionBank.length} MCQs (Level {activeLevel})
                </span>
              </div>

              <div className="space-y-3">
                {currentQuestions.map((q) => (
                  <div
                    key={q.id}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-black/30 border border-slate-200 dark:border-white/10 space-y-2.5"
                  >
                    <p className="text-xs sm:text-sm font-bold">
                      <span className={`${forceConfig.accentText} mr-1.5`}>Q{q.number}.</span>
                      {q.question}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, idx) => {
                        const chosen = selectedAnswers[q.id] === idx;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() =>
                              setSelectedAnswers((prev) => ({ ...prev, [q.id]: idx }))
                            }
                            className={`p-2.5 rounded-lg text-left text-xs border flex items-center justify-between cursor-pointer ${
                              chosen
                                ? "bg-emerald-500/15 border-emerald-500 font-bold"
                                : "bg-white dark:bg-black/25 border-slate-200 dark:border-white/10"
                            }`}
                          >
                            <span>
                              <strong>{String.fromCharCode(65 + idx)}.</strong> {opt}
                            </span>
                            {chosen && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={pageIdx === 0}
                    onClick={() => setPageIdx((p) => Math.max(0, p - 1))}
                    className="px-3.5 py-1.5 rounded-lg bg-slate-200 dark:bg-white/10 font-bold disabled:opacity-40 cursor-pointer"
                  >
                    ← Prev 10
                  </button>
                  <span className="font-bold">
                    Page {pageIdx + 1} of {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={pageIdx >= totalPages - 1}
                    onClick={() => setPageIdx((p) => Math.min(totalPages - 1, p + 1))}
                    className="px-3.5 py-1.5 rounded-lg bg-slate-200 dark:bg-white/10 font-bold disabled:opacity-40 cursor-pointer"
                  >
                    Next 10 →
                  </button>
                </div>

                <button
                  type="button"
                  onClick={finalizeLevelSession}
                  className={`px-5 py-2.5 rounded-xl font-extrabold cursor-pointer ${forceConfig.btnClass}`}
                >
                  Finish Level {activeLevel} &amp; View Progress →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 4. AUTOMATIC PROGRESS PAGE AFTER COMPLETION */}
        {activeRoute === "progress" && (
          <div className="cmd-surface rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-5">
              <div>
                <span className={`text-xs font-extrabold uppercase ${forceConfig.accentText}`}>
                  {(latestProgressReport?.forceName || forceConfig.name)} •{" "}
                  {latestProgressReport?.postTitle || selectedPost}
                </span>
                <h2 className="text-2xl font-extrabold mt-1 flex items-center gap-2">
                  <Award className="w-6 h-6 text-amber-500" />
                  Level {latestProgressReport?.level || activeLevel} Progress Report
                </h2>
              </div>

              {latestProgressReport?.passed ? (
                <span className="px-4 py-1.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> PASSED (≥ 60%)
                </span>
              ) : (
                <span className="px-4 py-1.5 rounded-full bg-red-500/15 text-red-700 dark:text-red-300 text-xs font-extrabold flex items-center gap-1.5">
                  <XCircle className="w-4 h-4" /> NEEDS ≥ 60% TO UNLOCK NEXT
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-slate-100 dark:bg-black/30">
                <div className="text-xs text-slate-500 dark:text-slate-400">Score</div>
                <div className="text-3xl font-extrabold mt-1">
                  {latestProgressReport?.scorePct ?? 0}%
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-100 dark:bg-black/30">
                <div className="text-xs text-slate-500 dark:text-slate-400">Attempted</div>
                <div className="text-3xl font-extrabold mt-1">
                  {latestProgressReport?.attempted ?? 0} / {latestProgressReport?.totalCount ?? 320}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-100 dark:bg-black/30">
                <div className="text-xs text-slate-500 dark:text-slate-400">Unlocked Level</div>
                <div className="text-3xl font-extrabold mt-1 text-emerald-600 dark:text-emerald-400">
                  Level {latestProgressReport?.unlockedLevel || currentProgress.unlockedLevel}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const targetLvl = latestProgressReport?.passed
                    ? latestProgressReport.unlockedLevel
                    : activeLevel;
                  setActiveLevel(targetLvl);
                  setPageIdx(0);
                  setSelectedAnswers({});
                  setSecondsLeft(SESSION_SECONDS);
                  setActiveRoute("levels");
                }}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs flex items-center gap-1.5 cursor-pointer"
              >
                {latestProgressReport?.passed ? (
                  <>
                    <span>
                      Start Level {latestProgressReport.unlockedLevel}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    <RotateCcw className="w-4 h-4" />
                    <span>Retry Level {activeLevel}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveRoute("dashboard")}
                className="px-4 py-2.5 rounded-xl bg-slate-200 dark:bg-white/10 font-bold text-xs cursor-pointer"
              >
                Open Dashboard
              </button>
            </div>
          </div>
        )}

        {/* 5. DASHBOARD */}
        {activeRoute === "dashboard" && (
          <div className="space-y-5">
            <div className={`rounded-2xl p-6 bg-gradient-to-r ${forceConfig.bannerClass} flex flex-wrap items-center justify-between gap-4`}>
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider opacity-90">
                  {forceConfig.commandTitle}
                </div>
                <h2 className="text-2xl font-extrabold mt-1">
                  Welcome, {cadetName || "Cadet"} !
                </h2>
                <p className="text-xs opacity-90 mt-1">
                  Active Target Post: <strong>{selectedPost}</strong> • Unlocked Level:{" "}
                  <strong>Level {currentProgress.unlockedLevel}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveRoute("cbt")}
                className="px-4 py-2.5 rounded-xl bg-white text-slate-900 font-extrabold text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" /> Start Live CBT Mock Test
              </button>
            </div>

            <div className="cmd-surface rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-500" /> Eligibility Criteria ({selectedPost})
                </h3>
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Seats: {postDetails.seats} • Last Date: {postDetails.lastDate}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-black/30">
                  <div className="font-extrabold uppercase text-slate-500 dark:text-slate-400 mb-1">
                    1. Education Requirement
                  </div>
                  <p>{postDetails.qual}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-black/30">
                  <div className="font-extrabold uppercase text-slate-500 dark:text-slate-400 mb-1">
                    2. Age Limit
                  </div>
                  <p>{postDetails.age}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-black/30">
                  <div className="font-extrabold uppercase text-slate-500 dark:text-slate-400 mb-1">
                    3. Height &amp; Physical Standard
                  </div>
                  <p>{postDetails.height}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-black/30">
                  <div className="font-extrabold uppercase text-slate-500 dark:text-slate-400 mb-1">
                    4. Selection Stages
                  </div>
                  <p>{postDetails.stages}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 6. LIVE VACANCIES PAGE */}
        {activeRoute === "vacancies" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {VACANCIES_LIST.map((v) => (
              <div key={v.id} className="cmd-surface rounded-2xl p-5 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-extrabold">
                  <span className="text-emerald-600 dark:text-emerald-400">{v.forceName}</span>
                  <span className="text-red-600 dark:text-red-400">Last Date: {v.lastDate}</span>
                </div>
                <h3 className="text-base font-extrabold">{v.post}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">{v.qual}</p>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Age: {v.age} • Seats: {v.seats}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedForce(v.force);
                    setLoginPost(v.post);
                    setActiveRoute("login");
                  }}
                  className="mt-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs cursor-pointer"
                >
                  Apply &amp; Start Prep →
                </button>
              </div>
            ))}
          </div>
        )}

        {/* 7. CBT SIMULATOR */}
        {activeRoute === "cbt" && (
          <div className="cmd-surface rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className={`text-xs font-extrabold uppercase ${forceConfig.accentText}`}>
                  {forceConfig.name} • {selectedPost}
                </span>
                <h2 className="text-lg font-extrabold">Live CBT Exam Simulator</h2>
              </div>
              <span className="px-3 py-1.5 rounded-lg bg-red-600 text-white font-mono text-xs font-extrabold">
                {Math.floor(cbtSecs / 60)}:{String(cbtSecs % 60).padStart(2, "0")}
              </span>
            </div>

            {!cbtSubmitted ? (
              <div className="space-y-3">
                <p className="text-sm font-bold">
                  Q{cbtIdx + 1}. {cbtQuestions[cbtIdx]?.question}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {cbtQuestions[cbtIdx]?.options.map((opt, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setCbtAnswers((a) => ({ ...a, [cbtIdx]: i }))}
                      className={`p-2.5 rounded-xl text-left text-xs border cursor-pointer ${
                        cbtAnswers[cbtIdx] === i
                          ? "bg-emerald-500/15 border-emerald-500 font-bold"
                          : "bg-slate-50 dark:bg-black/25 border-slate-200 dark:border-white/10"
                      }`}
                    >
                      <strong>{String.fromCharCode(65 + i)}.</strong> {opt}
                    </button>
                  ))}
                </div>
                <div className="flex justify-between pt-2">
                  <button
                    type="button"
                    disabled={cbtIdx === 0}
                    onClick={() => setCbtIdx((i) => Math.max(0, i - 1))}
                    className="px-3.5 py-1.5 rounded-lg bg-slate-200 dark:bg-white/10 text-xs font-bold disabled:opacity-40 cursor-pointer"
                  >
                    Previous
                  </button>
                  {cbtIdx < cbtQuestions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setCbtIdx((i) => i + 1)}
                      className={`px-4 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${forceConfig.btnClass}`}
                    >
                      Next Question
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setCbtSubmitted(true)}
                      className={`px-4 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${forceConfig.btnClass}`}
                    >
                      Submit CBT Exam
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-slate-100 dark:bg-black/30 space-y-2">
                <div className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">
                  CBT Completed ({Object.keys(cbtAnswers).length}/{cbtQuestions.length} Attempted)
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCbtSubmitted(false);
                    setCbtAnswers({});
                    setCbtIdx(0);
                    setCbtSecs(600);
                  }}
                  className={`px-4 py-2 rounded-lg text-xs font-extrabold cursor-pointer ${forceConfig.btnClass}`}
                >
                  Restart CBT
                </button>
              </div>
            )}
          </div>
        )}

        {/* 8. PHYSICAL & MEDICAL BMI LAB */}
        {activeRoute === "medical" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="cmd-surface rounded-2xl p-6 space-y-4">
              <h2 className="text-lg font-extrabold">Physical &amp; BMI Lab</h2>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-bold mb-1">Height (cm)</label>
                  <input
                    type="number"
                    value={heightCm}
                    onChange={(e) => setHeightCm(Number(e.target.value) || 170)}
                    className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-black/35 border border-slate-300 dark:border-white/15"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Weight (kg)</label>
                  <input
                    type="number"
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value) || 65)}
                    className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-black/35 border border-slate-300 dark:border-white/15"
                  />
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-100 dark:bg-black/30 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">BMI</div>
                  <div className="text-2xl font-extrabold">{bmi}</div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold">
                  {bmiStatus}
                </span>
              </div>
            </div>

            <div className="cmd-surface rounded-2xl p-6 space-y-3">
              <h2 className="text-lg font-extrabold">Medical &amp; Physical Checklist</h2>
              {[
                { key: "eyesight", label: "Eyesight & Color Vision Standard" },
                { key: "run1600m", label: "1.6 km Running Standard" },
                { key: "pushups", label: "Push-ups, Sit-ups & Chin-ups" },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setFitness((prev) => ({ ...prev, [item.key]: !prev[item.key] }))}
                  className="w-full p-3.5 rounded-xl bg-slate-100 dark:bg-black/30 flex items-center justify-between text-xs font-semibold cursor-pointer"
                >
                  <span>{item.label}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-extrabold">
                    {fitness[item.key] ? "Cleared" : "Practice"}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 9. SHORT GUIDANCE VIDEO */}
        {activeRoute === "video" && (
          <div className="cmd-surface rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-extrabold flex items-center gap-2">
                <Video className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                {GUIDANCE_SHORT_VIDEO.title}
              </h2>
              <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-extrabold">
                {GUIDANCE_SHORT_VIDEO.duration}
              </span>
            </div>

            <video
              controls
              src={GUIDANCE_SHORT_VIDEO.src}
              className="w-full max-h-[360px] rounded-xl bg-black"
            >
              Aapka browser video tag support nahi karta.
            </video>

            <ul className="space-y-2 text-xs sm:text-sm">
              {GUIDANCE_SHORT_VIDEO.tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </main>

      {/* 5-MINUTE GUIDED LOGIN MODAL */}
      {showFiveMinModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="cmd-surface rounded-2xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-lg font-extrabold">5 Minutes Complete — Save Your Progress</h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Apni force aur post select karke login karein taake aapki 5-level MCQ progress save rahe aur agla level unlock ho sake.
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowFiveMinModal(false)}
                className="px-3.5 py-2 rounded-lg bg-slate-200 dark:bg-white/10 text-xs font-bold cursor-pointer"
              >
                Later
              </button>
              <button
                type="button"
                onClick={() => openForceLogin(selectedForce)}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
              >
                Go to Force Login →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}