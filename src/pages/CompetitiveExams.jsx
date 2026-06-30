import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Target, Clock, BookOpen, ChevronRight, GraduationCap } from "lucide-react";

const exams = [
  {
    name: "UPSC Civil Services",
    duration: "1 - 2 Years",
    eligibility: "Any Graduate",
    subjects: [
      "History",
      "Geography",
      "Indian Polity",
      "Economics",
      "Environment",
      "Current Affairs",
    ],
    resources: [
      "NCERT Books",
      "Indian Polity by Laxmikant",
      "The Hindu Newspaper",
      "Previous Year Question Papers",
    ],
  },
  {
    name: "KPSC",
    duration: "1 Year",
    eligibility: "Graduate",
    subjects: [
      "Karnataka History",
      "General Knowledge",
      "Polity",
      "Current Affairs",
    ],
    resources: [
      "KPSC Study Materials",
      "Previous Papers",
      "Current Affairs Notes",
    ],
  },
  {
    name: "SSC CGL",
    duration: "6 - 12 Months",
    eligibility: "Graduate",
    subjects: [
      "Quantitative Aptitude",
      "Reasoning",
      "English",
      "General Awareness",
    ],
    resources: [
      "SSC Guide Books",
      "Mock Tests",
      "Previous Year Papers",
    ],
  },
  {
    name: "Banking (IBPS / SBI)",
    duration: "6 - 12 Months",
    eligibility: "Graduate",
    subjects: [
      "Reasoning",
      "Quantitative Aptitude",
      "English",
      "Computer Awareness",
      "Current Affairs",
    ],
    resources: [
      "Banking Preparation Books",
      "Mock Tests",
      "Daily Current Affairs",
    ],
  },
];


function CompetitiveExams() {
  const [selectedExam, setSelectedExam] = useState(null);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 font-sans">
  <Header />

  <main className="max-w-7xl mx-auto px-6 py-12 md:py-20">
    {/* Header Section */}
    <div className="text-center mb-20 space-y-6">
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-50 text-violet-700 text-xs font-bold tracking-widest uppercase border border-violet-100">
        <Target className="w-4 h-4" /> Marga Veda Intelligence
      </span>
      <h1 className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tight">
        Competitive Exam <br /> <span className="text-violet-600">Preparation Hub</span>
      </h1>
    </div>

    {/* Grid Section */}
    <div className="grid md:grid-cols-2 gap-8">
      {exams.map((exam, index) => (
        <div key={index} className="bg-slate-50 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 flex flex-col group hover:shadow-lg transition-all">
          <div className="mb-6">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">{exam.name}</h2>
            <div className="flex gap-4 text-xs font-bold text-slate-400">
              <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {exam.duration}</span>
              <span className="flex items-center gap-1.5"><GraduationCap className="w-3.5 h-3.5" /> {exam.eligibility}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-8 flex-1">
            <div>
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Subjects</h3>
              <ul className="space-y-1.5">
                {exam.subjects.slice(0, 3).map((s, i) => <li key={i} className="text-sm text-slate-600 dark:text-slate-400">{s}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Resources</h3>
              <ul className="space-y-1.5">
                {exam.resources.slice(0, 3).map((r, i) => <li key={i} className="text-sm text-slate-600 dark:text-slate-400">{r}</li>)}
              </ul>
            </div>
          </div>

          <button 
            onClick={() => setSelectedExam(exam)}
            className="w-full py-3 rounded-xl bg-slate-900 text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-violet-600 transition-all"
          >
            Launch Roadmap <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  </main>

  {/* Roadmap Development Modal */}
  {selectedExam && (
  <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex justify-center items-center z-50 p-6">
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-10 w-full max-w-lg shadow-2xl border border-slate-100 dark:border-slate-800">
      <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">
        {selectedExam.name} Roadmap
      </h2>
      <p className="text-slate-500 dark:text-slate-400 text-sm mb-8">
        Marga Veda is building an integrated ecosystem for your examination success. 
        Here is what we are developing for this path:
      </p>
      
      <div className="space-y-3 mb-8">
        {[
          { label: "Comprehensive Syllabus Tracker", icon: "📑" },
          { label: "Curated Resource & Book Library", icon: "📚" },
          { label: "Previous Year Question Papers", icon: "📝" },
          { label: "Smart Subject-wise Progress Analytics", icon: "📈" },
          { label: "Mock Test Performance Insights", icon: "🎯" }
        ].map((item) => (
          <div key={item.label} className="p-4 bg-slate-50 rounded-xl flex items-center gap-3 text-sm font-bold text-slate-700 dark:text-slate-300 border border-slate-100 dark:border-slate-800">
            <span>{item.icon}</span> {item.label}
          </div>
        ))}
      </div>

      <button 
        onClick={() => setSelectedExam(null)}
        className="w-full py-4 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-violet-600 transition-all"
      >
        Close Portal
      </button>
    </div>
  </div>
)}

  <Footer />
</div>
  );
}

export default CompetitiveExams;