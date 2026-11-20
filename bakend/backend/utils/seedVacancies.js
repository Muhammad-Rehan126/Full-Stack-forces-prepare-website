import LiveVacancy from "../models/LiveVacancy.js";

const seedVacancies = async () => {
  try {
    const count = await LiveVacancy.countDocuments();
    if (count === 0) {
      await LiveVacancy.insertMany([
        {
          forceId: "army",
          forceName: "PAKISTAN ARMY",
          title: "PMA Long Course (156)",
          qualification: "FA / FSc / ICS",
          seats: "450+",
          deadline: "25 Dec 2026",
          status: "Active",
        },
        {
          forceId: "army",
          forceName: "PAKISTAN ARMY",
          title: "Lady Cadet Course (LCC)",
          qualification: "BS / Masters",
          seats: "120",
          deadline: "18 Dec 2026",
          status: "Active",
        },
        {
          forceId: "army",
          forceName: "PAKISTAN ARMY",
          title: "General Duty Soldier (Sipahi)",
          qualification: "Matric",
          seats: "2000+",
          deadline: "30 Dec 2026",
          status: "Active",
        },
        {
          forceId: "navy",
          forceName: "PAKISTAN NAVY",
          title: "PN Cadet Permanent Commission",
          qualification: "FSc / A-Levels",
          seats: "180",
          deadline: "22 Dec 2026",
          status: "Active",
        },
        {
          forceId: "navy",
          forceName: "PAKISTAN NAVY",
          title: "Marine & Technical Sailor",
          qualification: "Matric Science",
          seats: "800+",
          deadline: "28 Dec 2026",
          status: "Active",
        },
        {
          forceId: "airforce",
          forceName: "PAKISTAN AIR FORCE",
          title: "General Duty Pilot (GDP)",
          qualification: "FSc / ICS (60%+)",
          seats: "150",
          deadline: "20 Dec 2026",
          status: "Active",
        },
        {
          forceId: "airforce",
          forceName: "PAKISTAN AIR FORCE",
          title: "Aero Trades & Provost Airmen",
          qualification: "Matric Science",
          seats: "1200+",
          deadline: "05 Jan 2027",
          status: "Active",
        },
      ]);
    }
  } catch (error) {
    console.error("seed error:", error.message);
  }
};

export default seedVacancies;