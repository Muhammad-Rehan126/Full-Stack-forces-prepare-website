import React, { useState, useEffect } from "react";
import { FORCES_CONFIG } from "./data/forcesData";
import LiveVacancyBar from "./components/LiveVacancyBar";
import Navbar from "./components/Navbar";
import LandingForceSelector from "./components/LandingForceSelector";
import LiveVacanciesBoard from "./components/LiveVacanciesBoard";
import ForceAuthForm from "./components/ForceAuthForm";
import ForceDashboard from "./components/ForceDashboard";
import CbtExamSimulator from "./components/CbtExamSimulator";
import SmartAnalytics from "./components/SmartAnalytics";
import PhysicalMedicalTools from "./components/PhysicalMedicalTools";

export default function App() {
  const [activeView, setActiveView] = useState("landing");
  const [selectedForce, setSelectedForce] = useState("army");
  const [selectedPost, setSelectedPost] = useState("");
  const [user, setUser] = useState(null);
  const [score, setScore] = useState(78);
  const [vacancies, setVacancies] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/vacancies")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setVacancies(data);
      })
      .catch(() => {
        const fallback = Object.values(FORCES_CONFIG).flatMap((f) =>
          f.posts.map((p) => ({ ...p, forceId: f.id, forceName: f.name }))
        );
        setVacancies(fallback);
      });
  }, []);

  const handleSelectForce = (forceKey) => {
    setSelectedForce(forceKey);
    setSelectedPost(FORCES_CONFIG[forceKey].posts[0].title);
    setActiveView("auth");
  };

  const handleApplyVacancy = (job) => {
    setSelectedForce(job.forceId || "army");
    setSelectedPost(job.title);
    setActiveView("auth");
  };

  return (
    <div className="min-h-screen bg-[#06090D] text-slate-100 flex flex-col">
      <LiveVacancyBar
        vacancies={vacancies}
        onOpenVacancies={() => setActiveView("vacancies")}
      />

      <Navbar
        activeView={activeView}
        setActiveView={setActiveView}
        user={user}
        vacancyCount={vacancies.length}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8">
        {activeView === "landing" && (
          <LandingForceSelector
            onSelectForce={handleSelectForce}
            onNavigate={setActiveView}
          />
        )}

        {activeView === "vacancies" && (
          <LiveVacanciesBoard
            vacancies={vacancies}
            onApplyVacancy={handleApplyVacancy}
          />
        )}

        {activeView === "auth" && (
          <ForceAuthForm
            selectedForce={selectedForce}
            setSelectedForce={setSelectedForce}
            initialPost={selectedPost}
            onAuthSuccess={(loggedUser) => {
              setUser(loggedUser);
              setSelectedForce(loggedUser.force || selectedForce);
              setSelectedPost(loggedUser.targetPost || selectedPost);
              setActiveView("dashboard");
            }}
          />
        )}

        {activeView === "dashboard" && (
          <ForceDashboard
            user={user}
            selectedForce={selectedForce}
            selectedPost={selectedPost}
            setSelectedPost={setSelectedPost}
            onStartCbt={(postTitle) => {
              setSelectedPost(postTitle);
              setActiveView("cbt");
            }}
          />
        )}

        {activeView === "cbt" && (
          <CbtExamSimulator
            selectedPost={selectedPost || FORCES_CONFIG[selectedForce].posts[0].title}
            onFinishExam={(finalScore) => {
              setScore(finalScore);
              setActiveView("analytics");
            }}
          />
        )}

        {activeView === "analytics" && (
          <SmartAnalytics
            score={score}
            selectedPost={selectedPost || FORCES_CONFIG[selectedForce].posts[0].title}
          />
        )}

        {activeView === "tools" && <PhysicalMedicalTools />}
      </main>
    </div>
  );
}