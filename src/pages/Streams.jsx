import { useState } from "react"
import streams from "../data/streams.json"
import { useNavigate } from "react-router-dom"
import Header from "../components/Header"
import Footer from "../components/Footer"
import ViewdetailsCard from "../components/ViewdetailsCard"
import { Atom, Briefcase, Palette, Wrench, Terminal, ArrowRight, Layers } from "lucide-react"

// Elegant map connecting your data IDs to beautifully rendering Lucide components
const iconMap = {
  science: <Atom className="w-6 h-6 text-violet-500" />,
  commerce: <Briefcase className="w-6 h-6 text-emerald-500" />,
  arts: <Palette className="w-6 h-6 text-fuchsia-500" />,
  diploma: <Wrench className="w-6 h-6 text-amber-500" />,
  computer: <Terminal className="w-6 h-6 text-blue-500" />
}

function Streams() {
  const navigate = useNavigate()
  const [selectedDetails, setSelectedDetails] = useState(null)

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col justify-between font-sans antialiased text-slate-800 dark:text-slate-100">
      <Header />

      {/* Main Container */}
      <main className="flex-1 p-6 md:p-12 max-w-6xl w-full mx-auto">
        
        {/* Minimalist Centered Header */}
        <div className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-50 text-xs font-semibold tracking-wider text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700/60">
            <Layers className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" /> Academic Disciplines
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Explore Career Streams
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
            Discover carefully mapped educational pathways tailored to guide your transition from foundational learning to target professional industries.
          </p>
        </div>

        {/* Stream Responsive Presentation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {streams.map((stream) => (
            <div
              key={stream.id || stream._id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-slate-200 dark:border-slate-700/80 transition-all duration-300 group"
            >
              <div>
                {/* Modern Framed Structural Icon Container */}
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 dark:border-slate-800 flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform">
                  {iconMap[stream.id] || <Layers className="w-6 h-6 text-slate-400" />}
                </div>

                {/* Stream Metadata Heading Info */}
                <h2 className="text-xl font-bold mt-5 text-slate-900 dark:text-white group-hover:text-violet-600 transition-colors">
                  {stream.name}
                </h2>

                <p className="mt-3 text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  {stream.description}
                </p>
              </div>

              {/* Action Operations Control Block */}
              <div className="flex items-center gap-3 mt-8">
                <button
                  onClick={() => navigate(`/courses/${stream._id || stream.id}`)}
                  className="flex-1 bg-slate-950 hover:bg-violet-600 text-white text-xs font-bold py-3 px-4 rounded-xl inline-flex items-center justify-center gap-1 transition-all active:scale-98 shadow-sm"
                >
                  Explore Maps
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => setSelectedDetails(stream)}
                  className="px-4 py-3 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 bg-slate-50 border border-slate-200 dark:border-slate-700/60 hover:bg-slate-100 hover:text-slate-900 dark:text-white transition-all active:scale-98"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Breakdown View Overlay Modal */}
        {selectedDetails && (
          <ViewdetailsCard
            selectedCourse={selectedDetails}
            setSelectedCourse={setSelectedDetails}
          />
        )}
      </main>

      <Footer />
    </div>
  )
}

/* Extra Structural Components (Retained & restyled for clean architecture) */
function InfoCard({ title, value }) {
  return (
    <div className="bg-slate-50/50 border border-slate-100 dark:border-slate-800 rounded-xl p-5 hover:border-slate-200 dark:border-slate-700 transition-all">
      <h3 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight">
        {title}
      </h3>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
        {value}
      </p>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div className="mt-10 space-y-4">
      <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {children}
      </div>
    </div>
  )
}

function Tag({ text }) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3.5 py-1.5 rounded-lg text-xs text-slate-600 dark:text-slate-400 font-semibold shadow-sm hover:border-slate-300 hover:text-slate-900 dark:text-white transition-all select-none">
      {text}
    </div>
  )
}

export default Streams