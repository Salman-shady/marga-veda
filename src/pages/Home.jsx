import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import { Sparkles, Compass, ArrowRight, ClipboardList } from "lucide-react";
import heroImage from "../assets/image copy.png";

const features = [
  {
    title: "Streams Explorer",
    description: "Explore Science, Commerce, Arts, and other educational streams based on your interests and goals.",
    path: "/streams",
    icon: "🎓",
  },
  {
    title: "Saved Paths",
    description: "Access your bookmarked career paths, courses, and recommendations for future reference.",
    path: "/saved",
    icon: "⭐",
  },
  {
    title: "Competitive Exams",
    description: "Discover UPSC, KPSC, SSC, Banking, and other competitive exams with preparation guidance.",
    path: "/competitive-exams",
    icon: "📚",
  },
  {
    title: "Programming Roadmaps",
    description: "Follow structured learning plans for Python, Java, JavaScript, and other technologies.",
    path: "/programming-roadmap",
    icon: "💻",
  },
  {
    title: "Internship Explorer",
    description: "Explore internship opportunities and understand the skills required for each role.",
    path: "/internships",
    icon: "🚀",
  },
  {
    title: "Career Path Planner",
    description: "Visualize complete career journeys from learning and projects to internships and jobs.",
    path: "/career-planner",
    icon: "🛤️",
  },
  {
    title: "AI Mentor",
    description: "Future AI-powered assistant that will provide personalized career and learning guidance.",
    path: "/ai-mentor",
    icon: "🤖",
  },
];

const highlights = [
  {
    title: "Career Guidance",
    description: "Explore multiple career opportunities based on your interests, skills, and educational background.",
    icon: "🎯",
    bg: "bg-orange-50 dark:bg-orange-950/20 text-orange-600 dark:text-orange-400",
  },
  {
    title: "Learning Roadmaps",
    description: "Get structured step-by-step roadmaps to achieve your dream career in technology, commerce, science, and more.",
    icon: "🛣️",
    bg: "bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400",
  },
  {
    title: "Future Ready Skills",
    description: "Learn modern industry skills and discover trending careers with real-world opportunities and growth.",
    icon: "🚀",
    bg: "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400",
  },
];

function Home() {
  const navigate = useNavigate();

  return (
    /* Standard Website Background: Solid, clean, and highly legible across light and dark modes */
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Header />

      {/* Hero Section */}
      <section className="relative px-6 pt-24 pb-16 bg-transparent overflow-hidden">
        {/* Soft Ambient Glow - kept subtle to give depth without being a loud background */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-violet-500/10 via-fuchsia-500/5 to-transparent blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">

          {/* Left Text Content */}
          <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Elegant Minimalist Light Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors cursor-default group hover:border-violet-500/30">
              <Sparkles className="w-3.5 h-3.5 text-violet-500 animate-pulse" />
              <span className="bg-gradient-to-r from-slate-700 to-slate-900 dark:from-slate-300 dark:to-slate-100 bg-clip-text text-transparent uppercase tracking-[0.15em] text-xs font-bold">
                Intelligent Career Guidance
              </span>
            </div>

            {/* High-Contrast Modern Typography */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mt-8 leading-[1.1] tracking-tight text-slate-900 dark:text-white max-w-2xl">
              Discover Your Perfect{" "}
              <span className="bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600 bg-clip-text text-transparent">
                Career Pathway
              </span>
            </h1>

            <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base md:text-lg mt-6 max-w-xl leading-relaxed font-medium">
              MargaVeda decodes academic complexity into clear, step-by-step
              sequential roadmaps—mapping pipelines from core streams to your
              dream graduation tracks and jobs.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-10 w-full sm:w-auto justify-center lg:justify-start">
              <Link
                to="/streams"
                className="group bg-slate-950 hover:bg-slate-900 dark:bg-slate-100 dark:hover:bg-white dark:text-slate-950 text-white px-6 py-3.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2 transition-all shadow-sm active:scale-[0.98]"
              >
                <Compass className="w-4 h-4 text-white dark:text-slate-950 group-hover:rotate-45 transition-transform duration-300" />
                Explore Streams
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <button
                onClick={() => navigate("/assignment")}
                className="group px-6 py-3.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 inline-flex items-center justify-center gap-2 transition-all shadow-sm shadow-violet-500/25 active:scale-[0.98]"
              >
                <ClipboardList className="w-4 h-4" />
                Vocational Courses
                <ArrowRight className="w-3.5 h-3.5 opacity-70 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Image Content */}
          <div className="flex-1 w-full max-w-lg lg:max-w-none relative mt-12 lg:mt-0">
            <div className="relative w-full aspect-square md:aspect-[4/3] lg:aspect-square flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-violet-200 to-sky-200 dark:from-violet-900/10 dark:to-sky-900/10 rounded-full blur-3xl opacity-40 animate-pulse" />
              <img
                src={heroImage}
                alt="Illustration representing global career mapping pathways"
                className="relative z-10 w-full h-full object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

        </div>
      </section>

      {/* Ecosystem Section */}
      <section className="py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-5xl font-black text-slate-900 dark:text-white tracking-tight">
              The Marga Veda <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">Ecosystem</span>
            </h2>
            <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed">
              A comprehensive intelligent platform designed to streamline your
              academic sequences, skill development, and professional career
              trajectory.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-white dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80 p-8 rounded-3xl hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:border-violet-200 dark:hover:border-violet-500/30 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="text-4xl mb-6 transform group-hover:scale-110 transition-transform duration-300" role="img" aria-hidden="true">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white mb-3 tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm mb-8 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <button
                  onClick={() => navigate(feature.path)}
                  aria-label={`Explore the ${feature.title} module`}
                  className="w-full py-3 bg-slate-950 dark:bg-slate-800 hover:bg-violet-600 dark:hover:bg-violet-600 text-white text-xs font-black uppercase tracking-widest rounded-xl transition-all shadow-lg shadow-slate-900/10 active:scale-[0.95]"
                >
                  Explore Module
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Selection ("Why Choose Us") */}
      <section className="mt-28 px-6 max-w-7xl mx-auto mb-24">
        <h2 className="text-4xl font-bold text-center text-slate-900 dark:text-white tracking-tight">
          Why Choose MargaVeda?
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-14">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="bg-white dark:bg-slate-900/60 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200/80 dark:border-slate-800/80"
            >
              <div className={`w-14 h-14 ${highlight.bg} rounded-2xl flex items-center justify-center text-2xl`} role="img" aria-hidden="true">
                {highlight.icon}
              </div>
              <h3 className="text-2xl font-bold mt-6 text-slate-900 dark:text-slate-100 tracking-tight">
                {highlight.title}
              </h3>
              <p className="text-slate-500 dark:text-slate-400 mt-4 leading-relaxed text-sm">
                {highlight.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;