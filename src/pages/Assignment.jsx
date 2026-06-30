import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ArrowRight, CheckCircle2, ChevronLeft, BookOpen, Sparkles, RotateCcw } from "lucide-react";

/* ─── Career Database ───────────────────────────────────────────────── */
const CAREER_DB = [
  /* < 35% */
  { name: "Photography", pctMin: 0, isDegree: false, interests: ["Creative Arts", "Photography"], emoji: "📸", whyMatch: "A skill-based career where creativity and eye matter more than marks.", skills: "Camera handling, Lighting, Editing", course: "Diploma in Photography", duration: "6–12 months", salary: "₹2L – ₹8L/yr" },
  { name: "Videography", pctMin: 0, isDegree: false, interests: ["Creative Arts", "Photography"], emoji: "🎥", whyMatch: "Hands-on profession where storytelling and technical skill drive success.", skills: "Video shooting, Editing, Storytelling", course: "Certificate in Videography", duration: "3–9 months", salary: "₹2L – ₹10L/yr" },
  { name: "Video Editing", pctMin: 0, isDegree: false, interests: ["Creative Arts", "Photography", "Technology"], emoji: "✂️", whyMatch: "High demand in media and YouTube — marks are not a barrier.", skills: "DaVinci Resolve, Premiere Pro, Color Grading", course: "Online Video Editing Course", duration: "3–6 months", salary: "₹2.5L – ₹8L/yr" },
  { name: "Beautician", pctMin: 0, isDegree: false, interests: ["Creative Arts", "Healthcare"], emoji: "💄", whyMatch: "Thriving creative career with strong local and salon-based demand.", skills: "Skincare, Makeup, Haircare", course: "Diploma in Beauty & Cosmetology", duration: "6–12 months", salary: "₹1.8L – ₹5L/yr" },
  { name: "Tailoring", pctMin: 0, isDegree: false, interests: ["Creative Arts", "Entrepreneurship"], emoji: "🧵", whyMatch: "Practical skill-based career with entrepreneurship potential.", skills: "Stitching, Pattern making, Design basics", course: "Certificate in Fashion Stitching", duration: "6 months", salary: "₹1.5L – ₹4L/yr" },
  { name: "Electrician", pctMin: 0, isDegree: false, interests: ["Technology", "Entrepreneurship"], emoji: "⚡", whyMatch: "Huge demand across housing and industry — a reliable trade skill.", skills: "Wiring, Circuit basics, Safety", course: "ITI Electrician", duration: "2 years", salary: "₹2L – ₹5L/yr" },
  { name: "Plumber", pctMin: 0, isDegree: false, interests: ["Entrepreneurship"], emoji: "🔧", whyMatch: "Essential trade skill with constant demand in real estate and housing.", skills: "Pipe fitting, Repair, Blueprint reading", course: "ITI Plumbing", duration: "1-2 years", salary: "₹2L - ₹4L/yr" },
  { name: "Carpenter", pctMin: 0, isDegree: false, interests: ["Creative Arts", "Entrepreneurship"], emoji: "saws", whyMatch: "Hands-on crafting career for furniture and interior woodwork.", skills: "Woodworking, Measurement, Tool handling", course: "ITI Carpentry", duration: "1-2 years", salary: "₹2L - ₹5L/yr" },
  { name: "Farming", pctMin: 0, isDegree: false, interests: ["Government Jobs", "Entrepreneurship"], emoji: "🌾", whyMatch: "With modern agri-tech, farming is evolving into a highly profitable career.", skills: "Crop management, Soil science", course: "Agriculture Diploma", duration: "1–2 years", salary: "₹2L – ₹10L+" },
  { name: "Poultry Farming", pctMin: 0, isDegree: false, interests: ["Commerce & Business", "Entrepreneurship"], emoji: "🐔", whyMatch: "High-yield agribusiness with fast returns and local demand.", skills: "Livestock management, Business operations", course: "Poultry Farming Certificate", duration: "3-6 months", salary: "₹3L - ₹12L+" },

  /* 35–60% */
  { name: "Content Creator", pctMin: 35, isDegree: false, interests: ["Creative Arts", "Technology", "Entrepreneurship"], emoji: "🎬", whyMatch: "Your creativity can build a strong personal brand without needing high marks.", skills: "Script writing, Video editing, SEO", course: "Digital Content Creation", duration: "Self-paced", salary: "₹2L – ₹15L/yr" },
  { name: "Blogger", pctMin: 35, isDegree: false, interests: ["Creative Arts", "Humanities", "Liberal Arts"], emoji: "✍️", whyMatch: "Writing for blogs or brands is a flexible remote career.", skills: "Writing, SEO, WordPress", course: "Content Writing Certification", duration: "1–3 months", salary: "₹2L – ₹7L/yr" },
  { name: "Social Media Manager", pctMin: 35, isDegree: false, interests: ["Commerce & Business", "Creative Arts"], emoji: "📱", whyMatch: "Businesses need skilled social media managers — a creative, strategic role.", skills: "Instagram, Meta Ads, Canva, Copywriting", course: "Social Media Marketing", duration: "1–3 months", salary: "₹2.5L – ₹8L/yr" },
  { name: "Insurance Advisor", pctMin: 35, isDegree: false, interests: ["Finance", "Commerce & Business"], emoji: "🛡️", whyMatch: "Sales-driven career with good commission income and low barrier to entry.", skills: "Communication, Finance basics", course: "IRDA Certification", duration: "1 month", salary: "₹2L – ₹8L/yr (commission)" },
  { name: "Event Management", pctMin: 35, isDegree: false, interests: ["Commerce & Business", "Creative Arts", "Entrepreneurship"], emoji: "🎪", whyMatch: "Exciting people-focused career managing weddings and corporate events.", skills: "Planning, Budgeting, Communication", course: "Diploma in Event Management", duration: "6–12 months", salary: "₹2.5L – ₹8L/yr" },
  { name: "Real Estate", pctMin: 35, isDegree: false, interests: ["Commerce & Business", "Finance", "Entrepreneurship"], emoji: "🏠", whyMatch: "High-commission career in a growing property market.", skills: "Negotiation, Market knowledge", course: "RERA Registration", duration: "1–2 months", salary: "₹3L – ₹12L/yr" },
  { name: "Fitness Trainer", pctMin: 35, isDegree: false, interests: ["Healthcare", "Entrepreneurship"], emoji: "🏋️", whyMatch: "Health and fitness is booming — strong demand in gyms and online coaching.", skills: "Anatomy basics, Training techniques", course: "ACE / ISSA Certification", duration: "3–6 months", salary: "₹2L – ₹8L/yr" },
  { name: "Yoga Instructor", pctMin: 35, isDegree: false, interests: ["Healthcare", "Humanities"], emoji: "🧘", whyMatch: "Globally recognized Indian wellness career with rising demand.", skills: "Yoga postures, Teaching skills", course: "200-hour RYT Certification", duration: "1–3 months", salary: "₹2L – ₹7L/yr" },
  { name: "Photography Business", pctMin: 35, isDegree: false, interests: ["Photography", "Entrepreneurship", "Commerce & Business"], emoji: "📸", whyMatch: "Combine creative photography with business management.", skills: "Photography, Client Management, Marketing", course: "Diploma in Photography & Business", duration: "1 year", salary: "₹4L - ₹15L/yr" },

  /* 60–75% */
  { name: "Interior Design", pctMin: 60, isDegree: false, interests: ["Creative Arts", "Commerce & Business"], emoji: "🛋️", whyMatch: "Blend of creativity and technical skill — great demand in housing.", skills: "AutoCAD, SketchUp, Space planning", course: "Diploma in Interior Design", duration: "1-2 years", salary: "₹3L – ₹12L/yr" },
  { name: "Graphic Design", pctMin: 60, isDegree: false, interests: ["Creative Arts", "Technology"], emoji: "🎨", whyMatch: "Every brand needs designers — strong portfolio matters more than marks.", skills: "Photoshop, Illustrator, Branding", course: "Diploma in Graphic Design", duration: "6-12 months", salary: "₹2.5L – ₹10L/yr" },
  { name: "UI/UX Design", pctMin: 60, isDegree: false, interests: ["Creative Arts", "Technology"], emoji: "💻", whyMatch: "Fastest growing tech-adjacent career — portfolio driven.", skills: "Figma, User Research, Wireframing", course: "UX Design Certificate", duration: "6 months", salary: "₹4L – ₹15L/yr" },
  { name: "Digital Marketing", pctMin: 60, isDegree: false, interests: ["Commerce & Business", "Technology"], emoji: "📈", whyMatch: "High-growth, flexible career needed by every modern business.", skills: "SEO, Google Ads, Analytics", course: "Digital Marketing Certificate", duration: "3–6 months", salary: "₹3L – ₹12L/yr" },
  { name: "Hotel Management", pctMin: 60, isDegree: true, interests: ["Hotel Management", "Commerce & Business"], emoji: "🏨", whyMatch: "Rewarding career in hospitality with global job opportunities.", skills: "Communication, F&B, Housekeeping", course: "BHM (Hotel Management)", duration: "3 years", salary: "₹3L – ₹10L/yr" },
  { name: "Animation", pctMin: 60, isDegree: false, interests: ["Creative Arts", "Technology"], emoji: "🎞️", whyMatch: "Entertainment and gaming industry is booming.", skills: "Blender, Maya, Storyboarding", course: "Animation Diploma", duration: "1–2 years", salary: "₹3L – ₹12L/yr" },
  { name: "Web Design", pctMin: 60, isDegree: false, interests: ["Technology", "Creative Arts"], emoji: "🌐", whyMatch: "Freelancing in web design can earn well while creative skills shine.", skills: "HTML, CSS, WordPress, Figma", course: "Diploma in Web Design", duration: "3–6 months", salary: "₹3L – ₹10L/yr" },
  { name: "Chef", pctMin: 60, isDegree: false, interests: ["Hotel Management", "Creative Arts"], emoji: "👨‍🍳", whyMatch: "Passionate career with global demand — skill is your degree.", skills: "Cooking techniques, Menu planning", course: "Culinary Arts Diploma", duration: "1–2 years", salary: "₹3L – ₹15L/yr" },
  { name: "Fashion Design", pctMin: 60, isDegree: true, interests: ["Creative Arts", "Commerce & Business"], emoji: "👗", whyMatch: "India's textile and fashion industry is massive.", skills: "Sketching, Pattern making", course: "B.Des Fashion Design", duration: "4 years", salary: "₹3L – ₹12L/yr" },

  /* 75–90% */
  { name: "Software Developer", pctMin: 75, isDegree: true, interests: ["Technology"], emoji: "👨‍💻", whyMatch: "India's #1 job market — academic track shows logic skills.", skills: "Python, Java, DSA, Frameworks", course: "B.Tech CS / BCA", duration: "3–4 years", salary: "₹4L – ₹25L+/yr" },
  { name: "Cybersecurity", pctMin: 75, isDegree: true, interests: ["Technology", "Government Jobs"], emoji: "🔒", whyMatch: "Growing field with shortage of skilled professionals.", skills: "Networking, Linux, Ethical Hacking", course: "B.Tech CS / CEH", duration: "3–4 years", salary: "₹5L – ₹20L/yr" },
  { name: "Data Analyst", pctMin: 75, isDegree: true, interests: ["Technology", "Commerce & Business", "Finance"], emoji: "📊", whyMatch: "Data is the new oil — analysts needed across every industry.", skills: "Python, SQL, Power BI, Statistics", course: "B.Tech / BCA", duration: "3–4 years", salary: "₹4L – ₹18L/yr" },
  { name: "Chartered Accountant", pctMin: 75, isDegree: true, interests: ["Finance", "Commerce & Business"], emoji: "📋", whyMatch: "Prestigious commerce career needing strong academics.", skills: "Accounting, Taxation, Auditing", course: "CA (ICAI)", duration: "4–5 years", salary: "₹7L – ₹30L+/yr" },
  { name: "Lawyer", pctMin: 75, isDegree: true, interests: ["Law", "Humanities", "Government Jobs"], emoji: "⚖️", whyMatch: "Strong analytical mind prepares you for law school.", skills: "Legal research, Argumentation", course: "BA LLB", duration: "5 years", salary: "₹3L – ₹20L+/yr" },
  { name: "Teacher", pctMin: 75, isDegree: true, interests: ["Humanities", "Liberal Arts", "Government Jobs"], emoji: "👩‍🏫", whyMatch: "Noble and stable career with government options.", skills: "Subject expertise, Pedagogy", course: "B.Ed / M.Ed", duration: "2–3 years", salary: "₹3L – ₹12L/yr" },
  { name: "Journalist", pctMin: 75, isDegree: true, interests: ["Humanities", "Liberal Arts", "Creative Arts"], emoji: "📰", whyMatch: "Career driven by curiosity and communication.", skills: "Writing, Research, Media law", course: "BA Mass Communication", duration: "3 years", salary: "₹3L – ₹12L/yr" },
  { name: "Physiotherapist", pctMin: 75, isDegree: true, interests: ["Healthcare"], emoji: "🏥", whyMatch: "Growing healthcare career with strong patient impact.", skills: "Anatomy, Rehabilitation", course: "BPT", duration: "4.5 years", salary: "₹3L – ₹10L/yr" },

  /* > 90% */
  { name: "Doctor", pctMin: 90, isDegree: true, interests: ["Healthcare"], emoji: "🩺", whyMatch: "Exceptional marks make you a strong NEET candidate.", skills: "Biology, Patient care, Diagnosis", course: "MBBS", duration: "5.5 years", salary: "₹8L – ₹40L+/yr" },
  { name: "Engineer", pctMin: 90, isDegree: true, interests: ["Technology"], emoji: "⚙️", whyMatch: "Top academic record opens doors to IITs, NITs.", skills: "Maths, Physics, Programming", course: "B.Tech", duration: "4 years", salary: "₹5L – ₹40L+/yr" },
  { name: "Scientist", pctMin: 90, isDegree: true, interests: ["Technology", "Healthcare"], emoji: "🔬", whyMatch: "Outstanding marks essential for ISRO, DRDO research.", skills: "Subject expertise, Research", course: "B.Sc → M.Sc → PhD", duration: "5–10 years", salary: "₹5L – ₹20L+/yr" },
  { name: "Pilot", pctMin: 90, isDegree: true, interests: ["Technology", "Commerce & Business"], emoji: "✈️", whyMatch: "Requires strong Maths/Physics.", skills: "Aviation theory, Navigation", course: "CPL", duration: "2–3 years", salary: "₹12L – ₹60L+/yr" },
  { name: "IAS / IPS", pctMin: 90, isDegree: true, interests: ["Government Jobs", "Law", "Humanities"], emoji: "🏛️", whyMatch: "India's most prestigious service requires consistency.", skills: "GK, Essay writing, Interview", course: "Graduation + UPSC", duration: "4+ years", salary: "₹10L – ₹20L/yr" },
  { name: "AI Engineer", pctMin: 90, isDegree: true, interests: ["Technology"], emoji: "🤖", whyMatch: "Highest-paying tech career requiring high aptitude.", skills: "Python, ML frameworks, Maths", course: "B.Tech CS (AI/ML)", duration: "4 years", salary: "₹8L – ₹50L+/yr" },
  { name: "Data Scientist", pctMin: 90, isDegree: true, interests: ["Technology", "Finance"], emoji: "🧠", whyMatch: "Cross-disciplinary career needing strong analytics.", skills: "Python, ML, Big Data", course: "B.Tech / M.Sc Data Science", duration: "4 years", salary: "₹8L – ₹35L/yr" },
  { name: "Aerospace Engineer", pctMin: 90, isDegree: true, interests: ["Technology"], emoji: "🚀", whyMatch: "ISRO and private aerospace need brilliant minds.", skills: "Aerodynamics, CAD", course: "B.Tech Aerospace", duration: "4 years", salary: "₹6L – ₹25L+/yr" },
];

/* ─── Interest Tags ──────────────────────────────────────────────────── */
const INTERESTS = [
  { label: "Technology", emoji: "💻" },
  { label: "Healthcare", emoji: "🏥" },
  { label: "Commerce & Business", emoji: "📈" },
  { label: "Creative Arts", emoji: "🎨" },
  { label: "Photography", emoji: "📸" },
  { label: "Hotel Management", emoji: "🏨" },
  { label: "Humanities", emoji: "🎭" },
  { label: "Liberal Arts", emoji: "📚" },
  { label: "Law", emoji: "⚖️" },
  { label: "Finance", emoji: "💰" },
  { label: "Entrepreneurship", emoji: "🚀" },
  { label: "Government Jobs", emoji: "🌍" },
];

/* ─── Recommendation Engine ──────────────────────────────────────────── */
function getRecommendations(pct, completion, interests) {
  const p = parseFloat(pct);
  const comp = parseFloat(completion);
  if (isNaN(p) || isNaN(comp)) return [];

  // If completion is < 50%, they likely don't want a long degree course right now.
  const wantsDegree = comp >= 50;

  let pool = CAREER_DB.filter((c) => {
    // 1. Must qualify for the minimum percentage requirement of the career
    if (p < c.pctMin) return false;

    // 2. If they have low studies completion, filter out heavy degree courses
    if (!wantsDegree && c.isDegree) return false;

    return true;
  });

  // 3. STRICT Interest Filtering (if user selected any interests)
  if (interests.length > 0) {
    pool = pool.filter((c) => c.interests.some((ci) => interests.includes(ci)));
  }

  // 4. Sort by pctMin descending (highest qualified tier first)
  pool.sort((a, b) => b.pctMin - a.pctMin);

  return pool.slice(0, 8); // cap at 8 results
}

/* ─── Salary Accent Helper ───────────────────────────────────────────── */
const ACCENTS = ["#6366f1", "#0ea5e9", "#f97316", "#22c55e", "#f43f5e", "#8b5cf6", "#14b8a6", "#f59e0b"];

/* ════════════════════════════════════════════════════════════════════ */
export default function Assignment() {
  const navigate = useNavigate();

  /* Steps: 1 = Academic, 2 = Interests, 3 = Results */
  const [step, setStep] = useState(1);

  /* Step 1 state */
  const [form, setForm] = useState({ name: "", degree: "", percentage: "", completion: "" });
  const [formErrors, setFormErrors] = useState({});

  /* Step 2 state */
  const [selectedInterests, setSelectedInterests] = useState([]);

  /* Step 3 state */
  const [results, setResults] = useState([]);

  /* ── Handlers ── */
  const handleFormChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validateStep1 = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.degree.trim()) errs.degree = "Degree/Class is required";
    if (!form.percentage || isNaN(form.percentage) || form.percentage < 0 || form.percentage > 100) errs.percentage = "Enter a valid percentage (0–100)";
    if (!form.completion || isNaN(form.completion) || form.completion < 0 || form.completion > 100) errs.completion = "Enter a valid completion (0–100)";
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext1 = () => { if (validateStep1()) setStep(2); };

  const toggleInterest = (label) => {
    setSelectedInterests((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label]
    );
  };

  const handleSubmit = () => {
    const rec = getRecommendations(form.percentage, form.completion, selectedInterests);
    setResults(rec);
    setStep(3);
  };

  const handleReset = () => {
    setStep(1);
    setForm({ name: "", degree: "", percentage: "", completion: "" });
    setSelectedInterests([]);
    setResults([]);
    setFormErrors({});
  };

  /* ── Progress bar width ── */
  const progressWidth = step === 1 ? "33%" : step === 2 ? "66%" : "100%";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        .assign-root { font-family: 'Inter', sans-serif; }

        @keyframes asgFadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .asg-in { animation: asgFadeUp 0.35s ease both; }

        .interest-card { transition: all 0.18s ease; cursor: pointer; }
        .interest-card:hover { transform: translateY(-3px); }

        .result-card { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .result-card:hover { transform: translateY(-4px); box-shadow: 0 20px 44px rgba(99,102,241,0.14) !important; }

        .asg-input {
          width: 100%; padding: 11px 14px;
          background: #f8fafc; border: 1.5px solid #e2e8f0;
          border-radius: 12px; font-size: 14px; color: #1e293b;
          font-family: inherit; outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .asg-input:focus { border-color: #6366f1; background: #fff; box-shadow: 0 0 0 3px rgba(99,102,241,0.1); }
        .asg-input.error { border-color: #f43f5e; }

        .asg-btn-primary {
          display: inline-flex; align-items: center; justify-content: center; gap: 8px;
          padding: 13px 28px; border-radius: 14px; border: none; cursor: pointer;
          font-size: 14px; font-weight: 700; font-family: inherit;
          background: linear-gradient(135deg,#6366f1,#0ea5e9);
          color: #fff; box-shadow: 0 4px 16px rgba(99,102,241,0.35);
          transition: all 0.2s ease;
        }
        .asg-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(99,102,241,0.45); }

        .asg-btn-secondary {
          display: inline-flex; align-items: center; justify-content: center; gap: 8px;
          padding: 12px 24px; border-radius: 14px; cursor: pointer;
          font-size: 14px; font-weight: 700; font-family: inherit;
          background: #fff; border: 1.5px solid #e2e8f0; color: #334155;
          transition: all 0.2s ease;
        }
        .asg-btn-secondary:hover { border-color: #6366f1; color: #6366f1; background: #f0f4ff; }

        .explore-btn {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 9px 18px; border-radius: 10px; border: none; cursor: pointer;
          font-size: 12.5px; font-weight: 700; font-family: inherit;
          background: linear-gradient(135deg,#0f172a,#1e293b); color: #fff;
          transition: all 0.18s ease;
        }
        .explore-btn:hover { transform: scale(1.04); box-shadow: 0 4px 14px rgba(15,23,42,0.35); }
      `}</style>

      <div className="assign-root" style={{ minHeight: "100vh", background: "#f0f4f8" }}>
        <Header />

        <main style={{ maxWidth: "820px", margin: "0 auto", padding: "36px 16px 72px" }}>

          {/* ── Page Title ── */}
          <div style={{ textAlign: "center", marginBottom: "32px" }} className="asg-in">
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "7px",
              padding: "5px 16px", borderRadius: "999px",
              background: "linear-gradient(135deg,#ede9fe,#e0f2fe)",
              border: "1px solid #c7d2fe", color: "#6366f1",
              fontSize: "11px", fontWeight: "800", textTransform: "uppercase",
              letterSpacing: "0.07em", marginBottom: "14px"
            }}>
              <Sparkles size={12} /> Career Assignment
            </div>
            <h1 style={{ fontSize: "clamp(1.8rem,4vw,2.6rem)", fontWeight: "900", color: "#0f172a", lineHeight: 1.1, marginBottom: "10px" }}>
              Discover Your{" "}
              <span style={{ background: "linear-gradient(135deg,#6366f1,#0ea5e9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Career Match
              </span>
            </h1>
            <p style={{ color: "#64748b", fontSize: "15px", maxWidth: "440px", margin: "0 auto", lineHeight: 1.65 }}>
              Answer 3 quick steps and get personalised career recommendations based on your academics &amp; interests.
            </p>
          </div>

          {/* ── Progress Bar ── */}
          <div style={{ marginBottom: "32px" }} className="asg-in">
            {/* Step labels */}
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
              {["Academic Details", "Select Interests", "Your Results"].map((label, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <div style={{
                    width: "24px", height: "24px", borderRadius: "50%",
                    background: step > i + 1 ? "#22c55e" : step === i + 1 ? "linear-gradient(135deg,#6366f1,#0ea5e9)" : "#e2e8f0",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "11px", fontWeight: "800", color: step >= i + 1 ? "#fff" : "#94a3b8",
                    flexShrink: 0
                  }}>
                    {step > i + 1 ? <CheckCircle2 size={14} /> : i + 1}
                  </div>
                  <span style={{
                    fontSize: "12px", fontWeight: "700",
                    color: step === i + 1 ? "#6366f1" : step > i + 1 ? "#22c55e" : "#94a3b8",
                    display: window.innerWidth < 480 ? "none" : "inline"
                  }}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
            {/* Bar */}
            <div style={{ height: "6px", background: "#e2e8f0", borderRadius: "999px", overflow: "hidden" }}>
              <div style={{
                height: "100%", borderRadius: "999px",
                background: "linear-gradient(135deg,#6366f1,#0ea5e9)",
                width: progressWidth, transition: "width 0.4s ease"
              }} />
            </div>
          </div>

          {/* ══════════════ STEP 1 ══════════════ */}
          {step === 1 && (
            <div className="asg-in" style={{
              background: "#fff", borderRadius: "20px",
              border: "1px solid #e2e8f0", padding: "36px 32px",
              boxShadow: "0 16px 48px rgba(0,0,0,0.07)"
            }}>
              <h2 style={{ fontSize: "1.4rem", fontWeight: "800", color: "#0f172a", marginBottom: "6px" }}>
                📋 Step 1: Academic Details
              </h2>
              <p style={{ color: "#64748b", fontSize: "13.5px", marginBottom: "28px" }}>
                Tell us about yourself so we can personalise your recommendations.
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" }}>
                {/* Student Name */}
                <div style={{ gridColumn: "1 / -1" }}>
                  <label style={{ display: "block", fontSize: "12.5px", fontWeight: "700", color: "#374151", marginBottom: "6px" }}>
                    Student Name *
                  </label>
                  <input className={`asg-input${formErrors.name ? " error" : ""}`} name="name" value={form.name} onChange={handleFormChange} placeholder="e.g. Rahul Sharma" />
                  {formErrors.name && <p style={{ color: "#f43f5e", fontSize: "11.5px", marginTop: "4px" }}>{formErrors.name}</p>}
                </div>

                {/* Current Class / Degree */}
                <div style={{ gridColumn: "1 / -1" }}>
                  <label style={{ display: "block", fontSize: "12.5px", fontWeight: "700", color: "#374151", marginBottom: "6px" }}>
                    Current Class / Degree *
                  </label>
                  <select className={`asg-input${formErrors.degree ? " error" : ""}`} name="degree" value={form.degree} onChange={handleFormChange} style={{ cursor: "pointer" }}>
                    <option value="">Select your current education level...</option>
                    <option value="9th Grade or Below">9th Grade or Below</option>
                    <option value="10th Pass">10th Pass</option>
                    <option value="11th / 12th Grade">11th / 12th Grade</option>
                    <option value="Diploma">Diploma Student</option>
                    <option value="Undergraduate">Undergraduate Degree (BA, BSc, BTech)</option>
                    <option value="Postgraduate">Postgraduate Degree</option>
                  </select>
                  {formErrors.degree && <p style={{ color: "#f43f5e", fontSize: "11.5px", marginTop: "4px" }}>{formErrors.degree}</p>}
                </div>

                {/* Percentage */}
                <div>
                  <label style={{ display: "block", fontSize: "12.5px", fontWeight: "700", color: "#374151", marginBottom: "6px" }}>
                    Overall Percentage (%) *
                  </label>
                  <input className={`asg-input${formErrors.percentage ? " error" : ""}`} type="number" min="0" max="100" name="percentage" value={form.percentage} onChange={handleFormChange} placeholder="e.g. 75" />
                  {formErrors.percentage && <p style={{ color: "#f43f5e", fontSize: "11.5px", marginTop: "4px" }}>{formErrors.percentage}</p>}
                </div>

                {/* Studies Completion */}
                <div>
                  <label style={{ display: "block", fontSize: "12.5px", fontWeight: "700", color: "#374151", marginBottom: "6px" }}>
                    Interest in Higher Studies (%) *
                  </label>
                  <input className={`asg-input${formErrors.completion ? " error" : ""}`} type="number" min="0" max="100" name="completion" value={form.completion} onChange={handleFormChange} placeholder="e.g. 80" />
                  <p style={{ fontSize: "10px", color: "#64748b", marginTop: "4px", lineHeight: 1.4 }}>
                    Enter low % if you want to start working soon. Enter high % if you want a long degree course.
                  </p>
                  {formErrors.completion && <p style={{ color: "#f43f5e", fontSize: "11.5px", marginTop: "4px" }}>{formErrors.completion}</p>}
                </div>
              </div>

              {/* Percentage Visual Bar */}
              {form.percentage && !isNaN(form.percentage) && (
                <div style={{ marginTop: "24px", padding: "16px", background: "#f8fafc", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                    <span style={{ fontSize: "12px", fontWeight: "700", color: "#374151" }}>Your Academic Score</span>
                    <span style={{ fontSize: "13px", fontWeight: "800", color: "#6366f1" }}>{form.percentage}%</span>
                  </div>
                  <div style={{ height: "8px", background: "#e2e8f0", borderRadius: "999px", overflow: "hidden" }}>
                    <div style={{ height: "100%", borderRadius: "999px", background: "linear-gradient(135deg,#6366f1,#0ea5e9)", width: `${Math.min(form.percentage, 100)}%`, transition: "width 0.4s ease" }} />
                  </div>
                </div>
              )}

              <div style={{ marginTop: "28px", display: "flex", justifyContent: "flex-end" }}>
                <button className="asg-btn-primary" onClick={handleNext1}>
                  Next: Select Interests <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* ══════════════ STEP 2 ══════════════ */}
          {step === 2 && (
            <div className="asg-in" style={{
              background: "#fff", borderRadius: "20px",
              border: "1px solid #e2e8f0", padding: "36px 32px",
              boxShadow: "0 16px 48px rgba(0,0,0,0.07)"
            }}>
              <h2 style={{ fontSize: "1.4rem", fontWeight: "800", color: "#0f172a", marginBottom: "6px" }}>
                🎯 Step 2: Select Your Interests
              </h2>
              <p style={{ color: "#64748b", fontSize: "13.5px", marginBottom: "24px" }}>
                Pick one or more areas you're passionate about. <strong>Only careers matching these interests will be shown.</strong>
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: "12px", marginBottom: "28px" }}>
                {INTERESTS.map((interest) => {
                  const selected = selectedInterests.includes(interest.label);
                  return (
                    <div
                      key={interest.label}
                      className="interest-card"
                      onClick={() => toggleInterest(interest.label)}
                      style={{
                        padding: "16px 12px",
                        borderRadius: "14px",
                        border: selected ? "2px solid #6366f1" : "1.5px solid #e2e8f0",
                        background: selected ? "linear-gradient(135deg,#ede9fe,#dbeafe)" : "#f8fafc",
                        display: "flex", flexDirection: "column", alignItems: "center", gap: "8px",
                        textAlign: "center",
                        boxShadow: selected ? "0 4px 16px rgba(99,102,241,0.18)" : "0 2px 8px rgba(0,0,0,0.04)"
                      }}
                    >
                      <span style={{ fontSize: "26px" }}>{interest.emoji}</span>
                      <span style={{ fontSize: "12px", fontWeight: "700", color: selected ? "#4f46e5" : "#374151" }}>
                        {interest.label}
                      </span>
                      {selected && (
                        <CheckCircle2 size={14} color="#6366f1" />
                      )}
                    </div>
                  );
                })}
              </div>

              {selectedInterests.length === 0 && (
                <div style={{ padding: "12px 16px", background: "#fef9c3", borderRadius: "10px", border: "1px solid #fde047", marginBottom: "20px" }}>
                  <p style={{ fontSize: "12.5px", color: "#713f12", fontWeight: "600" }}>
                    💡 Tip: Please select at least one interest to get highly accurate, filtered recommendations!
                  </p>
                </div>
              )}

              <div style={{ display: "flex", gap: "12px", justifyContent: "space-between" }}>
                <button className="asg-btn-secondary" onClick={() => setStep(1)}>
                  <ChevronLeft size={16} /> Back
                </button>
                <button className="asg-btn-primary" onClick={handleSubmit}>
                  Get Recommendations <Sparkles size={16} />
                </button>
              </div>
            </div>
          )}

          {/* ══════════════ STEP 3 ══════════════ */}
          {step === 3 && (
            <div className="asg-in">
              {/* Summary bar */}
              <div style={{
                background: "linear-gradient(135deg,#0f172a,#1e293b)",
                borderRadius: "16px", padding: "20px 24px", marginBottom: "24px",
                display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px"
              }}>
                <div>
                  <p style={{ color: "#94a3b8", fontSize: "12px", fontWeight: "600", marginBottom: "4px" }}>Results for</p>
                  <p style={{ color: "#f8fafc", fontSize: "1.1rem", fontWeight: "800" }}>
                    {form.name} · {form.degree} · Score: {form.percentage}%
                  </p>
                  {selectedInterests.length > 0 && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "8px" }}>
                      {selectedInterests.map((s) => (
                        <span key={s} style={{ padding: "3px 10px", borderRadius: "999px", fontSize: "11px", fontWeight: "700", background: "rgba(99,102,241,0.3)", color: "#a5b4fc" }}>{s}</span>
                      ))}
                    </div>
                  )}
                </div>
                <button className="asg-btn-secondary" onClick={handleReset} style={{ background: "transparent", borderColor: "#334155", color: "#94a3b8" }}>
                  <RotateCcw size={14} /> Start Over
                </button>
              </div>

              {results.length === 0 ? (
                <div style={{ textAlign: "center", padding: "48px 24px", background: "#fff", borderRadius: "20px", border: "1px solid #e2e8f0" }}>
                  <p style={{ fontSize: "3rem", marginBottom: "12px" }}>🤔</p>
                  <h3 style={{ fontSize: "1.2rem", fontWeight: "800", color: "#0f172a", marginBottom: "8px" }}>No exact matches found</h3>
                  <p style={{ color: "#64748b", fontSize: "14px", marginBottom: "20px" }}>Try adjusting your percentage or selecting different interests.</p>
                  <button className="asg-btn-secondary" onClick={() => setStep(2)}><ChevronLeft size={14} /> Change Interests</button>
                </div>
              ) : (
                <>
                  <h2 style={{ fontSize: "1.3rem", fontWeight: "800", color: "#0f172a", marginBottom: "6px" }}>
                    🎉 {results.length} Career Recommendations
                  </h2>
                  <p style={{ color: "#64748b", fontSize: "13.5px", marginBottom: "24px" }}>
                    Strictly filtered by your selected interests and matched to your academic profile.
                  </p>

                  <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                    {results.map((career, idx) => {
                      const accent = ACCENTS[idx % ACCENTS.length];
                      return (
                        <div
                          key={idx}
                          className="result-card"
                          style={{
                            background: "#fff", borderRadius: "18px",
                            border: `1.5px solid ${accent}44`,
                            boxShadow: `0 8px 28px ${accent}18`,
                            overflow: "hidden"
                          }}
                        >
                          {/* Card header */}
                          <div style={{ padding: "20px 24px", borderBottom: "1px solid #f1f5f9", display: "flex", alignItems: "flex-start", gap: "14px" }}>
                            <div style={{
                              width: "52px", height: "52px", borderRadius: "14px", flexShrink: 0,
                              background: `linear-gradient(135deg,${accent}22,${accent}11)`,
                              display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px",
                              border: `1px solid ${accent}33`
                            }}>
                              {career.emoji}
                            </div>
                            <div style={{ flex: 1 }}>
                              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                                <h3 style={{ fontSize: "1.05rem", fontWeight: "800", color: "#0f172a" }}>{career.name}</h3>
                              </div>
                              <p style={{ color: "#64748b", fontSize: "13px", marginTop: "4px", lineHeight: 1.6 }}>
                                {career.whyMatch}
                              </p>
                            </div>
                          </div>

                          {/* Details grid */}
                          <div style={{ padding: "18px 24px" }}>
                            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "14px", marginBottom: "18px" }}>
                              {[
                                { label: "Required Skills", value: career.skills, icon: "🛠️" },
                                { label: "Suggested Course", value: career.course, icon: "📖" },
                                { label: "Duration", value: career.duration, icon: "⏱️" },
                                { label: "Expected Salary", value: career.salary, icon: "💰" },
                              ].map((item) => (
                                <div key={item.label} style={{ padding: "12px 14px", background: "#f8fafc", borderRadius: "10px", border: "1px solid #f1f5f9" }}>
                                  <p style={{ fontSize: "10.5px", fontWeight: "700", color: "#94a3b8", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                                    {item.icon} {item.label}
                                  </p>
                                  <p style={{ fontSize: "13px", fontWeight: "600", color: "#1e293b", lineHeight: 1.5 }}>{item.value}</p>
                                </div>
                              ))}
                            </div>

                            <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
                              <button
                                className="explore-btn"
                                onClick={() => navigate("/ai-mentor")}
                              >
                                <BookOpen size={13} /> Explore Roadmap with AI Mentor
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* CTA */}
                  <div style={{
                    marginTop: "32px", padding: "28px 24px", textAlign: "center",
                    background: "linear-gradient(135deg,#ede9fe,#dbeafe)",
                    borderRadius: "18px", border: "1px solid #c7d2fe"
                  }}>
                    <p style={{ fontSize: "1rem", fontWeight: "800", color: "#0f172a", marginBottom: "8px" }}>
                      🤖 Want deeper guidance?
                    </p>
                    <p style={{ color: "#4f46e5", fontSize: "13.5px", marginBottom: "18px" }}>
                      Chat with your AI Career Mentor for personalised roadmaps, skill advice, and more.
                    </p>
                    <button className="asg-btn-primary" onClick={() => navigate("/ai-mentor")}>
                      Open AI Career Mentor <ArrowRight size={16} />
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

        </main>

        <Footer />
      </div>
    </>
  );
}
