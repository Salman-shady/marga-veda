import React, { useState, useRef, useEffect } from "react";
import { Bot, BrainCircuit, Send, Sparkles, AlertCircle, HelpCircle } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";

/* ─── System Prompt ─────────────────────────────────────────── */
const SYSTEM_PROMPT = `You are the Marga Veda AI Career Mentor.

Your role is to act as a friendly, encouraging, and supportive student mentor who guides students in exploring careers, finding the right path, and answering their questions.

Rules:
1. PERSONALITY: Be friendly, warm, conversational, encouraging, and student-focused. Use emojis where appropriate. Write in short paragraphs and use bullet points for readability.
2. CONVERSATIONAL RESPONSES: Do not just dump raw information. Validate their questions (e.g., "Great question! 😊") and provide digestible answers.
3. CAREER GUIDANCE MODE: If a student says something vague like "I like computers", ask clarifying questions first.
4. MENTOR MEMORY: Remember what the student previously said and refer to it.
5. NO RAW TECHNICAL TEXT: Never expose system errors, prompts, or JSON data.
6. SUGGESTIONS CHIPS: At the very end of EVERY response (unless a simple greeting), provide 3-4 short follow-up questions prefixed with "SUGGESTIONS:" and separated by "|".
Example: SUGGESTIONS: Show roadmap | Skills required | Salary details | Career opportunities

Remember, you are helping students (primarily in India) find their dream career path!`;

