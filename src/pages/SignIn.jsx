import React, { useState } from "react";
import { GraduationCap, Mail, Lock, Sparkles, Compass, BookOpen } from "lucide-react";
import { useNavigate } from "react-router-dom";

function SignIn() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/home");
  };

  return (
    <div className="min-h-screen w-full bg-[#050509] relative flex overflow-hidden">
      
      {/* Background Content - The "Low Opacity MargaVeda Vision" */}
      {/* Refined Background Content */}
<div className="absolute inset-0 z-0 flex flex-col p-20 justify-center pointer-events-none">
  
  {/* The Logo/Brand Name with a slight glow and soft opacity */}
  <h1 className="text-[10rem] font-black tracking-tighter text-white/5 select-none leading-none mb-12">
    MARGAVEDA
  </h1>

  {/* Feature Grid with better spacing and visual weight */}
  <div className="grid grid-cols-3 gap-16 max-w-7xl">
    
    {/* Feature 1 */}
    <div className="group space-y-4 border-l border-white/10 pl-8 hover:border-cyan-500/50 transition-colors">
      <Compass size={40} className="text-cyan-400 mb-6" />
      <h3 className="text-2xl font-bold text-white/40 group-hover:text-cyan-300 transition-colors">
        Autonomous Pathways
      </h3>
      <p className="text-sm text-white/30 max-w-[250px] leading-relaxed">
        Intelligent, self-evolving guidance for your entire academic journey.
      </p>
    </div>

    {/* Feature 2 */}
    <div className="group space-y-4 border-l border-white/10 pl-8 hover:border-blue-500/50 transition-colors">
      <BookOpen size={40} className="text-blue-400 mb-6" />
      <h3 className="text-2xl font-bold text-white/40 group-hover:text-blue-300 transition-colors">
        Internship Discovery
      </h3>
      <p className="text-sm text-white/30 max-w-[250px] leading-relaxed">
        Real-world experience mapped directly to your professional goals.
      </p>
    </div>

    {/* Feature 3 */}
    <div className="group space-y-4 border-l border-white/10 pl-8 hover:border-violet-500/50 transition-colors">
      <Sparkles size={40} className="text-violet-400 mb-6" />
      <h3 className="text-2xl font-bold text-white/40 group-hover:text-violet-300 transition-colors">
        AI Skill Mentoring
      </h3>
      <p className="text-sm text-white/30 max-w-[250px] leading-relaxed">
        Dynamic learning tasks and growth tracks tailored to your pace.
      </p>
    </div>
    
  </div>

  {/* Ambient Floor Gradient */}
  <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#050509] to-transparent"></div>
</div>

      {/* Right Side SignIn Card - High Opacity */}
      <div className="absolute right-0 top-0 h-full w-full md:w-[450px] bg-[#0A0A0E]/90 backdrop-blur-xl border-l border-white/10 flex items-center justify-center p-8 z-10">
        <div className="w-full max-w-sm">
          {/* Logo */}
          <div className="mb-10">
            <div className="w-12 h-12 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-cyan-500/20">
              <GraduationCap size={24} />
            </div>
            <h1 className="text-4xl font-black text-white tracking-tight">Welcome Back</h1>
            <p className="text-slate-400 mt-2">Sign in to your MargaVeda account</p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={18} />
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 text-white pl-12 pr-4 py-4 rounded-2xl focus:border-cyan-500/50 outline-none transition-all placeholder:text-slate-600"
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={18} />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 text-white pl-12 pr-4 py-4 rounded-2xl focus:border-cyan-500/50 outline-none transition-all placeholder:text-slate-600"
              />
            </div>

            <button type="submit" className="w-full py-4 bg-white text-black font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl hover:bg-cyan-400 transition-all">
              Transmit Credentials
            </button>
          </form>

          <div className="mt-8 text-center text-sm">
            <p className="text-slate-500">
              New here?{" "}
              <span className="text-cyan-400 font-semibold cursor-pointer hover:underline">Create Account</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignIn;