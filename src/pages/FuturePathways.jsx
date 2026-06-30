import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { ChevronRight, Target, Clock, BrainCircuit, BarChart3, Building2, Briefcase } from "lucide-react";

import courses from "../data/courses.json";
import jobs from "../data/jobs.json";
import ViewdetailsCard from "../components/ViewdetailsCard";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CareerTree from "../components/CareerTree";

function FuturePathways() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);

  const currentCourse = courses.find((course) => course._id === courseId);
  const relatedJobs = jobs.filter((job) => job.requiredCourses?.includes(currentCourse?._id));
  const nextCourses = courses.filter((course) => currentCourse?.nextCourses?.includes(course._id));

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100">
      <Header />
      
      <main className="max-w-6xl mx-auto px-6 py-12 md:py-20">
        {/* Hero Section */}
        <div className="text-center mb-20 space-y-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-50 text-violet-700 text-xs font-bold tracking-widest uppercase border border-violet-100">
            <Target className="w-3.5 h-3.5" /> Career & Academic Roadmap
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">Future Pathways</h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg max-w-xl mx-auto">
            Charting your trajectory after <span className="font-bold text-slate-900 dark:text-white">{currentCourse?.name}</span>
          </p>
        </div>

        {/* Current Course Focus */}
        <div className="bg-slate-50 border border-slate-100 dark:border-slate-800 rounded-2xl p-8 mb-20">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Currently Pursuing</h2>
          <h3 className="text-2xl font-black text-slate-900 dark:text-white">{currentCourse?.name}</h3>
          <p className="text-slate-600 dark:text-slate-400 mt-4 leading-relaxed max-w-3xl">{currentCourse?.description}</p>
        </div>

        {/* Career Tree Section */}
        <section className="mb-24">
          <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-8 text-center">Tree Graph structure view of all courses</h2>
          {/* <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm"> */}
            <CareerTree courseId={courseId} />
          {/* </div> */}
        </section>

        {/* Academic Steps */}
<section className="mb-24">
  <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-10 text-center">Next Academic Steps</h2>
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
    {nextCourses.map((course) => (
      <div key={course.id} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl hover:border-violet-200 transition-all shadow-sm flex flex-col">
        <div className="text-violet-600 font-bold text-xs mb-2">{course.level}</div>
        <h4 className="font-bold text-lg text-slate-900 dark:text-white mb-3">{course.name}</h4>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 line-clamp-3 flex-1">{course.description}</p>
        
        {/* Dual Button Layout */}
        <div className="flex gap-3 pt-4 border-t border-slate-50">
          <button 
            onClick={() => navigate(`/roadmap/${course._id}`)} 
            className="flex-1 py-2.5 rounded-lg bg-slate-900 text-white text-xs font-bold hover:bg-violet-600 transition-all active:scale-95"
          >
            Explore
          </button>
          <button 
            onClick={() => setSelectedCourse(course)} 
            className="flex-1 py-2.5 rounded-lg bg-slate-50 text-slate-700 dark:text-slate-300 text-xs font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-100 transition-all active:scale-95"
          >
            Details
          </button>
        </div>
      </div>
    ))}
  </div>
</section>

        {/* Career Opportunities */}
        <section>
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">Career Opportunities</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedJobs.map((job) => (
              <div key={job.id} className="bg-slate-900 text-white p-8 rounded-2xl flex flex-col justify-between group">
                <div>
                  <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest">{job.sector?.[0]}</span>
                  <h3 className="text-xl font-bold mt-2 mb-4">{job.name}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed mb-6">{job.description}</p>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between text-xs border-t border-white/10 pt-4">
                    <span className="text-slate-500 dark:text-slate-400">Average Salary</span>
                    <span className="font-bold">{job.avgSalary}</span>
                  </div>
                  <button onClick={() => setSelectedJob(job)} className="w-full py-3 rounded-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-bold flex items-center justify-center gap-2 hover:bg-cyan-400 transition-all">
                    Explore Journey <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Modals */}
      {selectedCourse && <ViewdetailsCard selectedCourse={selectedCourse} setSelectedCourse={setSelectedCourse} />}
      
      {selectedJob && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex justify-center items-center z-50 p-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 w-full max-w-lg shadow-2xl">
            <h2 className="text-xl font-black text-slate-900 dark:text-white mb-2">{selectedJob.name} Journey</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Marga Veda AI-driven career mapping coming soon.</p>
            <div className="space-y-2 mb-8">
              {['Roadmap', 'Certification', 'Skills'].map(item => (
                <div key={item} className="p-3 bg-slate-50 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-300">{item} Analysis</div>
              ))}
            </div>
            <button onClick={() => setSelectedJob(null)} className="w-full py-3 bg-slate-900 text-white rounded-xl text-xs font-bold">Close Portal</button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default FuturePathways;