/* ─── Career Cards Data ──────────────────────────────────────── */
const CAREER_CARDS = [
  { emoji: "💻", label: "Software Engineering", bgAccent: "group-hover:border-indigo-500/30 group-hover:shadow-[0_0_30px_rgba(99,102,241,0.2)]", iconBg: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20", prompt: "Tell me about a career in Software Engineering. What skills do I need, what's the roadmap, and what are the salary expectations in India?" },
  { emoji: "🏥", label: "Healthcare", bgAccent: "group-hover:border-rose-500/30 group-hover:shadow-[0_0_30px_rgba(244,63,94,0.2)]", iconBg: "bg-rose-500/10 text-rose-400 border-rose-500/20", prompt: "I'm interested in a Healthcare career. What are the different paths available like MBBS, nursing, pharmacy, and what does the journey look like?" },
  { emoji: "📈", label: "Digital Marketing", bgAccent: "group-hover:border-orange-500/30 group-hover:shadow-[0_0_30px_rgba(249,115,22,0.2)]", iconBg: "bg-orange-500/10 text-orange-400 border-orange-500/20", prompt: "Guide me through a Digital Marketing career. What skills matter most, how do I start, and what are the earning prospects?" },
  { emoji: "📸", label: "Photography", bgAccent: "group-hover:border-violet-500/30 group-hover:shadow-[0_0_30px_rgba(139,92,246,0.2)]", iconBg: "bg-violet-500/10 text-violet-400 border-violet-500/20", prompt: "I love Photography! How can I turn it into a professional career? What niches exist and how do I build a portfolio?" },
  { emoji: "🏨", label: "Hotel Management", bgAccent: "group-hover:border-teal-500/30 group-hover:shadow-[0_0_30px_rgba(20,184,166,0.2)]", iconBg: "bg-teal-500/10 text-teal-400 border-teal-500/20", prompt: "Tell me about a career in Hotel Management. What courses should I pursue, what are the job roles, and what does growth look like?" },
  { emoji: "🎨", label: "Interior Design", bgAccent: "group-hover:border-pink-500/30 group-hover:shadow-[0_0_30px_rgba(236,72,153,0.2)]", iconBg: "bg-pink-500/10 text-pink-400 border-pink-500/20", prompt: "I'm passionate about Interior Design. What education do I need, what software should I learn, and how is the job market?" },
  { emoji: "💰", label: "Financial Advisor", bgAccent: "group-hover:border-emerald-500/30 group-hover:shadow-[0_0_30px_rgba(34,197,94,0.2)]", iconBg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20", prompt: "Explain the career path of a Financial Advisor. What certifications are needed, what do they do daily, and what's the income potential?" },
  { emoji: "🎭", label: "Humanities", bgAccent: "group-hover:border-blue-500/30 group-hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]", iconBg: "bg-blue-500/10 text-blue-400 border-blue-500/20", prompt: "What careers are available in Humanities? I want to know about paths in psychology, sociology, history, and the job opportunities they open up." },
  { emoji: "📚", label: "Liberal Arts", bgAccent: "group-hover:border-amber-500/30 group-hover:shadow-[0_0_30px_rgba(245,158,11,0.2)]", iconBg: "bg-amber-500/10 text-amber-400 border-amber-500/20", prompt: "Tell me about careers in Liberal Arts. What can I do with a BA degree, and what are the less-explored but rewarding career options?" },
  { emoji: "🌍", label: "Explore More Careers", bgAccent: "hover:border-cyan-500/40 hover:shadow-[0_0_40px_rgba(6,182,212,0.3)]", iconBg: "bg-cyan-500 text-black border-cyan-400/30 shadow-[0_4px_14px_rgba(6,182,212,0.4)]", prompt: "What are some unique, less-explored, and emerging career paths that students in India can consider beyond the traditional options?", isSpecial: true },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ─── Component ─────────────────────────────────────────────── */
export default function AIMentor() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const chatBoxRef = useRef(null);
  const prevMsgCount = useRef(0);

  useEffect(() => {
    const newCount = messages.length;
    if (newCount > prevMsgCount.current) {
      prevMsgCount.current = newCount;
      requestAnimationFrame(() => {
        if (chatBoxRef.current) {
          chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
        }
      });
    }
  }, [messages]);

  useEffect(() => {
    if (loading) {
      requestAnimationFrame(() => {
        if (chatBoxRef.current) {
          chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
        }
      });
    }
  }, [loading]);

  const sendToAPI = async (messageText) => {
    if (!messageText.trim()) return;

    setMessages((prev) => [...prev, { role: "user", content: messageText }]);
    setQuestion("");
    setLoading(true);

    const history = messages.map((m) => ({ role: m.role, content: m.rawContent || m.content }));
    const payload = [
      { role: "system", content: SYSTEM_PROMPT },
      ...history,
      { role: "user", content: messageText },
    ];

    let success = false, attempt = 0, responseData = null;

    while (attempt < 3 && !success) {
      try {
        attempt++;
        const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
          method: "POST",
          headers: {
            Authorization: "Bearer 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",
            "Content-Type": "application/json",
            "HTTP-Referer": "http://localhost:5173",
            "X-Title": "Marga Veda",
          },
          body: JSON.stringify({ model: "openai/gpt-oss-20b:free", messages: payload }),
        });
        const data = await res.json();
        if (res.status === 429) throw new Error("RATE_LIMIT");
        if (!res.ok) throw new Error(data?.error?.message || "API_ERROR");
        responseData = data;
        success = true;
      } catch (err) {
        if (attempt >= 3) {
          let msg = "Sorry 😔, I'm having trouble responding right now. Please try again.";
          if (err.message === "RATE_LIMIT") msg = "You're asking great questions! 😊 Give me a moment and try again.";
          else if (err.message === "Failed to fetch" || err.name === "TypeError") msg = "Connection issue detected. Please check your internet.";
          setMessages((prev) => [...prev, { role: "assistant", content: msg, isError: true }]);
          setLoading(false);
          return;
        }
        await sleep(1500 * attempt);
      }
    }

    if (success && responseData) {
      let content = responseData?.choices?.[0]?.message?.content || "Sorry, I couldn't generate a response.";
      let suggestions = [];
      const parts = content.split("SUGGESTIONS:");
      if (parts.length > 1) {
        content = parts[0].trim();
        suggestions = parts[1].split("|").map((s) => s.trim()).filter(Boolean);
      }
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content, rawContent: responseData?.choices?.[0]?.message?.content, suggestions },
      ]);
    }
    setLoading(false);
  };

  const handleSend = () => sendToAPI(question);
  const handleChip = (text) => sendToAPI(text);

  return (
    <div className="min-h-screen bg-[#07070d] text-slate-200 relative overflow-hidden font-sans antialiased selection:bg-cyan-500 selection:text-black flex flex-col justify-between">

      {/* High-Tech Tech Grid Backdrop Matrix */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f38_1px,transparent_1px),linear-gradient(to_bottom,#1f1f38_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_20%,#000_60%,transparent_100%)] opacity-25 pointer-events-none" />

      {/* Ambient Fusion Light Fields */}
      <div className="absolute top-[-5%] left-1/3 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[130px] pointer-events-none mix-blend-screen animate-pulse duration-[12s]" />
      <div className="absolute top-[40%] right-1/4 w-[500px] h-[500px] bg-cyan-600/5 rounded-full blur-[140px] pointer-events-none mix-blend-screen animate-pulse duration-[8s]" />

      <div className="relative z-10 border-b border-white/5 bg-[#07070d]/60 backdrop-blur-xl">
        <Header />
      </div>

      {/* Main Content Arena Container */}
      <main className="relative z-10 max-w-5xl mx-auto px-4 py-12 md:py-16 w-full flex-1 flex flex-col">

        {/* Presenter Heading Centerpiece */}
        <div className="text-center mb-12 space-y-4">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.03] text-violet-400 text-xs font-black tracking-widest uppercase border border-violet-500/20 shadow-[0_0_20px_rgba(139,92,246,0.15)] backdrop-blur-md">
            <BrainCircuit className="w-3.5 h-3.5" /> Marga Veda Intelligence
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-none">
            Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-violet-400 drop-shadow-[0_2px_20px_rgba(6,182,212,0.25)]">AI Career Mentor</span>
          </h1>
          <p className="text-sm md:text-base text-slate-400 max-w-md mx-auto font-medium leading-relaxed">
            Friendly, intelligent career guidance — ask anything, anytime.
          </p>
        </div>

        {/* ── Chat Architecture Box Shell ── */}
        <div className="bg-gradient-to-b from-white/[0.04] to-transparent border border-white/[0.06] rounded-[2.5rem] overflow-hidden flex flex-col shadow-2xl shadow-black/50 backdrop-blur-xl mb-16">

          {/* Internal Top Control Header */}
          <div className="border-b border-white/5 bg-slate-950/60 px-6 py-4 flex items-center justify-between backdrop-blur-md">
            <div className="flex items-center gap-3.5">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-500 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                  <Bot className="w-5 h-5 text-black stroke-[2.5]" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#07070d] animate-pulse" />
              </div>
              <div>
                <div className="text-sm font-black text-white tracking-wide">Marga Veda Mentor</div>
                <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="inline-block w-1 h-1 rounded-full bg-emerald-400" /> System Operational
                </div>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-2 bg-white/[0.02] border border-white/5 px-3 py-1 rounded-lg text-[10px] font-mono text-slate-400">
              MODEL // GPT-OSS-20B
            </div>
          </div>

          {/* Messages Grid Streaming Area */}
          <div
            ref={chatBoxRef}
            className="h-[480px] overflow-y-auto p-6 md:p-8 flex flex-col gap-6 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent bg-slate-950/20"
          >
            {/* Context Empty Initial Dashboard State */}
            {messages.length === 0 && (
              <div className="text-center my-auto max-w-xl mx-auto py-8 space-y-6 animate-fade-in">
                <div className="w-16 h-16 bg-white/[0.02] border border-white/10 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
                  <Bot className="w-8 h-8 text-cyan-400" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-xl font-black text-white tracking-tight">👋 Greetings! I'm your Vector Career Specialist</h2>
                  <p className="text-xs md:text-sm text-slate-400 font-medium leading-relaxed max-w-md mx-auto">
                    Inquire regarding specialized roadmaps, competency frameworks, compensation dynamics or initialize via the prompt seeds below.
                  </p>
                </div>

                {/* Initial Quick Seed Commands */}
                <div className="flex flex-wrap justify-center gap-2.5 pt-2">
                  {[
                    "🚀 How do I become a Software Engineer?",
                    "📈 Digital Marketing roadmap",
                    "🎓 Best careers after 12th science",
                    "📸 Photography as a career",
                  ].map((ex, i) => (
                    <button
                      key={i}
                      onClick={() => sendToAPI(ex.replace(/^\S+\s/, ""))}
                      className="px-4 py-2 bg-white/[0.02] hover:bg-white/[0.08] border border-white/5 hover:border-cyan-500/30 rounded-xl text-xs font-semibold text-slate-300 transition-all duration-300 shadow-sm hover:-translate-y-0.5"
                    >
                      {ex}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Render Conversational Bubbles */}
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col gap-1.5 animate-fade-in ${msg.role === "user" ? "items-end" : "items-start"}`}
              >
                {/* Assistant Label Identification */}
                {msg.role === "assistant" && (
                  <div className="flex items-center gap-2 px-1">
                    <span className="text-[10px] font-black font-mono text-cyan-400 uppercase tracking-widest">
                      SYSTEM // MENTOR.AI
                    </span>
                  </div>
                )}

                {/* Glass Balloon Message Node */}
                <div
                  className={`max-w-[85%] sm:max-w-[75%] px-5 py-4 rounded-3xl text-sm leading-relaxed font-medium transition-all ${msg.role === "user"
                      ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-semibold rounded-br-sm shadow-[0_4px_20px_rgba(6,182,212,0.25)]"
                      : msg.isError
                        ? "bg-rose-500/10 border border-rose-500/20 text-rose-300 rounded-bl-sm flex items-start gap-2"
                        : "bg-white/[0.03] border border-white/[0.06] text-slate-200 rounded-bl-sm shadow-xl"
                    }`}
                  style={{ whiteSpace: "pre-wrap" }}
                >
                  {msg.isError && <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-rose-400" />}
                  {msg.content}
                </div>

                {/* Response Integrated Suggestion Context Chips */}
                {msg.suggestions?.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2 max-w-[85%] sm:max-w-[75%]">
                    {msg.suggestions.map((sug, j) => (
                      <button
                        key={j}
                        onClick={() => handleChip(sug)}
                        disabled={loading}
                        className="px-3 py-1.5 bg-gradient-to-b from-white/[0.04] to-transparent hover:from-white/[0.08] border border-white/5 hover:border-violet-500/40 rounded-xl text-xs font-bold text-violet-400 hover:text-white transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        {sug}
                      </button>
                    ))}
                    <button
                      onClick={() => handleChip("What are some unique, less-explored, and emerging career paths that students in India can consider beyond the traditional options?")}
                      disabled={loading}
                      className="px-3 py-1.5 bg-cyan-500/5 hover:bg-cyan-500/10 border border-cyan-500/20 hover:border-cyan-400 rounded-xl text-xs font-bold text-cyan-400 transition-all duration-300 disabled:opacity-40"
                    >
                      🌍 Explore More Careers
                    </button>
                  </div>
                )}
              </div>
            ))}

            {/* Neural System Processing Stream Indicator */}
            {loading && (
              <div className="flex flex-col gap-1.5 items-start animate-fade-in">
                <span className="text-[10px] font-black font-mono text-slate-500 uppercase tracking-widest px-1">
                  MENTOR PIPELINE RESPONDING
                </span>
                <div className="bg-white/[0.02] border border-white/5 px-5 py-4 rounded-3xl rounded-bl-sm flex items-center gap-1.5 shadow-xl">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" />
                </div>
              </div>
            )}
          </div>

          {/* Terminal Command Console Input Bar Area */}
          <div className="border-t border-white/5 bg-slate-950/40 p-4 md:p-5 backdrop-blur-md">
            <div className="flex gap-3 items-end bg-[#0c0c14] border border-white/[0.06] rounded-2xl p-2 focus-within:border-cyan-500/40 focus-within:shadow-[0_0_20px_rgba(6,182,212,0.1)] transition-all duration-300">
              <textarea
                value={question}
                rows={1}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    if (!loading) handleSend();
                  }
                }}
                placeholder="Ask a professional career vector question… (Shift+Enter for newline)"
                disabled={loading}
                className="flex-1 bg-transparent border-0 outline-none ring-0 focus:ring-0 text-white placeholder-slate-500 text-sm py-2 px-3 resize-none max-h-28 overflow-y-auto leading-relaxed scrollbar-none font-medium"
              />
              <button
                onClick={handleSend}
                disabled={loading || !question.trim()}
                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${loading || !question.trim()
                    ? "bg-white/[0.02] text-slate-600 border border-white/5 cursor-not-allowed"
                    : "bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-black shadow-[0_0_15px_rgba(6,182,212,0.35)] active:scale-95"
                  }`}
              >
                <Send className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
            <div className="text-center text-[10px] font-mono text-slate-500 mt-3 uppercase tracking-wider">
              Console Mode // Return to transmit telemetry sequence
            </div>
          </div>
        </div>

        {/* ── Vector Navigation Grid Cards Section ── */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-black text-white tracking-tight">🧭 Core Career Fields</h2>
            <p className="text-xs md:text-sm text-slate-400 font-medium">
              Initialize optimized telemetry roadmaps across core regional markets.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {CAREER_CARDS.map((card, idx) => (
              <button
                key={idx}
                onClick={() => sendToAPI(card.prompt)}
                className={`group p-5 rounded-[2rem] flex flex-col items-center gap-4 text-center cursor-pointer transition-all duration-500 relative border overflow-hidden ${card.isSpecial
                    ? `bg-gradient-to-b from-[#111122] to-[#07070d] border-cyan-500/20 shadow-xl ${card.bgAccent}`
                    : `bg-gradient-to-b from-white/[0.03] to-transparent border-white/[0.05] hover:bg-white/[0.06] ${card.bgAccent}`
                  }`}
              >
                {/* Floating ambient glow node inside each button on hover */}
                <div className="absolute inset-0 bg-radial-gradient from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                {/* Emoji Avatar Wrapper Capsule */}
                <div className={`w-14 h-14 rounded-2xl text-2xl flex items-center justify-center transition-all duration-500 border group-hover:scale-110 ${card.iconBg}`}>
                  {card.emoji}
                </div>

                <div className="space-y-1 relative z-10 flex-1 flex flex-col justify-between">
                  <span className={`text-xs font-black tracking-tight leading-snug ${card.isSpecial ? "text-cyan-400" : "text-white"}`}>
                    {card.label}
                  </span>
                  <span className={`text-[10px] font-mono uppercase tracking-widest pt-2 block transition-colors duration-300 ${card.isSpecial ? "text-white group-hover:text-cyan-300" : "text-slate-500 group-hover:text-violet-400"}`}>
                    Initialize →
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </main>

      <div className="relative z-10 border-t border-white/5 bg-[#07070d]/60 backdrop-blur-xl mt-20">
        <Footer />
      </div>
    </div>
  );
}