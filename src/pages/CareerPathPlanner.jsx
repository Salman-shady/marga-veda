import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Compass, Sparkles, ArrowRight, X, CheckCircle2, Award, Briefcase } from "lucide-react";

const careerPaths = [
  {
    title: "Full Stack Developer",
    category: "Tech & Software",
    steps: [
      "Learn HTML & CSS",
      "Learn JavaScript",
      "Learn React",
      "Learn Node.js & Express",
      "Build Projects",
      "Apply for Internships",
      "Become Full Stack Developer",
    ],
  },
  {
    title: "Data Scientist",
    category: "Data & Analytics",
    steps: [
      "Learn Python",
      "Learn Statistics",
      "Learn Pandas & NumPy",
      "Learn Machine Learning",
      "Build Data Projects",
      "Internship",
      "Become Data Scientist",
    ],
  },
  {
    title: "AI Engineer",
    category: "Advanced Intelligence",
    steps: [
      "Learn Python",
      "Learn Deep Learning",
      "Learn TensorFlow",
      "Build AI Projects",
      "Learn Model Deployment",
      "Internship",
      "Become AI Engineer",
    ],
  },
  {
    title: "Government Officer",
    category: "Public Service",
    steps: [
      "Choose Target Exam",
      "Study Core Subjects",
      "Current Affairs",
      "Mock Tests",
      "Interview Preparation",
      "Final Examination",
      "Government Officer",
    ],
  },
  {
  title: "Cybersecurity Analyst",
  category: "Security & Networking",
  steps: [
    "Learn Computer Networks",
    "Learn Linux",
    "Learn Cyber Security Fundamentals",
    "Practice Ethical Hacking",
    "Learn Security Tools",
    "Obtain Certifications",
    "Become Cybersecurity Analyst",
  ],
},
{
  title: "Digital Marketing Specialist",
  category: "Marketing & Business",
  steps: [
    "Learn Marketing Fundamentals",
    "Learn SEO",
    "Learn Social Media Marketing",
    "Learn Google Ads",
    "Build Marketing Campaigns",
    "Internship",
    "Become Digital Marketing Specialist",
  ],
},
];

function CareerPathPlanner() {
  const [selectedCareer, setSelectedCareer] = useState(null);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950/60 flex flex-col justify-between font-sans antialiased text-slate-800 dark:text-slate-100">
      <Header />
      
      {/* Page Core Main Body Container */}
      <main className="flex-1 p-6 md:p-12 max-w-6xl w-full mx-auto">
        
        {/* Minimal Premium Typography Header */}
        <div className="text-center mb-12 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-50 text-xs font-semibold tracking-wider text-violet-700 border border-violet-100">
            <Compass className="w-3.5 h-3.5 animate-spin-slow" /> Interactive Map Module
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Career Path Planner
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
            Explore carefully structured, step-by-step career journeys designed to take you from foundation to professional placement.
          </p>
        </div>

        {/* Dashboard Grid System */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {careerPaths.map((career, index) => (
            <div
              key={index}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-slate-200 dark:border-slate-700/80 transition-all duration-300 group"
            >
              <div className="space-y-1.5 mb-5">
                <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                  {career.category || "General Stream"}
                </span>
                <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 group-hover:text-violet-600 transition-colors flex items-center gap-2">
                  <Briefcase className="w-4.5 h-4.5 text-slate-400 group-hover:text-violet-500 transition-colors" />
                  {career.title}
                </h2>
                <p className="text-xs text-slate-400">
                  Includes {career.steps.length} sequential milestone benchmarks.
                </p>
              </div>

              <button
                onClick={() => setSelectedCareer(career)}
                className="w-full bg-slate-950 hover:bg-violet-600 text-white text-xs font-semibold py-3 px-4 rounded-xl inline-flex items-center justify-center gap-1.5 transition-all active:scale-98 shadow-sm"
              >
                Explore Roadmap
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          ))}
        </div>

        {/* Interactive Overlay View Modal Map */}
        {selectedCareer && (
          <div
            onClick={() => setSelectedCareer(null)}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm flex justify-center items-center z-50 p-4 animate-fade-in"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-xl max-h-[85vh] flex flex-col shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden"
            >
              {/* Modal Banner Header */}
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold tracking-widest text-violet-600 uppercase">
                    Roadmap Pathway
                  </span>
                  <h2 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {selectedCareer.title}
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedCareer(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:text-slate-400 hover:bg-slate-100 transition-all active:scale-95"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Timeline Steps Block */}
              <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-white dark:bg-slate-900">
                <div className="relative border-l border-dashed border-slate-200 dark:border-slate-700 ml-3.5 pl-6 space-y-5">
                  {selectedCareer.steps.map((step, index) => {
                    const isLast = index === selectedCareer.steps.length - 1;
                    return (
                      <div key={index} className="relative group/step">
                        {/* Numerical Check Marker Node */}
                        <span className={`absolute -left-[35px] top-0.5 w-5 h-5 rounded-full border text-[10px] font-bold flex items-center justify-center transition-all shadow-sm ${
                          isLast 
                            ? "bg-emerald-500 border-emerald-500 text-white" 
                            : "bg-white dark:bg-slate-900 border-slate-300 text-slate-500 dark:text-slate-400 group-hover/step:border-violet-500 group-hover/step:text-violet-600"
                        }`}>
                          {isLast ? "✓" : index + 1}
                        </span>
                        
                        <div className={`p-3 rounded-xl border transition-all ${
                          isLast 
                            ? "bg-emerald-50/40 border-emerald-100 text-emerald-900 font-medium" 
                            : "bg-slate-50/50 border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 hover:border-slate-200 dark:border-slate-700"
                        }`}>
                          <p className="text-xs leading-relaxed">{step}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* AI Predictive Future Vision Card */}
                <div className="mt-8 p-4 bg-gradient-to-r from-violet-500/5 to-fuchsia-500/5 rounded-xl border border-violet-100/60 flex items-start gap-3">
                  <Sparkles className="w-4 h-4 text-violet-500 mt-0.5 shrink-0" />
                  <div className="space-y-1">
                    <h3 className="text-xs font-bold text-slate-800 dark:text-slate-100 tracking-wide uppercase">
                      Intelligent Personalization
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Marga Veda will soon dynamically map customized sub-paths matching your exact real-time interests, baseline technical experience, and local academic constraints using interactive artificial intelligence.
                    </p>
                  </div>
                </div>
              </div>

              {/* Modal Footer Control Action Bar */}
              <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 flex justify-end">
                <button
                  onClick={() => setSelectedCareer(null)}
                  className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all shadow-sm active:scale-95"
                >
                  Got It, Thanks
                </button>
              </div>

            </div>
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}

export default CareerPathPlanner;