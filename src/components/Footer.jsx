import { Link } from "react-router-dom"
import { ArrowUpRight, Sparkles, Shield, Compass, Grid } from "lucide-react"

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#090D16] text-slate-200 mt-24 border-t border-slate-900">

      {/* Premium Low-Opacity Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-violet-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-fuchsia-500/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 py-16">

        {/* Top Section Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* Brand Presentation */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-violet-600 flex items-center justify-center text-white text-lg font-medium shadow-sm">
                ✦
              </div>
              <div className="space-y-0.5">
                <h1 className="text-xl font-black text-white tracking-tight flex items-center gap-0.5">
                  MargaVeda
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-500 inline-block"></span>
                </h1>
                <p className="text-[9px] uppercase tracking-[0.25em] text-slate-500 font-bold">
                  Career Intelligence
                </p>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Empowering students with structured educational roadmaps, interactive academic sequences, and verified pathways to achieve clear career milestones.
            </p>
          </div>

          {/* Quick Platform Links */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold text-white tracking-wider uppercase flex items-center gap-2">
              <Grid className="w-3.5 h-3.5 text-slate-500" /> Platform Navigation
            </h2>
            <div className="flex flex-col gap-3 text-xs">
              <FooterLink to="/" text="Home Portal" />
              <FooterLink to="/streams" text="Explore Streams" />
              <FooterLink to="/saved" text="Saved Intelligence Paths" />
              <FooterLink to="/career-planner" text="Career Path Planner" />
            </div>
          </div>

          {/* Functional Features Highlight */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold text-white tracking-wider uppercase flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-slate-500" /> Core Features
            </h2>
            <div className="flex flex-col gap-3 text-xs">
              <Feature text="Interactive Career Graphs" />
              <Feature text="Academic Path Intelligence" />
              <Feature text="Future Course Mapping" />
              <Feature text="Job Opportunity Insights" />
            </div>
          </div>

          {/* Vision Statement & Metrics */}
          <div className="space-y-5">
            <h2 className="text-xs font-bold text-white tracking-wider uppercase flex items-center gap-2">
              <Compass className="w-3.5 h-3.5 text-slate-500" /> Our Vision
            </h2>
            <p className="text-slate-400 text-xs leading-relaxed">
              Simplifying student choice frameworks by consolidating independent higher education tracks, entry exams, and professional roles into unified maps.
            </p>

            {/* Micro-Metrics Display Cards */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="bg-slate-900/40 border border-slate-800/60 rounded-xl p-3 text-center backdrop-blur-sm">
                <h3 className="text-lg font-black text-violet-400">5+</h3>
                <p className="text-slate-500 text-[10px] uppercase tracking-wider font-semibold mt-0.5">Streams</p>
              </div>
              <div className="bg-slate-900/40 border border-slate-800/60 rounded-xl p-3 text-center backdrop-blur-sm">
                <h3 className="text-lg font-black text-fuchsia-400">100+</h3>
                <p className="text-slate-500 text-[10px] uppercase tracking-wider font-semibold mt-0.5">Pathways</p>
              </div>
            </div>
          </div>

        </div>

        {/* Clean, Thin Gradient Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent my-12" />

        {/* Copyright & Social Footnotes */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-xs text-center sm:text-left">
            &copy; 2026 MargaVeda. Engineered to deliver clarity in professional career planning.
          </p>

          <div className="flex items-center gap-2.5">
            <SocialButton text="LinkedIn" href="#" />
            <SocialButton text="GitHub" href="#" />
            <SocialButton text="Portfolio" href="#" />
          </div>
        </div>

      </div>
    </footer>
  )
}

/* Premium Footer Link with micro-slide animation */
function FooterLink({ to, text }) {
  return (
    <Link
      to={to}
      className="text-slate-400 hover:text-white transition-all duration-200 hover:translate-x-0.5 inline-block"
    >
      {text}
    </Link>
  )
}

/* Minimal Checklist Feature Item */
function Feature({ text }) {
  return (
    <div className="flex items-center gap-2.5 text-slate-400">
      <div className="w-1 h-1 rounded-full bg-violet-500 shrink-0" />
      <span>{text}</span>
    </div>
  )
}

/* Premium Outlined Social Button Link Component */
function SocialButton({ text, href }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group px-3 py-1.5 rounded-lg bg-slate-900/40 border border-slate-800/80 text-xs font-medium text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-900 transition-all duration-200 inline-flex items-center gap-1"
    >
      {text}
      <ArrowUpRight className="w-3 h-3 text-slate-600 group-hover:text-violet-400 transition-colors" />
    </a>
  )
}

export default Footer