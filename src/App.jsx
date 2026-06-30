import { Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import Streams from "./pages/Streams"
import Courses from "./pages/Courses"
import FuturePathways from "./pages/FuturePathways"
import Saved from "./pages/Saved"
import CompetitiveExams from "./pages/CompetitiveExams";
import ProgrammingRoadmap from "./pages/ProgrammingRoadmap";
import InternshipExplorer from "./pages/InternshipExplorer"
import CareerPathPlanner from "./pages/CareerPathPlanner"
import AIMentor from "./pages/AIMentor"
import Assignment from "./pages/Assignment"

import { ThemeProvider } from "./contexts/ThemeContext";

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen text-slate-900 bg-white dark:bg-slate-900 dark:text-white transition-colors duration-300">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/streams" element={<Streams />} />
          <Route path="/courses/:streamId" element={<Courses />} />
          <Route path="/roadmap/:courseId" element={<FuturePathways />} />
          <Route path="/competitive-exams" element={<CompetitiveExams />} />
          <Route path="/programming-roadmap" element={<ProgrammingRoadmap />} />
          <Route path="/internships" element={<InternshipExplorer />} />
          <Route path="/career-planner" element={<CareerPathPlanner />} />
          <Route path="/ai-mentor" element={<AIMentor />} />
          <Route path="/assignment" element={<Assignment />} />
          <Route path="/saved" element={<Saved />} />
        </Routes>
      </div>
    </ThemeProvider>
  )
}

export default App