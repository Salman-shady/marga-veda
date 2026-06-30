import React, { useState } from "react";
import {
  Download,
  X,
  BookOpen,
  Layers,
  Award,
  Landmark,
  TrendingUp,
  Clock,
  Sparkles,
} from "lucide-react";

export default function CareerPathModal({
  selectedPath,
  setSelectedPath,
  courses,
}) {
  const [activeTab, setActiveTab] = useState("overview");

  // Close if no path selected
  if (!selectedPath) return null;

  // MAP ALL COURSES
  const mappedCourses = selectedPath.path
    .map((courseId) =>
      courses.find((c) => c._id === courseId)
    )
    .filter(Boolean);

  // DOWNLOAD PDF
  const handleDownloadPDF = () => {
    const printWindow = window.open("", "_blank");

    printWindow.document.write(`
      <html>
        <head>
          <title>MargaVeda Career Pathway</title>

          <style>
            body {
              font-family: system-ui, sans-serif;
              padding: 40px;
              color: #1f2937;
              line-height: 1.6;
              background: #f8fafc;
            }

            .main-title {
              font-size: 32px;
              font-weight: 800;
              margin-bottom: 40px;
              color: #111827;
            }

            .course-card {
              background: white;
              border-radius: 20px;
              padding: 30px;
              margin-bottom: 40px;
              border: 1px solid #e5e7eb;
              box-shadow: 0 5px 15px rgba(0,0,0,0.05);
            }

            .step {
              display: inline-block;
              background: #2563eb;
              color: white;
              padding: 6px 14px;
              border-radius: 999px;
              font-size: 12px;
              font-weight: bold;
              margin-bottom: 16px;
            }

            h1 {
              margin: 0;
              color: #111827;
            }

            .badge {
              display: inline-block;
              margin-top: 10px;
              background: #eff6ff;
              color: #1d4ed8;
              padding: 6px 14px;
              border-radius: 999px;
              font-size: 12px;
              font-weight: 600;
            }

            h3 {
              margin-top: 28px;
              color: #374151;
            }

            ul {
              padding-left: 22px;
            }

            li {
              margin-bottom: 6px;
            }

            .grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 20px;
            }

            .card {
              background: #f9fafb;
              padding: 16px;
              border-radius: 14px;
            }

          </style>

        </head>

        <body>

          <div class="main-title">
            MargaVeda Career Intelligence Pathway
          </div>

          ${mappedCourses
            .map(
              (course, index) => `
            
            <div class="course-card">

              <div class="step">
                Step ${index + 1}
              </div>

              <h1>${course.name}</h1>

              <div class="badge">
                ${course.level} • ${course.duration}
              </div>

              <p>
                <strong>Description:</strong>
                ${course.description}
              </p>

              <p>
                <strong>Eligibility:</strong>
                ${course.eligibility}
              </p>

              <div class="grid">

                <div class="card">
                  <h3>Core Subjects</h3>

                  <ul>
                    ${[
                      ...(course.subjects1 || []),
                      ...(course.subjects2 || []),
                    ]
                      .map((s) => `<li>${s}</li>`)
                      .join("")}
                  </ul>
                </div>

                <div class="card">
                  <h3>Skills Gained</h3>

                  <ul>
                    ${(course.skillsGained || [])
                      .map((s) => `<li>${s}</li>`)
                      .join("")}
                  </ul>
                </div>

              </div>

              <h3>Top Colleges</h3>

              <ul>
                ${(course.topColleges || [])
                  .map((college) => `<li>${college}</li>`)
                  .join("")}
              </ul>

              <h3>Entrance Exams</h3>

              <ul>
                ${(course.entranceExams || [])
                  .map((exam) => `<li>${exam}</li>`)
                  .join("")}
              </ul>

            </div>

          `
            )
            .join("")}

          <script>
            window.print();
          </script>

        </body>
      </html>
    `);

    printWindow.document.close();
  };

  return (
    <div
      onClick={() => setSelectedPath(null)}
      className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-6xl rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
      >

        {/* HEADER */}
        <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-8 text-white flex items-center justify-between">

          <div>

            <p className="uppercase tracking-[0.3em] text-xs opacity-80">
              MargaVeda
            </p>

            <h1 className="text-4xl font-black mt-2">
              Career Intelligence Pathway
            </h1>

          </div>

          <button
            onClick={() => setSelectedPath(null)}
            className="bg-white/20 hover:bg-white/30 transition-all p-3 rounded-2xl"
          >
            <X />
          </button>

        </div>

        {/* CONTENT */}
        <div className="flex-1 overflow-y-auto p-8 bg-slate-50 space-y-8">

          {mappedCourses.map((course, index) => (

            <div
              key={course.id}
              className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm"
            >

              {/* TOP */}
              <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-6 text-white">

                <div className="flex justify-between flex-wrap gap-4">

                  <div>

                    <p className="uppercase tracking-widest text-xs opacity-70">
                      Step {index + 1}
                    </p>

                    <h2 className="text-3xl font-black mt-2">
                      {course.name}
                    </h2>

                  </div>

                  <div className="flex gap-3 flex-wrap">

                    <div className="bg-white/10 px-4 py-2 rounded-2xl text-sm font-semibold">
                      {course.level}
                    </div>

                    <div className="bg-cyan-500 px-4 py-2 rounded-2xl text-sm font-semibold">
                      {course.duration}
                    </div>

                  </div>

                </div>

              </div>

              {/* BODY */}
              <div className="p-6 space-y-8">

                {/* Description */}
                <div>

                  <h3 className="font-bold text-slate-900 flex items-center gap-2 mb-3">
                    <BookOpen className="w-5 h-5 text-cyan-500" />
                    Program Overview
                  </h3>

                  <p className="text-slate-600 leading-relaxed">
                    {course.description}
                  </p>

                </div>

                {/* GRID */}
                <div className="grid md:grid-cols-2 gap-5">

                  {/* Eligibility */}
                  <div className="bg-slate-50 rounded-2xl p-5">

                    <h3 className="font-bold text-slate-800 mb-3">
                      Eligibility
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {course.eligibility}
                    </p>

                  </div>

                  {/* Skills */}
                  <div className="bg-slate-50 rounded-2xl p-5">

                    <h3 className="font-bold text-slate-800 mb-3">
                      Skills Gained
                    </h3>

                    <div className="flex flex-wrap gap-2">

                      {(course.skillsGained || []).map((skill, idx) => (

                        <span
                          key={idx}
                          className="bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full text-xs font-semibold"
                        >
                          {skill}
                        </span>

                      ))}

                    </div>

                  </div>

                </div>

                {/* Subjects */}
                <div>

                  <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <Layers className="w-5 h-5 text-blue-500" />
                    Core Subjects
                  </h3>

                  <div className="flex flex-wrap gap-2">

                    {[
                      ...(course.subjects1 || []),
                      ...(course.subjects2 || []),
                    ].map((subject, idx) => (

                      <span
                        key={idx}
                        className="bg-slate-100 text-slate-700 px-3 py-2 rounded-xl text-sm"
                      >
                        {subject}
                      </span>

                    ))}

                  </div>

                </div>

                {/* Colleges */}
                <div>

                  <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <Landmark className="w-5 h-5 text-indigo-500" />
                    Top Colleges
                  </h3>

                  <div className="grid md:grid-cols-2 gap-3">

                    {(course.topColleges || []).map((college, idx) => (

                      <div
                        key={idx}
                        className="bg-indigo-50 border border-indigo-100 text-indigo-700 px-4 py-3 rounded-2xl text-sm font-medium"
                      >
                        {college}
                      </div>

                    ))}

                  </div>

                </div>

                {/* Exams */}
                <div>

                  <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <Award className="w-5 h-5 text-pink-500" />
                    Entrance Exams
                  </h3>

                  <div className="flex flex-wrap gap-2">

                    {(course.entranceExams || []).map((exam, idx) => (

                      <span
                        key={idx}
                        className="bg-pink-100 text-pink-700 px-3 py-2 rounded-full text-sm font-semibold"
                      >
                        {exam}
                      </span>

                    ))}

                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

        {/* FOOTER */}
        <div className="p-5 border-t border-slate-200 bg-white flex justify-between items-center flex-wrap gap-4">

          <p className="text-sm text-slate-500">
            Download your complete academic intelligence roadmap.
          </p>

          <button
            onClick={handleDownloadPDF}
            className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-3 transition-all"
          >

            <Download className="w-5 h-5" />

            Download PDF

          </button>

        </div>

      </div>
    </div>
  );
}