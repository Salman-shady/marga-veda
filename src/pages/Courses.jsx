import { useParams, useNavigate } from "react-router-dom"
import { useState } from "react"
import { Clock, BrainCircuit, Coins, ArrowRight, Layers, Search } from "lucide-react"

import courses from "../data/courses.json"
import ViewdetailsCard from "../components/ViewdetailsCard"
import Header from "../components/Header"
import Footer from "../components/Footer"

function Courses() {
  const navigate = useNavigate()
  const { streamId } = useParams()
  const [selectedCourse, setSelectedCourse] = useState(null)

  const filteredCourses = courses.filter(
    (course) => course.streams.includes(streamId) && course.level === "Undergraduate (UG)"
  )

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col font-sans antialiased text-slate-800 dark:text-slate-100">
      <Header />

      <main className="flex-1 p-6 md:p-12 max-w-6xl w-full mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-50 text-xs font-semibold tracking-wider text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700/60">
            <Layers className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" /> Academic Programs
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight capitalize">
            {streamId} Courses
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
            Choose from a structured catalog of undergraduate programs mapped to your professional goals.
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-slate-200 dark:border-slate-700/80 transition-all duration-300 group"
            >
              <div>
                <span className="text-[10px] font-bold tracking-widest text-violet-600 uppercase bg-violet-50 px-2.5 py-1 rounded-md border border-violet-100/60">
                  {course.cluster}
                </span>
                <h2 className="text-lg font-bold mt-4 text-slate-900 dark:text-white leading-snug group-hover:text-violet-600 transition-colors">
                  {course.name}
                </h2>
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                  {course.description}
                </p>
              </div>

              {/* Data Metrics */}
              <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 space-y-3">
                <Metric icon={<Clock className="w-3.5 h-3.5" />} label="Duration" value={course.duration} />
                <Metric icon={<BrainCircuit className="w-3.5 h-3.5" />} label="Difficulty" value={course.difficultyLevel} />
                <Metric icon={<Coins className="w-3.5 h-3.5" />} label="Fees" value={`₹ ${course.avgFees}`} />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-8">
                <button
                  onClick={() => navigate(`/roadmap/${course._id}`)}
                  className="flex-1 bg-slate-950 hover:bg-violet-600 text-white text-xs font-bold py-3 px-4 rounded-xl inline-flex items-center justify-center gap-1 transition-all active:scale-98 shadow-sm"
                >
                  Roadmap
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setSelectedCourse(course)}
                  className="px-4 py-3 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 bg-slate-50 border border-slate-200 dark:border-slate-700/60 hover:bg-slate-100 hover:text-slate-900 dark:text-white transition-all active:scale-98"
                >
                  Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredCourses.length === 0 && (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-slate-300" />
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">No courses found</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Try selecting a different stream to view available programs.</p>
          </div>
        )}

        {/* Modal */}
        {selectedCourse && (
          <ViewdetailsCard selectedCourse={selectedCourse} setSelectedCourse={setSelectedCourse} />
        )}
      </main>

      <Footer />
    </div>
  )
}

/* Helper Component for Data Metrics */
function Metric({ icon, label, value }) {
  return (
    <div className="flex justify-between items-center text-xs">
      <span className="text-slate-400 flex items-center gap-1.5 font-medium">
        {icon} {label}
      </span>
      <span className="text-slate-900 dark:text-white font-bold">{value}</span>
    </div>
  )
}

export default Courses