import pptxgen from "pptxgenjs";
const pptx = new pptxgen();

pptx.author = 'Marga Veda Team';
pptx.company = 'Marga Veda';
pptx.revision = '1';
pptx.subject = 'Project Presentation';
pptx.title = 'Marga Veda - Project Presentation';
pptx.layout = 'LAYOUT_16x9';

pptx.defineSlideMaster({
  title: 'MASTER_SLIDE',
  background: { color: 'FFFFFF' },
  objects: [
    { rect: { x: 0, y: 0, w: '100%', h: 0.75, fill: { color: '0ea5e9' } } },
    { text: { text: 'Marga Veda Project Analysis', options: { x: 0.2, y: 0.1, w: 5, h: 0.5, color: 'FFFFFF', fontSize: 16, bold: true } } },
    { text: { text: '© 2026 Marga Veda', options: { x: '80%', y: '93%', w: '20%', color: '888888', fontSize: 10, align: 'right' } } }
  ],
  slideNumber: { x: 0.3, y: '93%', color: '888888', fontSize: 10 }
});

const addSlide = (title, bullets) => {
  let slide = pptx.addSlide({ masterName: 'MASTER_SLIDE' });
  slide.addText(title, { x: 0.5, y: 1.2, w: '90%', fontSize: 28, bold: true, color: '0f172a' });
  slide.addText(bullets.map(b => ({ text: b, options: { bullet: true } })), 
    { x: 0.5, y: 2.2, w: '90%', h: 3, fontSize: 18, color: '334155', valign: 'top', lineSpacing: 32 }
  );
};

// Slide 1: Title
let slide1 = pptx.addSlide();
slide1.background = { color: '0f172a' };
slide1.addText("🚀 Marga Veda", { x: 1, y: 2, w: 8, fontSize: 48, bold: true, align: "center", color: "FFFFFF" });
slide1.addText("AI-Powered Career Mentor & Guidance Platform", { x: 1, y: 3, w: 8, fontSize: 24, align: "center", color: "0ea5e9" });
slide1.addText("Comprehensive Project Analysis & Architecture", { x: 1, y: 4, w: 8, fontSize: 16, align: "center", color: "94a3b8" });

// Slide 2
addSlide("Project Overview", [
  "Marga Veda is an advanced career counseling platform for Indian students.",
  "Blends an intelligent AI Mentor with a strict, rule-based recommendation engine.",
  "Provides clear, step-by-step career roadmaps based on academics and interests.",
  "Designed with a modern, highly interactive, and premium user interface."
]);

// Slide 3
addSlide("Problem Statement", [
  "Students often lack personalized, data-driven career guidance.",
  "Generic advice ignores individual constraints like educational level or past academic performance.",
  "Human counselors are expensive and not available 24/7.",
  "There is a huge gap in discovering emerging careers (like AI) or practical vocational trades."
]);

// Slide 4
addSlide("The Solution: Marga Veda", [
  "A unified platform that assesses a student's profile comprehensively.",
  "Features an intelligent conversational AI Mentor to answer specific career queries.",
  "Includes a highly accurate 'Assignment' module to filter out unsuitable paths.",
  "Recommends everything from elite degrees (MBBS, B.Tech) to essential trades (Electrician, Tailoring)."
]);

// Slide 5
addSlide("System Architecture", [
  "Client-Side Rendering (CSR) Application built with React and Vite.",
  "Stateless backend integration communicating directly with external AI APIs.",
  "Component-based architecture allowing highly reusable UI elements.",
  "Real-time routing and module isolation using React Router."
]);

// Slide 6
addSlide("Technology Stack", [
  "Frontend Framework: React 19 + Vite 6",
  "Styling: Tailwind CSS 4.0 + Custom CSS-in-JS for complex animations",
  "Icons & Assets: Lucide React",
  "AI Integration: OpenRouter API (openai/gpt-oss-20b:free model)",
  "Routing: React Router DOM v7"
]);

// Slide 7
addSlide("Database Design & State", [
  "No-SQL / In-Memory State: Uses a hardcoded, structured JSON database for immediate responses.",
  "Career Database contains properties: pctMin, isDegree, interests array, and required skills.",
  "Client-Side State Management: React useState and useRef.",
  "Memory: Maintains session-based chat histories locally."
]);

// Slide 8
addSlide("Key Module 1: AI Mentor", [
  "A ChatGPT-like full-screen conversational interface.",
  "Maintains context of the student's conversation for personalized advice.",
  "Dynamically parses AI responses to generate clickable follow-up suggestion chips.",
  "Includes customized welcome states and 'Explore Careers' interactive cards."
]);

// Slide 9
addSlide("Key Module 2: Assignment Engine", [
  "A smart 3-step recommendation engine.",
  "Evaluates 'Overall Percentage', 'Education Level', and 'Interest in Higher Studies'.",
  "Strict Interest Filtering: Only shows careers exactly matching selected interests.",
  "Intelligently filters out heavy degree courses for students with low completion interest."
]);

// Slide 10
addSlide("Key Module 3: Streams & Exams Explorer", [
  "Allows exploration of standard academic streams (Science, Commerce, Arts).",
  "Provides structured paths for competitive exams (UPSC, Banking, SSC).",
  "Categorizes pathways to simplify navigation for confused students."
]);

// Slide 11
addSlide("API Flow & LLM Integration", [
  "1. User sends message via AI Mentor UI.",
  "2. React app appends a hidden System Prompt guiding the AI's persona.",
  "3. Request sent via fetch() to OpenRouter API.",
  "4. LLM processes context and returns structured response (Text + SUGGESTIONS).",
  "5. UI smoothly parses and animates the response into the chat."
]);

// Slide 12
addSlide("User Interface & Experience", [
  "Premium Aesthetic: Uses dynamic gradients, glassmorphism, and subtle glow effects.",
  "Animations: Micro-interactions on buttons, slide-up fades, and typing indicators.",
  "Responsive Design: Adapts perfectly from large desktops to mobile devices.",
  "Accessibility: Clear contrasts, readable typography (Inter font), and intuitive icons."
]);

// Slide 13
addSlide("Challenges Faced & Overcome", [
  "Challenge: AI Context loss. Solution: Passing full chat history in payload.",
  "Challenge: Auto-scroll jumping issues. Solution: Implementing smart refs to only scroll on new message addition.",
  "Challenge: Incorrect career recommendations. Solution: Implementing strict interest filtering and educational level verification in the Assignment module.",
  "Challenge: API Rate Limiting. Solution: Built-in exponential backoff and retry logic."
]);

// Slide 14
addSlide("Future Enhancements", [
  "Database Integration: Migrate the in-memory database to MongoDB or Firebase.",
  "Authentication: Add user login and profile saving (Bookmark feature).",
  "Live Job Data: Integrate with external APIs (like LinkedIn) for real-time salary and job market data.",
  "Multi-lingual Support: Allow the AI mentor to converse in Hindi and regional languages."
]);

// Slide 15
addSlide("Conclusion", [
  "Marga Veda successfully bridges the gap between students and expert career advice.",
  "By combining a robust filtering algorithm with Generative AI, it provides unmatched personalization.",
  "The platform is highly scalable and ready for backend integration.",
  "Thank you for exploring Marga Veda!"
]);

pptx.writeFile({ fileName: './public/Marga_Veda_Presentation.pptx' })
  .then(() => console.log('Presentation created successfully at public/Marga_Veda_Presentation.pptx'))
  .catch((err) => console.error('Error creating presentation', err));
