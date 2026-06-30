import { useEffect, useState } from "react";
import courses from "../data/courses.json";
import CareerPathModal from "../components/CareerPathModal";
import {
  FolderOpen,
  Bookmark,
  Calendar,
  Eye,
  Trash2,
  ArrowRight,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Saved() {
  const [savedPaths, setSavedPaths] = useState([]);
  const [selectedPath, setSelectedPath] = useState(null);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("savedPaths")) || [];

    setSavedPaths(stored);
  }, []);

  const removePath = (id) => {
    const updated = savedPaths.filter((path) => path.id !== id);

    setSavedPaths(updated);

    localStorage.setItem("savedPaths", JSON.stringify(updated));
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950/50 p-6 md:p-12">
        {/* Premium Minimalistic Heading Section */}
        <div className="max-w-5xl mx-auto mb-20">
  {/* Pre-title Label */}
  <div className="flex items-center justify-center gap-4 mb-6">
    <div className="h-[1px] w-12 bg-blue-100"></div>
    <span className="text-[10px] font-black tracking-[0.2em] text-blue-600 uppercase">
      Intelligence Workspace
    </span>
    <div className="h-[1px] w-12 bg-blue-100"></div>
  </div>

  {/* Main Title */}
  <h1 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white text-center tracking-tight mb-6">
    Saved Intelligence <br /> 
    <span className="text-slate-400">Paths</span>
  </h1>

  {/* Description */}
  <div className="max-w-xl mx-auto">
    <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed text-center font-medium">
      Your curated academic sequences and interactive career engineering roadmaps, 
      optimized for your professional trajectory.
    </p>
  </div>
</div>

        {/* Main Container */}
        <div className="max-w-5xl mx-auto space-y-8">
  {savedPaths.map((saved) => (
    <div
      key={saved.id}
      className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-500 overflow-hidden group"
    >
      {/* Header Banner */}
      <div className="p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm text-blue-600">
            <Bookmark className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-black text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
              {saved.title || "Career Roadmap Journey"}
            </h2>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
              Saved on {saved.createdAt || new Date().toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSelectedPath(saved)}
            className="px-5 py-2.5 bg-slate-900 text-white text-xs font-black rounded-xl hover:bg-blue-600 transition-all active:scale-95 shadow-lg shadow-blue-900/10"
          >
            Explore
          </button>
          <button
            onClick={() => removePath(saved.id)}
            className="px-5 py-2.5 bg-slate-100 text-slate-600 dark:text-slate-400 text-xs font-bold rounded-xl hover:bg-red-50 hover:text-red-600 transition-all active:scale-95"
          >
            Remove
          </button>
        </div>
      </div>

      {/* Timeline Sequence */}
      <div className="p-6 md:p-8 bg-white dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-3">
          {saved.path.map((courseId, index) => {
            const course = courses.find((c) => c.id === courseId || c._id === courseId);
            return (
              <div key={index} className="flex items-center gap-3">
                <div className="group/item flex flex-col items-center">
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-5 py-3 rounded-2xl shadow-sm group-hover/item:border-blue-300 transition-all">
                    <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-0.5">
                      Step {String(index + 1).padStart(2, '0')}
                    </p>
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-100">
                      {course?.name || courseId}
                    </p>
                  </div>
                </div>

                {index < saved.path.length - 1 && (
                  <div className="w-8 h-[1px] bg-slate-200 relative">
                    <div className="absolute -right-1 -top-1 w-2 h-2 rounded-full bg-slate-300"></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  ))}
</div>

        {/* Beautiful Clean Empty Placeholder State */}
        {savedPaths.length === 0 && (
          <div className="max-w-md mx-auto bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm p-10 text-center mt-12 space-y-4">
            <div className="w-12 h-12 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto border border-slate-100 dark:border-slate-800 shadow-inner">
              <FolderOpen className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
                No Saved Intelligence Paths
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs mx-auto">
                Save custom roadmap sequence tracks right from your interactive
                curriculum intelligence module to track target progress here.
              </p>
            </div>
          </div>
        )}

        {/* Interactive Overlay View Modal Portal Wrapper */}
        {selectedPath && (
          <div
            onClick={() => setSelectedPath(null)}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-all duration-300"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-2xl p-6 md:p-8 max-h-[85vh] overflow-y-auto shadow-2xl border border-slate-100 dark:border-slate-800"
            >
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
                <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  Career Intelligence Graph Path
                </h1>
                <button
                  onClick={() => setSelectedPath(null)}
                  className="text-xs font-semibold px-2.5 py-1 text-slate-400 hover:text-slate-600 dark:text-slate-400 hover:bg-slate-50 rounded-md transition-colors"
                >
                  Close View
                </button>
              </div>

              <div className="space-y-3">
                {selectedPath.path.map((courseId, index) => {
                  const course = courses.find(
                    (c) => c._id === courseId || c.id === courseId,
                  );

                  return (
                    <div
                      key={index}
                      className="flex items-start gap-4 position-relative"
                    >
                      <div className="flex flex-col items-center">
                        <div className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-sm">
                          {index + 1}
                        </div>
                        {index < selectedPath.path.length - 1 && (
                          <div className="w-0.5 h-12 bg-slate-100 my-1"></div>
                        )}
                      </div>
                      <div className="bg-slate-50 border border-slate-100 dark:border-slate-800 p-3.5 rounded-xl flex-1 text-xs font-semibold text-slate-700 dark:text-slate-300 shadow-sm">
                        {course?.name || courseId}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Embedded Component Injector Link */}
        <CareerPathModal
          selectedPath={selectedPath}
          setSelectedPath={setSelectedPath}
          courses={courses}
        />
      </div>
      <Footer />
    </>
  );
}

export default Saved;
