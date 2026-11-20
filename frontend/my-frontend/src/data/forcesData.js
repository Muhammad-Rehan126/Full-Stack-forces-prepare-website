export const FORCES_CONFIG = {
  army: {
    id: "army",
    name: "PAK ARMY",
    tagline: "PMA Long Course, Soldier & Officers",
    bannerGradient: "from-emerald-600 via-emerald-800 to-slate-950",
    posts: [
      { id: "pma", title: "PMA Long Course", qualification: "FA / FSc / ICS", status: "Active", deadline: "25 Dec 2026", seats: "450+" },
      { id: "soldier", title: "Army Soldier (Sipahi)", qualification: "Matric", status: "Active", deadline: "30 Dec 2026", seats: "2000+" },
      { id: "lcc", title: "Lady Cadet Course (LCC)", qualification: "BS / Masters", status: "Active", deadline: "18 Dec 2026", seats: "120" },
      { id: "tcc", title: "Technical Cadet Course", qualification: "FSc Pre-Engg / ICS", status: "Upcoming", deadline: "10 Jan 2027", seats: "200" },
    ],
  },
  navy: {
    id: "navy",
    name: "PAK NAVY",
    tagline: "Sailor, PN Cadet & Commissioned Officers",
    bannerGradient: "from-sky-600 via-blue-900 to-slate-950",
    posts: [
      { id: "sailor", title: "Navy Sailor", qualification: "Matric Science", status: "Active", deadline: "28 Dec 2026", seats: "800+" },
      { id: "pn-cadet", title: "PN Cadet Officer", qualification: "FSc / A-Levels", status: "Active", deadline: "22 Dec 2026", seats: "180" },
      { id: "ssc-navy", title: "Short Service Commission", qualification: "BSCS / BE", status: "Upcoming", deadline: "15 Jan 2027", seats: "95" },
    ],
  },
  airforce: {
    id: "airforce",
    name: "PAK AIR FORCE",
    tagline: "GD Pilot, Airmen & Technical Branches",
    bannerGradient: "from-amber-500 via-amber-800 to-slate-950",
    posts: [
      { id: "gdp", title: "GD Pilot (GDP)", qualification: "FSc / ICS (60%+)", status: "Active", deadline: "20 Dec 2026", seats: "150" },
      { id: "airmen", title: "PAF Airmen", qualification: "Matric Science", status: "Active", deadline: "05 Jan 2027", seats: "1200+" },
      { id: "cae", title: "Aeronautical Engineering", qualification: "FSc Pre-Engg", status: "Active", deadline: "20 Dec 2026", seats: "110" },
    ],
  },
};

export const CBT_QUESTIONS = [
  {
    id: 1,
    category: "Verbal Intelligence",
    question: "If 'ARMY' is coded as 'BSNZ', how is 'NAVY' coded?",
    options: ["OBWZ", "OBXZ", "MBWZ", "OCWZ"],
    correct: 0,
  },
  {
    id: 2,
    category: "Verbal Intelligence",
    question: "Complete the series: 3, 7, 15, 31, 63, ?",
    options: ["125", "127", "129", "126"],
    correct: 1,
  },
  {
    id: 3,
    category: "General Knowledge",
    question: "Who was the first Commander-in-Chief of Pakistan Army?",
    options: ["Gen. Ayub Khan", "Gen. Sir Frank Messervy", "Gen. Tikka Khan", "Gen. Douglas Gracey"],
    correct: 1,
  },
  {
    id: 4,
    category: "Physics & Math",
    question: "Escape velocity from Earth's surface is approximately:",
    options: ["9.8 km/s", "11.2 km/s", "7.9 km/s", "15.4 km/s"],
    correct: 1,
  },
];