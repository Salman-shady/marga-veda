import React from "react"
import { X, Clock, Compass, TrendingUp, Coins, Award, BrainCircuit, Users, GraduationCap, BarChart } from "lucide-react"

function ViewdetailsCard({ selectedCourse, setSelectedCourse }) {
  if (!selectedCourse) return null

  // Combines fields safely
  const combinedSubjects = [
    ...(selectedCourse.subjects1 || []),
    ...(selectedCourse.subjects2 || [])
  ]

  return (
    <div
      onClick={() => setSelectedCourse(null)}
      className="fixed inset-0 bg-slate-900/30 backdrop-blur-md flex items-center justify-center z-50 p-4 md:p-6 animate-fade-in"
    >
      {/* Premium Content Drawer Container */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-2xl shadow-xl border border-slate-200/60 relative flex flex-col"
      >
        
        {/* Sticky Action Navigation Control Header Bar */}
        <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-md px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="space-y-0.5">
            {selectedCourse.cluster && (
              <span className="text-[10px] font-bold tracking-widest text-violet-600 uppercase bg-violet-50 px-2.5 py-1 rounded-md border border-violet-100/60">
                {selectedCourse.cluster}
              </span>
            )}
          </div>
          <button
            onClick={() => setSelectedCourse(null)}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all active:scale-95"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Core Description Main View Body */}
        <div className="p-6 md:p-8 space-y-10 flex-1">
          
          {/* Header Typography Elements */}
          <div className="space-y-3">
            <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight leading-tight">
              {selectedCourse.name}
            </h1>
            <p className="text-xs md:text-sm text-slate-500 leading-relaxed font-medium max-w-3xl">
              {selectedCourse.description}
            </p>
          </div>

          {/* Interactive Metric Information Dashboard Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {selectedCourse.level && <InfoCard title="Level" value={selectedCourse.level} icon={<GraduationCap />} />}
            {selectedCourse.after && <InfoCard title="Next Target" value={selectedCourse.after} icon={<Compass />} />}
            {selectedCourse.duration && <InfoCard title="Duration" value={selectedCourse.duration} icon={<Clock />} />}
            {selectedCourse.eligibility && <InfoCard title="Eligibility" value={selectedCourse.eligibility} icon={<Award />} />}
            {selectedCourse.difficultyLevel && <InfoCard title="Difficulty" value={selectedCourse.difficultyLevel} icon={<BrainCircuit />} />}
            {selectedCourse.demandTrend && <InfoCard title="Demand Trend" value={selectedCourse.demandTrend} icon={<TrendingUp />} />}
            {selectedCourse.avgFees && <InfoCard title="Average Fees" value={`₹ ${selectedCourse.avgFees}`} icon={<Coins />} />}
          </div>

          {/* Categorized Tag Lists Grid Section Container */}
          <div className="space-y-8 pt-2">
            
            {combinedSubjects.length > 0 && (
              <Section title="Core Curricular Subjects">
                {combinedSubjects.map((item, idx) => <Tag key={idx} text={item} variant="indigo" />)}
              </Section>
            )}

            {selectedCourse.skillsGained?.length > 0 && (
              <Section title="Professional Skills Gained">
                {selectedCourse.skillsGained.map((item, idx) => <Tag key={idx} text={item} variant="slate" />)}
              </Section>
            )}

            {selectedCourse.entranceExams?.length > 0 && (
              <Section title="Target Entrance Examinations">
                {selectedCourse.entranceExams.map((item, idx) => <Tag key={idx} text={item} variant="violet" />)}
              </Section>
            )}

            {selectedCourse.futureScope?.length > 0 && (
              <Section title="Future Strategic Scope">
                {selectedCourse.futureScope.map((item, idx) => <Tag key={idx} text={item} variant="slate" />)}
              </Section>
            )}

            {selectedCourse.recommendedFor?.length > 0 && (
              <Section title="Recommended Backgrounds">
                {selectedCourse.recommendedFor.map((item, idx) => <Tag key={idx} text={item} variant="slate" />)}
              </Section>
            )}

            {selectedCourse.topColleges?.length > 0 && (
              <Section title="Primary Elite Institutions">
                {selectedCourse.topColleges.map((item, idx) => <Tag key={idx} text={item} variant="slate" />)}
              </Section>
            )}

            {selectedCourse.scholarships?.length > 0 && (
              <Section title="Available Financial Scholarships">
                {selectedCourse.scholarships.map((item, idx) => <Tag key={idx} text={item} variant="slate" />)}
              </Section>
            )}

            {selectedCourse.relatedCourses?.length > 0 && (
              <Section title="Cross-Functional Alternates">
                {selectedCourse.relatedCourses.map((item, idx) => <Tag key={idx} text={item} variant="slate" />)}
              </Section>
            )}

            {selectedCourse.famousPeople?.length > 0 && (
              <Section title="Notable Pioneers & Leaders">
                {selectedCourse.famousPeople.map((item, idx) => <Tag key={idx} text={item} variant="slate" />)}
              </Section>
            )}

          </div>
        </div>

        {/* Modal Action Status Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex justify-end">
          <button
            onClick={() => setSelectedCourse(null)}
            className="bg-slate-950 hover:bg-slate-900 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-sm active:scale-95"
          >
            Close Details
          </button>
        </div>

      </div>
    </div>
  )
}

/* Premium Dynamic Mini-Card Information Node Component */
function InfoCard({ title, value, icon }) {
  return (
    <div className="bg-slate-50/60 border border-slate-100/80 rounded-xl p-4 space-y-2 flex flex-col justify-between transition-all hover:bg-slate-50 hover:border-slate-200">
      <div className="flex items-center justify-between text-slate-400">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
          {title}
        </span>
        {icon && React.cloneElement(icon, { className: "w-3.5 h-3.5 stroke-[2]" })}
      </div>
      <p className="text-xs font-bold text-slate-800 leading-snug tracking-tight">
        {value || "---"}
      </p>
    </div>
  )
}

/* Structural Category Divider Sub-Component */
function Section({ title, children }) {
  return (
    <div className="space-y-3.5">
      <h3 className="text-xs font-bold text-slate-900 tracking-wider uppercase flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-violet-500 inline-block"></span>
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {children}
      </div>
    </div>
  )
}

/* Premium Scaled Colored Tags Component */
function Tag({ text, variant = "slate" }) {
  const styles = {
    slate: "bg-slate-50 text-slate-600 border-slate-200/80 hover:bg-slate-100/80 hover:text-slate-900",
    indigo: "bg-indigo-50/60 text-indigo-700 border-indigo-100/80 hover:bg-indigo-100/80",
    violet: "bg-violet-50/60 text-violet-700 border-violet-100/80 hover:bg-violet-100/80"
  }

  return (
    <div className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all shadow-sm cursor-default select-none ${styles[variant]}`}>
      {text}
    </div>
  )
}

export default ViewdetailsCard