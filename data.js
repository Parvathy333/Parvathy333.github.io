/**
 * =========================================================================
 *  PORTFOLIO DATA — Edit ONLY this file to update your portfolio!
 *  Grounded in your resume (Dec 2026) and your GitHub repositories.
 * =========================================================================
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Parvathy Unnikrishnan",
    metaLine: "Integrated MCA · Ernakulam, Kerala",
    lead: "I'm a software development and AI student at Amrita Vishwa Vidyapeetham, Kochi. Most of what I build sits at the intersection of backend APIs, Retrieval-Augmented Generation, multi-agent systems, and lightweight native tools.",
    email: "parvathyunnikrishnan1234@gmail.com",
    phone: "+91-9495508218",
    location: "Ernakulam, Kerala",
    github: "https://github.com/Parvathy333",
    linkedin: "https://www.linkedin.com/in/parvathy-unnikrishnan-020a75279/",
  },

  snapshot: [
    { label: "Degree", value: "Integrated MCA (2023–28)" },
    { label: "University", value: "Amrita, Kochi" },
    { label: "CGPA", value: "9.07 / 10" },
    { label: "Internship", value: "Debyez Tech (2 mo)" },
    { label: "Projects", value: "9 public · 2 live" },
    { label: "Focus", value: "Backend, AI & Systems" },
  ],

  experience: [
    {
      role: "AI Research & Development Intern",
      org: "Debyez Technologies Pvt. Ltd.",
      domain: "Aerospace & Marine Documentation",
      duration: "2 Months",
      tags: ["AI", "LLMs", "S1000D", "Model Fine-Tuning"],
      bullets: [
        {
          label: "Aim",
          text: "Worked on the integration and application of the S1000D specification within software solutions developed for the aerospace and marine industries.",
        },
        {
          label: "Functionality",
          text: "Explored Artificial Intelligence and Large Language Models for generating and handling S1000D-compliant commands and technical content.",
        },
        {
          label: "Technical Contribution",
          text: "Worked on fine-tuning an AI model to improve its ability to understand S1000D concepts and generate relevant S1000D-based outputs.",
        },
        {
          label: "",
          text: "Gained practical exposure to AI model fine-tuning, domain-specific technical documentation, and software development workflows in an industry environment.",
        },
      ],
    },
  ],

  featuredProjects: [
    {
      id: "eve-system",
      name: "E.V.E. — Execution Versatility Engine",
      meta: "Industry-Guided · 4 Months · Team of 4",
      guide: "Guided by Naico Information Technology Services Pvt. Ltd.",
      bannerUrl: "https://raw.githubusercontent.com/E-V-E-Engine/eve-system-master/main/assets/eve-master-banner.svg",
      summary:
        "A hybrid multi-agent AI orchestration platform for distributed task execution, coordinating specialized coding, documentation, and analysis workers through a central master controller.",
      tags: ["Python", "FastAPI", "React 19", "PostgreSQL", "Docker", "Groq API", "Ollama", "Prometheus", "Grafana"],
      repoUrl: "https://github.com/E-V-E-Engine/eve-system-master",
      secondaryUrl: "https://github.com/E-V-E-Engine/eve-system-worker",
      secondaryLabel: "Worker repo",
      highlights: [
        {
          label: "Functionality",
          text: "Capability-based worker dispatch, health and performance-aware selection, and dependency-aware task graphs enabling parallel execution.",
        },
        {
          label: "Contribution",
          text: "Persistent job tracking, restart recovery with duplicate-execution safeguards, live cancellation, Docker deployment, and Prometheus/Grafana monitoring.",
        },
      ],
      details:
        "Built as a 4-month industry-guided academic project mentored by Naico Information Technology Services Pvt. Ltd. The master node owns the FastAPI gateway, task planner, PostgreSQL job queue, React 19 UI, and monitoring stack, coordinating remote/local SQLite-receipt worker nodes.",
    },
    {
      id: "bytlearn",
      name: "BytLearn — AI NEET Learning Platform",
      meta: "Academic Project · 4 Months · Team of 4",
      guide: "Biology, Physics & Chemistry · Classes 11 & 12 · 79 NCERT chapters",
      bannerUrl: "https://raw.githubusercontent.com/ByteLearn-Team/bytelearn-backend/main/assets/bytlearn-backend-banner.svg?v=2",
      summary:
        "An NCERT-grounded NEET preparation platform with chapter-wise RAG doubt clarification, summaries, 817 flashcards, AI-generated quizzes, and server-graded NTA (+4 / −1 / 0) mock tests.",
      tags: ["FastAPI", "PostgreSQL", "pgvector", "RAG", "Groq LLM", "Vercel", "Render"],
      repoUrl: "https://github.com/ByteLearn-Team/bytelearn-backend",
      liveUrl: "https://bytelearn-frontend.vercel.app/welcome.html",
      highlights: [
        {
          label: "Scale",
          text: "79 NCERT chapters, 1,874 pgvector passages, and 817 flashcards with student authentication and performance tracking.",
        },
        {
          label: "Contribution",
          text: "FastAPI REST endpoints, RAG retrieval pipeline for Groq-powered responses, PostgreSQL data layer, server-side quiz grading, and deployment on Vercel & Render.",
        },
      ],
      details:
        "Designed to help NEET-UG students study straight from NCERT sources instead of ungrounded LLM hallucinations. All mock tests are graded server-side using the real NTA +4 / −1 / 0 marking scheme.",
    },
    {
      id: "laila",
      name: "Laila — Native Rust/Win32 AI Companion",
      meta: "Personal Project · Windows 11 x64",
      guide: "Zero external Cargo crates · zero Electron · zero WebView2",
      bannerUrl: "https://raw.githubusercontent.com/Parvathy333/Laila/main/assets/laila-banner.svg",
      summary:
        "A lightweight native Windows 11 desktop AI companion written in pure Rust std and Win32 FFI. Ships as a single 543.5 KB binary using ~22 MB idle RAM and 0.00% idle CPU.",
      tags: ["Rust (MSVC)", "Win32 FFI", "WinHTTP", "Windows DPAPI"],
      repoUrl: "https://github.com/Parvathy333/Laila",
      highlights: [
        {
          label: "Footprint",
          text: "543.5 KB release executable, ~21.9 MB idle working set (4.5 MB private), and 0.00% idle CPU tested on an 8 GB i3-1215U laptop.",
        },
        {
          label: "Design",
          text: "Encrypts API keys with Windows DPAPI, calls endpoints via native WinHTTP, and avoids continuous polling or screen monitoring.",
        },
      ],
      details:
        "Built because most desktop AI companions bundle Chromium and eat 300–800 MB of RAM just to sit idle. Laila talks directly to Win32 APIs from pure Rust standard library code.",
    },
  ],

  moreProjects: [
    {
      id: "doc-verification-ai",
      name: "Doc Verification AI",
      category: "ai",
      summary:
        "OCR and model-assisted credential extraction and verification with per-field diagnostics, rule-based scoring, and optional Gemini fallback.",
      stack: "Python · Streamlit · PyMuPDF · Gemini · pytest",
      repoUrl: "https://github.com/DocVerificationAI/Doc_Verification_AI",
      details:
        "Upload PDFs or images, extract fields (name, DOB, ID numbers, marks, scores, organization), normalize formats, and review per-field verification scores inside Streamlit.",
    },
    {
      id: "june-ai-companion",
      name: "June AI Companion",
      category: "ai",
      summary:
        "Mobile-first voice-enabled personal AI companion with local memory powered by Express and Groq Llama 3.3 70B.",
      stack: "Node.js · Express · Groq · Vercel",
      repoUrl: "https://github.com/Parvathy333/june-ai-companion",
      liveUrl: "https://june-ai-sigma.vercel.app/",
      details:
        "Voice-and-chat assistant designed for mobile-first interaction with a glassmorphic UI, local memory, and Groq Llama 3.3 70B inference, deployed live on Vercel.",
    },
    {
      id: "realtime-chat",
      name: "Realtime Chat",
      category: "fullstack",
      summary:
        "Room-based instant messaging with shareable room codes, live presence notices, and session authentication.",
      stack: "Express 5 · Socket.IO · MySQL · bcrypt",
      repoUrl: "https://github.com/Parvathy333/realtime-chat",
      details:
        "Bidirectional WebSocket chat using Socket.IO 4.8 with crypto-generated room codes, room management, HTTP-only express-session cookies, bcrypt hashing, and MySQL persistence.",
    },
    {
      id: "online-quiz-maker",
      name: "Online Quiz Maker",
      category: "fullstack",
      summary:
        "Full-stack web app for creating, browsing, taking, and managing quizzes with instant score breakdowns.",
      stack: "Express 5 · MongoDB · Mongoose · JWT",
      repoUrl: "https://github.com/Parvathy333/online-quiz-maker",
      details:
        "Personalized dashboard for logged-in users, quiz creation and listing flows, distraction-free question taking, and immediate score evaluation backed by MongoDB.",
    },
    {
      id: "recipe-blog-app",
      name: "Recipe Blog App",
      category: "frontend",
      summary:
        "Responsive recipe grid with full ingredient and instruction views plus a form to add new recipes.",
      stack: "HTML5 · CSS Grid · Vanilla JS",
      repoUrl: "https://github.com/Parvathy333/recipe-blog-app",
      details:
        "Pure static HTML/CSS/JS application with zero build step and zero external dependencies.",
    },
    {
      id: "habit-tracker-app",
      name: "Habit Tracker App",
      category: "frontend",
      summary:
        "Daily and weekly habit tracker with streak counting, reminders, automatic day rollover, and localStorage persistence.",
      stack: "HTML5 · CSS3 · ES6 Modules · localStorage",
      repoUrl: "https://github.com/Parvathy333/habit-tracker-app",
      details:
        "Lightweight browser-based tracker supporting flexible daily and weekly targets, reminder scheduling, and automatic rollover checks on load.",
    },
  ],

  upcomingNote: {
    label: "In progress",
    lead: "MCA Dissertation & upcoming projects:",
    text: "This portfolio reflects my current work and will be updated as my dissertation and new builds ship.",
  },

  skills: [
    {
      group: "Languages",
      items: ["Python", "Java", "C", "JavaScript", "Rust", "PHP", "SQL", "HTML", "CSS"],
    },
    {
      group: "Web & Backend",
      items: ["FastAPI", "React 19", "Node.js", "Express", "Socket.IO", "RESTful APIs", "API Integration"],
    },
    {
      group: "Artificial Intelligence",
      items: ["RAG Pipelines", "LLMs", "Prompt Engineering", "Groq API", "Ollama", "Model Fine-Tuning"],
    },
    {
      group: "Databases",
      items: ["PostgreSQL", "pgvector", "MySQL", "MongoDB", "SQLite"],
    },
    {
      group: "Tools & DevOps",
      items: ["Git", "GitHub", "Docker", "Nginx", "Prometheus", "Grafana", "Vercel", "Render", "VS Code"],
    },
    {
      group: "Systems & Native",
      items: ["Win32 FFI", "WinHTTP", "Windows DPAPI", "PyMuPDF", "Streamlit"],
    },
  ],

  education: [
    {
      institution: "Amrita Vishwa Vidyapeetham, Kochi",
      degree: "Integrated Master of Computer Applications",
      period: "2023 – Present · Expected 2028",
      score: "CGPA: 9.07 / 10",
    },
    {
      institution: "FACT Udyogamandal School",
      degree: "Indian School Certificate (ISC) — Higher Secondary",
      period: "2022",
      score: "83.2%",
    },
    {
      institution: "MES Udyogamandal School",
      degree: "Indian Certificate of Secondary Education (ICSE)",
      period: "2020",
      score: "84.3%",
    },
  ],

  activities: [
    {
      title: "Project Exhibitor — Amrita BIT 10.0 Annual Project Exhibition",
      detail: "Presented the project and explained its key features to attendees.",
    },
    {
      title: "Documentation Team Member — CS Dept Annual Fest",
      detail: "Documented event activities and maintained organized records.",
    },
  ],

  certifications: [
    {
      title: "Software Engineering Virtual Experience, 2025",
      detail: "Forage job simulation based on Electronic Arts.",
    },
    {
      title: "Entrepreneurship & Innovation Job Simulation, 2025",
      detail: "Forage job simulation based on City of Moreton Bay.",
    },
  ],

  languages: [
    "English (Professional)",
    "Malayalam (Native)",
    "Hindi (Conversational)",
  ],

  organizations: [
    { name: "E-V-E-Engine", url: "https://github.com/E-V-E-Engine" },
    { name: "ByteLearn-Team", url: "https://github.com/ByteLearn-Team" },
    { name: "DocVerificationAI", url: "https://github.com/DocVerificationAI" },
  ],

  attributes: "Teamwork · Communication · Collaboration · Adaptability · Documentation",
};
