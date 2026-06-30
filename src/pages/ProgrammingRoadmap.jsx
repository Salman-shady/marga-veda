import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

import { BookOpen, Code2, Rocket, ChevronRight, Sparkles, BrainCircuit } from "lucide-react";

const roadmaps = [
  {
    language: "Python",
    days: [
      {
        day: 1,
        topics: ["Introduction", "Variables", "Data Types", "Input & Output"],
      },
      {
        day: 2,
        topics: ["Conditions", "Loops", "Pattern Programs"],
      },
      {
        day: 3,
        topics: ["Functions", "Lists", "Tuples"],
      },
      {
        day: 4,
        topics: ["Dictionaries", "File Handling", "Mini Project"],
      },
    ],
  },

  {
    language: "Java",
    days: [
      {
        day: 1,
        topics: ["Introduction", "Variables", "Data Types"],
      },
      {
        day: 2,
        topics: ["Conditions", "Loops"],
      },
      {
        day: 3,
        topics: ["Arrays", "Methods"],
      },
      {
        day: 4,
        topics: ["OOP Concepts", "Mini Project"],
      },
    ],
  },

  {
    language: "JavaScript",
    days: [
      {
        day: 1,
        topics: ["Variables", "Data Types", "Operators"],
      },
      {
        day: 2,
        topics: ["Conditions", "Loops", "Functions"],
      },
      {
        day: 3,
        topics: ["Arrays", "Objects", "DOM"],
      },
      {
        day: 4,
        topics: ["Fetch API", "Projects"],
      },
    ],
  },
];



// ... (keep your existing roadmaps array)

function ProgrammingRoadmap() {
  const [selectedLanguage, setSelectedLanguage] = useState(null);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 font-sans">
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-12 md:py-20">
        {/* Hero Section */}
        <div className="text-center mb-20 space-y-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold tracking-widest uppercase border border-indigo-100">
            <BrainCircuit className="w-4 h-4" /> Marga Veda Intelligence
          </span>
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tight">
            Syllabus <br /> <span className="text-indigo-600">Learning Tasks</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl mx-auto">
            Structured 4-day intensives designed to build foundational mastery.
          </p>
        </div>

        {/* Roadmap Cards */}
        <div className="space-y-12">
          {roadmaps.map((roadmap, index) => (
            <div key={index} className="bg-slate-50 rounded-3xl p-8 border border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                  <Code2 className="text-indigo-600 w-8 h-8" /> {roadmap.language}
                </h2>
                <button 
                  onClick={() => setSelectedLanguage(roadmap.language)}
                  className="px-6 py-3 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-indigo-600 transition-all flex items-center gap-2"
                >
                  Start Personalized Path <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid md:grid-cols-4 gap-4">
                {roadmap.days.map((day, i) => (
                  <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
                    <h3 className="text-xs font-black text-indigo-600 uppercase tracking-widest mb-4">Day {day.day}</h3>
                    <ul className="space-y-2">
                      {day.topics.map((topic, idx) => (
                        <li key={idx} className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span> {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Future Roadmap Modal */}
      {selectedLanguage && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex justify-center items-center z-50 p-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-10 w-full max-w-lg shadow-2xl border border-slate-100 dark:border-slate-800 animate-in zoom-in-95 duration-300">
            <div className="flex items-center gap-3 mb-2 text-indigo-600">
              <Sparkles className="w-6 h-6" />
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">Marga Veda Future</h2>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-8">
              We are building a smart ecosystem for your {selectedLanguage} journey. 
              Coming soon to Marga Veda:
            </p>
            
            <div className="space-y-3 mb-8">
              {[
                { label: "Analyze Student Skills", icon: "📊" },
                { label: "Create Daily Learning Schedule", icon: "📅" },
                { label: "Recommend Courses & Resources", icon: "📚" },
                { label: "Assign Projects", icon: "💻" },
                { label: "Track Learning Progress", icon: "📈" },
                { label: "Suggest Internships", icon: "🚀" }
              ].map((item) => (
                <div key={item.label} className="p-4 bg-slate-50 rounded-xl flex items-center gap-3 text-sm font-bold text-slate-700 dark:text-slate-300 border border-slate-100 dark:border-slate-800">
                  <span>{item.icon}</span> {item.label}
                </div>
              ))}
            </div>

            <button 
              onClick={() => setSelectedLanguage(null)}
              className="w-full py-4 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-indigo-600 transition-all"
            >
              Close Roadmap Preview
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default ProgrammingRoadmap;