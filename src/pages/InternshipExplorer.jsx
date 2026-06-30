import React, { useState } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { Briefcase, ChevronRight, Sparkles, Target, FileText, BarChart3, Rocket, MessageSquare, BookOpen } from "lucide-react";

const internships = [
  {
    title: "Frontend Developer Intern",
    company: "Tech Solutions",
    duration: "3 Months",
    stipend: "₹5,000 - ₹15,000",
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    title: "Python Developer Intern",
    company: "Code Labs",
    duration: "4 Months",
    stipend: "₹8,000 - ₹20,000",
    skills: ["Python", "Flask", "SQL"],
  },
  {
    title: "Data Analyst Intern",
    company: "Data Minds",
    duration: "3 Months",
    stipend: "₹10,000 - ₹25,000",
    skills: ["Excel", "SQL", "Python", "Power BI"],
  },
  {
    title: "AI/ML Intern",
    company: "Future AI",
    duration: "6 Months",
    stipend: "₹15,000 - ₹35,000",
    skills: ["Python", "TensorFlow", "Machine Learning"],
  },
];


function InternshipExplorer() {
  const [selectedInternship, setSelectedInternship] = useState(null);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 font-sans">
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-12 md:py-20">
        {/* Header Section */}
        <div className="text-center mb-20 space-y-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold tracking-widest uppercase border border-emerald-100">
            <Briefcase className="w-4 h-4" /> Internship Discovery
          </span>
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tight">
            Explore Opportunities <br /> <span className="text-emerald-600">for Your Future</span>
          </h1>
        </div>

        {/* Grid Section */}
        <div className="grid md:grid-cols-2 gap-8">
          {internships.map((internship, index) => (
            <div key={index} className="bg-slate-50 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 group hover:border-emerald-200 transition-all">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-4">{internship.title}</h2>
              
              <div className="space-y-2 mb-6">
                <p className="text-sm text-slate-500 dark:text-slate-400 font-bold">Company: <span className="text-slate-900 dark:text-white">{internship.company}</span></p>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-bold">Duration: <span className="text-slate-900 dark:text-white">{internship.duration}</span></p>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-bold">Stipend: <span className="text-emerald-600">{internship.stipend}</span></p>
              </div>

              <div className="flex flex-wrap gap-2 mb-8">
                {internship.skills.map((skill, i) => (
                  <span key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    {skill}
                  </span>
                ))}
              </div>

              <button 
                onClick={() => setSelectedInternship(internship)}
                className="w-full py-3 rounded-xl bg-slate-900 text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-emerald-600 transition-all"
              >
                View Details <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </main>

      {/* Premium Roadmap Modal */}
      {selectedInternship && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex justify-center items-center z-50 p-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-10 w-full max-w-lg shadow-2xl border border-slate-100 dark:border-slate-800 animate-in zoom-in-95 duration-300">
            <div className="flex items-center gap-3 mb-2 text-emerald-600">
              <Sparkles className="w-6 h-6" />
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">{selectedInternship.title}</h2>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-8">
              Marga Veda's future intelligent infrastructure for your career path:
            </p>
            
            <div className="space-y-3 mb-8">
              {[
                { label: "AI Internship Matching", icon: <Target className="w-4 h-4" /> },
                { label: "Resume Analysis", icon: <FileText className="w-4 h-4" /> },
                { label: "Skill Gap Identification", icon: <BarChart3 className="w-4 h-4" /> },
                { label: "Recommended Courses", icon: <BookOpen className="w-4 h-4" /> },
                { label: "Application Tracking", icon: <Rocket className="w-4 h-4" /> },
                { label: "Interview Preparation", icon: <MessageSquare className="w-4 h-4" /> }
              ].map((item) => (
                <div key={item.label} className="p-4 bg-slate-50 rounded-xl flex items-center gap-3 text-sm font-bold text-slate-700 dark:text-slate-300">
                  <span className="text-emerald-500">{item.icon}</span> {item.label}
                </div>
              ))}
            </div>

            <div className="p-6 bg-slate-900 rounded-2xl mb-8">
              <h3 className="font-black text-white mb-2">Future Vision</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Marga Veda will automatically analyze student skills, education, projects, and 
                interests to recommend the most suitable internships and provide a personalized 
                preparation roadmap.
              </p>
            </div>

            <button 
              onClick={() => setSelectedInternship(null)}
              className="w-full py-4 bg-emerald-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-900 transition-all"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default InternshipExplorer;