import { useEffect, useState, type SyntheticEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  Github,
  Shield,
  Cpu,
  Zap,
  Layers,
  Sparkles,
  MapPin,
  Video,
  Lock,
  History,
  Monitor,
  Terminal,
  Server,
  FileCode,
  CheckCircle2,
  FileText,
  Briefcase,
  LayoutGrid,
  ChevronUp,
  ChevronDown,
  Maximize2,
  X
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

import AiResumeBuilder1 from '../assets/AiResumeBuilder1.png';
import AiResumeBuilder3 from '../assets/AiResumeBuilder3.png';
import quiz1 from '../assets/quiz1.jpg';
import quiz2 from '../assets/quiz2.jpg';

import wanderlust1 from '../assets/wanderlust1.png';
import wanderlust2 from '../assets/wanderlust2.png';
import wanderlust3 from '../assets/wanderlust3.png';
import wanderlust4 from '../assets/wanderlust4.png';

import omnimeet1 from '../assets/omnimeet1.png';
import omnimeet2 from '../assets/omnimeet2.png';
import omnimeet3 from '../assets/omnimeet3.png';
import omnimeet5 from '../assets/omnimeet5.jpeg';

import neobank1 from '../assets/neobank1.png';
import neobank2 from '../assets/neobank2.png';

// Add your ResumeIQ screenshots in src/assets/ and uncomment below when ready:
// import resumeiq1 from '../assets/resumeiq1.png';
// import resumeiq2 from '../assets/resumeiq2.png';

const allProjects = [
  {
    id: "resumeiq",
    title: "ResumeIQ",
    fullTitle: "ResumeIQ — AI Powered Placement Preparation Platform",
    subtitle: "Full-stack AI resume analysis, ATS scoring, job tailoring, and multi-API job aggregation platform.",
    quote: "Built with 34 REST endpoints, 6 Mongoose models, and 14 React routes—enforcing Zod-validated structured LLM outputs, retry/backoff resilience, and immutable version history with word-level diffs.",
    images: [AiResumeBuilder1, AiResumeBuilder3],
    tags: ["React 19", "Vite 8", "Tailwind CSS 4", "TanStack Query", "Node.js", "Express 5", "MongoDB", "Mongoose 9", "Zod", "JWT", "Bcrypt", "OpenAI SDK (NVIDIA NIM)"],
    liveUrl: "https://github.com/brijeshrakholiya17",
    githubUrl: "https://github.com/brijeshrakholiya17",
    specifications: [
      { label: "🗂️ Stack", value: "React 19 · Vite 8 · Tailwind CSS 4 · TanStack Query · Node.js · Express 5 · MongoDB · Mongoose 9" },
      { label: "🤖 AI & Validation", value: "OpenAI SDK (NVIDIA NIM) & Gemini API workflows with Zod schema validation, retry/backoff logic, and pdf-parse" },
      { label: "🔐 Auth & Security", value: "HTTP-only JWT cookie authentication, bcrypt password hashing, and API rate limiting" },
      { label: "📡 API & Scale", value: "34 REST endpoints, 6 Mongoose models, and live job aggregation across 7 APIs via Promise.allSettled" }
    ],
    features: [
      { icon: FileText, title: "PDF Parsing & ATS Scoring", description: "Extracts structured content from uploaded resumes using pdf-parse and evaluates ATS compatibility against targeted job descriptions." },
      { icon: Cpu, title: "Schema-Validated LLM Workflows", description: "Enforces strict structured JSON outputs via Zod schemas alongside exponential retry and backoff logic for resilient AI responses." },
      { icon: History, title: "Immutable Versioning & Diffs", description: "Tracks resume edits with immutable version history and word-level diffs for safe, reversible bullet-point rewrites." },
      { icon: Briefcase, title: "Multi-API Job Aggregation", description: "Aggregates and ranks live job openings across 7 APIs (Greenhouse, Himalayas, The Muse, Jobicy, Remotive, Arbeitnow, JSearch) against resume skills." },
      { icon: FileCode, title: "Client-Side PDF Export", description: "Generates clean, ATS-friendly downloadable resume PDFs directly in the browser using @react-pdf/renderer." },
      { icon: Shield, title: "HTTP-Only JWT & Rate Limiting", description: "Protects user accounts and AI endpoints with HTTP-only JWT cookies, bcrypt hashing, and request rate limiting." }
    ]
  },
  {
    id: "wanderstay",
    title: "WanderStay",
    fullTitle: "WanderStay — Global Home-Sharing Platform",
    subtitle: "Production-ready full-stack rental marketplace powered by Node.js and Express.js RESTful APIs.",
    quote: "A robust Airbnb clone connecting travelers with unique stays around the world, engineered with MVC architecture, AI price recommendations, and MapLibre GL geocoding.",
    images: [wanderlust1, wanderlust2, wanderlust3, wanderlust4],
    tags: ["Node.js", "Express.js", "MongoDB Atlas", "Mongoose", "EJS", "Docker", "Docker Compose", "Passport.js", "Cloudinary", "Multer", "MapLibre GL"],
    liveUrl: "https://wanderstay-project-jcnv.onrender.com",
    githubUrl: "https://github.com/brijeshrakholiya17/WanderStay-project",
    specifications: [
      { label: "🗂️ Stack", value: "Node.js · Express.js · MongoDB Atlas · Mongoose · EJS · Docker · Docker Compose" },
      { label: "🐳 DevOps", value: "Containerized architecture utilizing Docker & Docker Compose with custom network bridging and volume mounting" },
      { label: "🤖 AI & Maps", value: "Integrated Gemini AI for intelligent property price recommendations & OpenStreetMap geocoding with MapLibre GL" },
      { label: "🔐 Auth & Assets", value: "Role-based authentication via Passport.js & Cloudinary/Multer for secure image management" }
    ],
    features: [
      { icon: Lock, title: "Auth & Authorization", description: "Secure login and signup using Passport.js with session management. Strict authorization checks ensure only property owners can edit or delete listings." },
      { icon: Layers, title: "Listings, Bookings & Wishlists", description: "Full property lifecycle management allowing users to CRUD listings with booking conflict checks, wishlists, and image upload handling." },
      { icon: Sparkles, title: "Interactive Review System", description: "Guests can leave 1-5 star ratings and detailed reviews on property listings with author-only deletion and aggregate ratings." },
      { icon: MapPin, title: "Geospatial Maps Integration", description: "Seamless MapLibre GL integration providing interactive clustered maps and precise location pinpointing via OpenStreetMap geocoding." },
      { icon: Cpu, title: "Gemini AI Price Engine", description: "Custom AI integration leveraging Google Gemini API (with fallback logic) to analyze property details and suggest optimal prices." },
      { icon: Server, title: "Docker & Containerization", description: "Fully containerized deployment using Docker Compose for isolated MongoDB services and reliable cloud deployments on Render." }
    ]
  },
  {
    id: "omnimeet",
    title: "OmniMeet",
    fullTitle: "OmniMeet — Real-Time Video Conferencing Platform",
    subtitle: "Production-grade, full-stack video conferencing application engineered for ultra-low latency real-time communication.",
    quote: "A WebRTC peer-to-peer mesh conferencing app enabling instant HD video meetings, room code joining, real-time chat, and collaborative whiteboarding.",
    images: [omnimeet1, omnimeet2, omnimeet3, omnimeet5],
    tags: ["React.js", "Vite", "Material UI", "WebRTC", "Socket.io", "Node.js", "Express.js", "MongoDB Atlas", "JWT", "Bcrypt.js"],
    liveUrl: "https://omnimeet-app.onrender.com/",
    githubUrl: "https://github.com/brijeshrakholiya17/OmniMeet-Real-Time-Video-Conferencing",
    specifications: [
      { label: "🗂️ Stack", value: "React.js · Vite · Material UI · WebRTC · Socket.io · Node.js · Express.js · MongoDB" },
      { label: "⚡ Real-Time", value: "Scalable frontend-backend integration with Socket.io powered real-time signaling & WebRTC P2P mesh" },
      { label: "🔐 Security", value: "Secure JWT authentication, Bcrypt credential encryption, and secure socket connection lobby mode" },
      { label: "🖥️ Features", value: "Screen sharing, real-time messaging, interactive collaborative whiteboard, and MongoDB meeting history tracking" }
    ],
    features: [
      { icon: Video, title: "Real-Time Video & Audio", description: "High-quality, low-latency media streaming using WebRTC peer-to-peer mesh architecture ensuring direct, secure data transfer." },
      { icon: Zap, title: "Instant Chat & Whiteboard", description: "Zero-delay bi-directional messaging powered by Socket.io, paired with a multi-user interactive canvas whiteboard." },
      { icon: Shield, title: "Enterprise-Grade Security", description: "Stateless JWT authentication, Bcrypt password hashing, and middleware-protected Socket connections." },
      { icon: History, title: "Smart Meeting History", description: "Persistent MongoDB activity logging that records meeting room codes, timestamps, and attendee logs." },
      { icon: Monitor, title: "Media Controls & Lobby Mode", description: "Dynamic toggles for microphone, camera, and screen sharing with a pre-meeting Lobby Mode device preview." }
    ]
  },
  {
    id: "neobank",
    title: "NeoBank",
    fullTitle: "NeoBank — Production-Grade Bank Management System",
    subtitle: "A clean, layered, fully object-oriented banking application written in pure Python (zero runtime dependencies).",
    quote: "Ships with two front-ends over one engine: a modern dark-themed Tkinter desktop GUI and an interactive command-line interface.",
    images: [neobank1, neobank2],
    tags: ["Python 3.10+", "Tkinter GUI", "Clean Architecture", "PBKDF2 Hashing", "JSON Persistence", "Unittest"],
    liveUrl: "https://github.com/brijeshrakholiya17/NeoBank-Production-Grade-Bank-Management-System",
    githubUrl: "https://github.com/brijeshrakholiya17/NeoBank-Production-Grade-Bank-Management-System",
    specifications: [
      { label: "🗂️ Stack", value: "Python 3.10+ · Tkinter · JSON · hashlib · hmac · unittest (Standard Library Only)" },
      { label: "🏗️ Architecture", value: "Built with modular Clean Architecture, Service Facade, and Repository Pattern with durable JSON persistence" },
      { label: "🔐 Security", value: "Salted PBKDF2-HMAC-SHA256 (200,000 iterations) PIN hashing with constant-time string comparison" },
      { label: "🧪 Reliability", value: "Atomic transaction transfers with automatic rollback on failure, custom exception hierarchy, and 18 unit tests" }
    ],
    features: [
      { icon: Terminal, title: "Dual Front-Ends Over One Core", description: "Both the dark-themed Tkinter GUI (app.py) and interactive CLI (main.py) run over the exact same BankService facade." },
      { icon: Layers, title: "Account Types & Business Rules", description: "Supports SAVINGS and CURRENT accounts with auto-generated numbers, interest credit batch jobs, and overdraft protection." },
      { icon: Zap, title: "Atomic Transfers & Rollback", description: "All fund transfers execute atomically—if the credit leg fails, the debit leg rolls back automatically." },
      { icon: Lock, title: "Salted PBKDF2 Credentials", description: "Each PIN is salted with 16 random bytes and hashed using PBKDF2-HMAC-SHA256 with constant-time verification." },
      { icon: CheckCircle2, title: "18 Passing Unit Tests", description: "Comprehensive test suite covering transactions, overdraft limits, PIN security, exceptions, and serialization." }
    ]
  },
  {
    id: "hireready",
    title: "HireReady",
    fullTitle: "HireReady — AI Powered Resume Builder",
    subtitle: "AI-integrated MERN stack application utilizing Gemini API to automate resume creation and content drafting.",
    quote: "Saves 70% manual effort by generating professional resume bullet points, executive summaries, and customized PDF downloads.",
    images: [AiResumeBuilder1, AiResumeBuilder3],
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Gemini API", "Tailwind CSS"],
    liveUrl: "https://github.com/brijeshrakholiya17/ai-resume-builder-project",
    githubUrl: "https://github.com/brijeshrakholiya17/ai-resume-builder-project",
    specifications: [
      { label: "🗂️ Stack", value: "React.js · Node.js · Express.js · MongoDB Atlas · Google Gemini API" },
      { label: "🤖 AI Engine", value: "Custom Gemini API prompts for contextual job description matching and resume bullet optimization" },
      { label: "📄 Export", value: "Real-time canvas rendering with client-side high-resolution PDF generation" }
    ],
    features: [
      { icon: Cpu, title: "AI Resume Content Generation", description: "Generates impact-driven bullet points and executive summaries tailored to targeted job descriptions using Gemini API." },
      { icon: Monitor, title: "Real-Time Canvas Preview", description: "Live updating visual builder that instantly re-renders typography, color themes, and spacing changes as you edit." },
      { icon: FileCode, title: "One-Click PDF Export", description: "Export beautifully formatted ATS-friendly resume PDFs directly from the browser without formatting shifts." }
    ]
  },
  {
    id: "quizfight",
    title: "QuizFight",
    fullTitle: "QuizFight — Real-Time Multiplayer Quiz Platform",
    subtitle: "Live multiplayer quiz and competition platform engineered for high-concurrency real-time gameplay.",
    quote: "Built with Socket.IO supporting 50+ concurrent players with live score synchronization, synchronized timers, and dynamic leaderboards.",
    images: [quiz1, quiz2],
    tags: ["React.js", "Node.js", "Express.js", "Socket.IO", "Tailwind CSS"],
    liveUrl: "https://github.com/brijeshrakholiya17",
    githubUrl: "https://github.com/brijeshrakholiya17",
    specifications: [
      { label: "🗂️ Stack", value: "React.js · Node.js · Express.js · Socket.IO · Tailwind CSS" },
      { label: "⚡ Networking", value: "Low-latency WebSocket room state management and event broadcasting for multi-user sync" },
      { label: "🏆 Leaderboard", value: "Real-time accuracy & speed score calculations pushed to all participants instantaneously" }
    ],
    features: [
      { icon: Zap, title: "Multi-User Room Sync", description: "Socket.IO event handlers sync player join/leave states, active question states, and answer locks seamlessly." },
      { icon: Sparkles, title: "Dynamic Live Leaderboard", description: "Real-time score calculation engine based on speed and correctness, animating rank changes after every round." },
      { icon: Shield, title: "Synchronized Server Timers", description: "Centralized server clock countdowns prevent client-side timer manipulation or desynchronized submissions." }
    ]
  }
];

type PanelTab = 'overview' | 'architecture' | 'features';

const slideVariants: any = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { type: 'spring', stiffness: 320, damping: 32 },
      opacity: { duration: 0.2 }
    }
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? '100%' : '-100%',
    opacity: 0,
    scale: 0.98,
    transition: {
      x: { type: 'spring', stiffness: 320, damping: 32 },
      opacity: { duration: 0.2 }
    }
  })
};

export default function ProjectsPage() {
  const location = useLocation();
  const [carouselState, setCarouselState] = useState(
    allProjects.map(() => ({ index: 0, direction: 0 }))
  );
  const [activeTabs, setActiveTabs] = useState<PanelTab[]>(
    allProjects.map(() => 'overview')
  );
  const [expandedFeature, setExpandedFeature] = useState<Record<number, number | null>>({});
  const [aspectRatios, setAspectRatios] = useState<Record<string, string>>({});
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    if (location.hash) {
      setTimeout(() => {
        const id = location.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const isExternalLink = (url: string) => /^https?:\/\//.test(url);

  const handleImageLoad = (
    projectId: string,
    imageIndex: number,
    e: SyntheticEvent<HTMLImageElement>
  ) => {
    const { naturalWidth, naturalHeight } = e.currentTarget;
    if (naturalWidth && naturalHeight) {
      setAspectRatios((prev) => ({
        ...prev,
        [`${projectId}-${imageIndex}`]: `${naturalWidth} / ${naturalHeight}`,
      }));
    }
  };

  const switchImage = (projectIndex: number, dir: 'next' | 'prev') => {
    setCarouselState(prev => {
      const next = [...prev];
      const total = allProjects[projectIndex].images.length;
      const current = next[projectIndex].index;
      next[projectIndex] = {
        index: dir === 'next' ? (current + 1) % total : (current - 1 + total) % total,
        direction: dir === 'next' ? 1 : -1
      };
      return next;
    });
  };

  const jumpToImage = (projectIndex: number, imageIndex: number) => {
    setCarouselState(prev => {
      const next = [...prev];
      const current = next[projectIndex].index;
      if (current === imageIndex) return next;
      next[projectIndex] = { index: imageIndex, direction: imageIndex > current ? 1 : -1 };
      return next;
    });
  };

  const setProjectTab = (projectIndex: number, tab: PanelTab) => {
    setActiveTabs(prev => {
      const next = [...prev];
      next[projectIndex] = tab;
      return next;
    });
  };

  const scrollToProject = (index: number) => {
    const clamped = Math.max(0, Math.min(allProjects.length - 1, index));
    const el = document.getElementById(allProjects[clamped].id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-white text-black relative lg:snap-y lg:snap-proximity overflow-x-clip">
      {/* Slim custom scrollbar utility for inner panel */}
      <style>{`
        .cockpit-scroll::-webkit-scrollbar {
          width: 6px;
        }
        .cockpit-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
        .cockpit-scroll::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.22);
          border-radius: 9999px;
        }
        .cockpit-scroll::-webkit-scrollbar-thumb:hover {
          background: rgba(198, 255, 0, 0.7);
        }
      `}</style>

      {/* ULTRA-PROFESSIONAL KINETIC HERO HEADER */}
      <section className="relative min-h-dvh lg:snap-start flex flex-col justify-center overflow-hidden bg-[#06080f] text-white px-4 sm:px-6 md:px-12 pt-24 pb-12">
        {/* Animated ambient grid & spotlight */}
        <div
          className="absolute inset-0 opacity-[0.18] pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.35, 0.55, 0.35],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[min(90vw,900px)] h-[420px] rounded-full bg-primary/25 blur-[130px] pointer-events-none"
        />
        <motion.div
          animate={{
            x: [-30, 30, -30],
            y: [10, -20, 10],
          }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[-120px] right-[-80px] w-[420px] h-[420px] rounded-full bg-cyan-500/20 blur-[120px] pointer-events-none"
        />

        <div className="max-w-6xl mx-auto w-full relative z-10 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold uppercase tracking-widest text-gray-300 hover:text-white transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-4"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/15 border border-primary/40 text-primary text-[11px] font-bold uppercase tracking-[0.2em]">
              <Sparkles className="w-3.5 h-3.5" />
              Engineering Archive · {allProjects.length} Projects
            </span>

            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-bold uppercase tracking-tight leading-[0.95]">
              Built to <span className="text-primary">Ship.</span>
              <br />
              Engineered to <span className="text-white/50">Scale.</span>
            </h1>

            <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed pt-2">
              An interactive full-viewport showcase of my full-stack systems, AI pipelines, real-time apps, and clean software architectures. Jump to any project below.
            </p>
          </motion.div>

          {/* Animated Metrics Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-10 w-full max-w-3xl"
          >
            {[
              { value: '06', label: 'Featured Builds' },
              { value: '34+', label: 'REST Endpoints' },
              { value: '07', label: 'Live Job APIs' },
              { value: '100%', label: 'Interactive Specs' },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 px-4 py-3.5"
              >
                <div className="text-2xl sm:text-3xl font-heading font-bold text-primary">
                  {stat.value}
                </div>
                <div className="text-[11px] sm:text-xs text-gray-400 uppercase tracking-wider font-semibold mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Quick-Launch Interactive Index Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="flex flex-wrap justify-center gap-2 sm:gap-2.5 mt-8 max-w-3xl"
          >
            {allProjects.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => scrollToProject(idx)}
                className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-primary border border-white/15 hover:border-primary text-xs sm:text-sm font-semibold text-gray-200 hover:text-black transition-all"
              >
                <span className="text-[10px] font-bold opacity-60 group-hover:opacity-100">
                  0{idx + 1}
                </span>
                <span>{p.title}</span>
              </button>
            ))}
          </motion.div>

          {/* Explore Scroll Cue */}
          <motion.button
            type="button"
            onClick={() => scrollToProject(0)}
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="mt-12 inline-flex flex-col items-center gap-2 text-gray-400 hover:text-primary transition"
          >
            <span className="text-[11px] uppercase tracking-[0.2em] font-bold">
              Explore Projects
            </span>
            <ArrowDown className="w-4 h-4" />
          </motion.button>
        </div>
      </section>

      {/* Floating Quick-Jump Dock (XL Desktop) */}
      <nav
        aria-label="Project Quick Jump"
        className="hidden xl:flex fixed left-5 top-1/2 -translate-y-1/2 z-40 flex-col gap-2 bg-black/85 backdrop-blur-xl p-2 rounded-2xl border border-white/15 shadow-2xl"
      >
        <Link
          to="/"
          title="Back to Home"
          className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-300 hover:bg-white/10 hover:text-white transition"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div className="h-px bg-white/15 mx-1 my-0.5" />
        {allProjects.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            onClick={() => scrollToProject(idx)}
            title={p.title}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-[11px] font-bold text-gray-300 hover:bg-primary hover:text-black transition"
          >
            0{idx + 1}
          </button>
        ))}
      </nav>

      {/* PROJECTS SHOWCASE */}
      {allProjects.map((project, i) => {
        const currentTab = activeTabs[i];
        const currentImg = project.images[carouselState[i].index];
        const currentAspect = aspectRatios[`${project.id}-${carouselState[i].index}`] || '16 / 9';
        const openFeatIdx = expandedFeature[i] ?? 0;

        return (
          <section
            id={project.id}
            key={project.id}
            className="lg:snap-start relative w-full min-h-dvh lg:h-dvh lg:overflow-hidden flex flex-col justify-between pt-20 pb-6 sm:pb-8 px-4 sm:px-6 lg:px-10 xl:pl-24 xl:pr-12 border-b border-black/10"
          >
            {/* TOP COMMAND BAR (Full readable titles, zero truncation) */}
            <div className="flex flex-col sm:flex-row sm:items-start lg:items-center justify-between gap-3 mb-4 shrink-0">
              <div className="flex items-start sm:items-center gap-2.5 sm:gap-3 w-full sm:flex-1">
                <Link
                  to="/"
                  className="xl:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-gray-100 text-black hover:bg-black hover:text-white transition shrink-0 mt-0.5 sm:mt-0"
                  aria-label="Back to Home"
                >
                  <ArrowLeft className="w-4 h-4" />
                </Link>

                <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 flex-1">
                  <span className="w-fit px-2.5 sm:px-3 py-1 rounded-full bg-primary text-black text-[10px] sm:text-xs font-extrabold tracking-widest uppercase shrink-0">
                    #0{i + 1}/0{allProjects.length}
                  </span>
                  <h2 className="text-lg sm:text-xl md:text-2xl xl:text-[28px] font-heading font-bold tracking-tight leading-snug break-words">
                    {project.fullTitle}
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
                {isExternalLink(project.liveUrl) && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-primary text-black font-bold text-[11px] sm:text-xs uppercase tracking-wider hover:bg-black hover:text-white transition shadow-sm"
                  >
                    <span>Live</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target={isExternalLink(project.githubUrl) ? '_blank' : undefined}
                  rel={isExternalLink(project.githubUrl) ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-black text-white font-bold text-[11px] sm:text-xs uppercase tracking-wider hover:bg-gray-800 transition shadow-sm"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Code</span>
                </a>

                {/* Prev / Next Project Stepper */}
                <div className="hidden sm:flex items-center gap-1 ml-1 bg-gray-100 p-1 rounded-full border border-black/10">
                  <button
                    type="button"
                    disabled={i === 0}
                    onClick={() => scrollToProject(i - 1)}
                    className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white disabled:opacity-30 transition"
                    aria-label="Previous project"
                  >
                    <ChevronUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    disabled={i === allProjects.length - 1}
                    onClick={() => scrollToProject(i + 1)}
                    className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white disabled:opacity-30 transition"
                    aria-label="Next project"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* MAIN BENTO COCKPIT GRID */}
            <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">

              {/* LEFT: INTERACTIVE MEDIA STAGE */}
              <div className="lg:col-span-7 flex flex-col min-h-0 gap-3">
                <div className="relative flex-1 min-h-[240px] sm:min-h-[340px] lg:min-h-0 w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-[#0b1120] border border-black/10 shadow-xl flex items-center justify-center">
                  <AnimatePresence initial={false} custom={carouselState[i].direction}>
                    <motion.div
                      key={carouselState[i].index}
                      custom={carouselState[i].direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      className="absolute inset-0 flex items-center justify-center p-2 sm:p-4"
                    >
                      <div
                        style={{ aspectRatio: currentAspect }}
                        className="max-w-full max-h-full w-auto h-auto relative flex items-center justify-center rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl"
                      >
                        <img
                          src={currentImg}
                          alt={`${project.title} screenshot ${carouselState[i].index + 1}`}
                          onLoad={(e) => handleImageLoad(project.id, carouselState[i].index, e)}
                          className="w-full h-full object-contain"
                          draggable={false}
                        />
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Expand Fullscreen Button */}
                  <button
                    type="button"
                    onClick={() => setLightboxImage({ src: currentImg, alt: project.fullTitle })}
                    className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/55 backdrop-blur-md text-white border border-white/15 hover:bg-primary hover:text-black transition"
                    title="Inspect fullscreen"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>

                  {/* Slide Counter */}
                  <div className="absolute top-3 left-3 z-20 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md text-white text-[11px] font-bold tracking-widest border border-white/15">
                    {carouselState[i].index + 1} / {project.images.length}
                  </div>

                  {/* Arrow Controls */}
                  {project.images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => switchImage(i, 'prev')}
                        className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/55 backdrop-blur-md text-white border border-white/15 flex items-center justify-center hover:bg-primary hover:text-black transition"
                        aria-label="Previous screenshot"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => switchImage(i, 'next')}
                        className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/55 backdrop-blur-md text-white border border-white/15 flex items-center justify-center hover:bg-primary hover:text-black transition"
                        aria-label="Next screenshot"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>

                {/* Thumbnail Strip */}
                {project.images.length > 1 && (
                  <div className="flex items-center gap-2 shrink-0 overflow-x-auto pb-1">
                    {project.images.map((img, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => jumpToImage(i, idx)}
                        className={`relative h-12 sm:h-14 aspect-video rounded-lg sm:rounded-xl overflow-hidden border-2 transition shrink-0 ${carouselState[i].index === idx
                            ? 'border-primary shadow-md scale-[1.03]'
                            : 'border-transparent opacity-60 hover:opacity-100'
                          }`}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* RIGHT: SMART TABBED CONTROL PANEL */}
              <div className="lg:col-span-5 flex flex-col min-h-[380px] lg:min-h-0 max-h-[70dvh] lg:max-h-full bg-gray-950 text-white rounded-2xl sm:rounded-3xl border border-white/10 shadow-2xl overflow-hidden">

                {/* Segmented Tab Switcher */}
                <div className="p-1.5 sm:p-2 bg-white/5 border-b border-white/10 flex gap-1 shrink-0">
                  {([
                    { id: 'overview', label: 'Overview', short: 'Info', icon: LayoutGrid },
                    { id: 'architecture', label: 'Architecture', short: 'Arch', icon: Layers },
                    { id: 'features', label: `Features (${project.features.length})`, short: `Feat (${project.features.length})`, icon: Sparkles }
                  ] as const).map((tab) => {
                    const TabIcon = tab.icon;
                    const isActive = currentTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setProjectTab(i, tab.id)}
                        className={`relative flex-1 flex items-center justify-center gap-1.5 py-2 sm:py-2.5 px-2 rounded-xl text-[11px] sm:text-xs font-bold uppercase tracking-wider transition ${isActive ? 'text-black' : 'text-gray-400 hover:text-white'
                          }`}
                      >
                        {isActive && (
                          <motion.div
                            layoutId={`activeTab-${project.id}`}
                            className="absolute inset-0 bg-primary rounded-xl"
                            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                          />
                        )}
                        <TabIcon className="w-3.5 h-3.5 relative z-10 shrink-0" />
                        <span className="relative z-10 hidden sm:inline truncate">{tab.label}</span>
                        <span className="relative z-10 sm:hidden truncate">{tab.short}</span>
                      </button>
                    );
                  })}
                </div>

                {/* FIXED SCROLLABLE PANEL BODY */}
                <div
                  data-lenis-prevent
                  onWheel={(e) => e.stopPropagation()}
                  className="cockpit-scroll flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y p-4 sm:p-6"
                >
                  <AnimatePresence mode="wait">
                    {currentTab === 'overview' && (
                      <motion.div
                        key="overview"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.18 }}
                        className="flex flex-col gap-4 sm:gap-5 min-h-full"
                      >
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-widest text-primary mb-2">
                            Project Summary
                          </p>
                          <p className="text-gray-200 text-sm sm:text-base leading-relaxed">
                            {project.subtitle}
                          </p>
                        </div>

                        <blockquote className="p-4 rounded-2xl bg-white/5 border-l-4 border-primary text-gray-300 text-xs sm:text-sm italic leading-relaxed">
                          "{project.quote}"
                        </blockquote>

                        <div className="mt-auto pt-2">
                          <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-2.5">
                            Tech Stack
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {project.tags.map(tag => (
                              <span
                                key={tag}
                                className="px-2.5 py-1 rounded-full bg-white/10 border border-white/10 text-[10px] sm:text-[11px] font-semibold text-gray-200 uppercase tracking-wide"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {currentTab === 'architecture' && (
                      <motion.div
                        key="architecture"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.18 }}
                        className="flex flex-col gap-3 pb-2"
                      >
                        {project.specifications.map((spec, sIdx) => (
                          <div
                            key={sIdx}
                            className="p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/40 transition"
                          >
                            <span className="text-[11px] font-bold uppercase tracking-widest text-primary block mb-1">
                              {spec.label}
                            </span>
                            <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-medium">
                              {spec.value}
                            </p>
                          </div>
                        ))}
                      </motion.div>
                    )}

                    {currentTab === 'features' && (
                      <motion.div
                        key="features"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.18 }}
                        className="flex flex-col gap-2 pb-2"
                      >
                        {project.features.map((feat, fIdx) => {
                          const IconComp = feat.icon;
                          const isOpen = openFeatIdx === fIdx;
                          return (
                            <div
                              key={fIdx}
                              className={`rounded-2xl border transition overflow-hidden ${isOpen
                                  ? 'bg-white/10 border-primary/50'
                                  : 'bg-white/5 border-white/10 hover:border-white/20'
                                }`}
                            >
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedFeature(prev => ({
                                    ...prev,
                                    [i]: isOpen ? null : fIdx
                                  }))
                                }
                                className="w-full flex items-center gap-3 p-3 sm:p-3.5 text-left"
                              >
                                <div
                                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${isOpen ? 'bg-primary text-black' : 'bg-white/10 text-primary'
                                    }`}
                                >
                                  <IconComp className="w-4 h-4" />
                                </div>
                                <span className="font-bold text-xs sm:text-sm text-white flex-1">
                                  {feat.title}
                                </span>
                                <ChevronDown
                                  className={`w-4 h-4 text-gray-400 transition-transform shrink-0 ${isOpen ? 'rotate-180 text-primary' : ''
                                    }`}
                                />
                              </button>
                              <AnimatePresence initial={false}>
                                {isOpen && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="overflow-hidden"
                                  >
                                    <p className="px-3 sm:px-3.5 pb-3.5 text-xs sm:text-sm text-gray-300 leading-relaxed">
                                      {feat.description}
                                    </p>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-lg flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-white/10 text-white hover:bg-primary hover:text-black flex items-center justify-center transition"
              aria-label="Close fullscreen preview"
            >
              <X className="w-5 h-5" />
            </button>
            <motion.img
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              onClick={(e) => e.stopPropagation()}
              className="max-w-full max-h-[90dvh] object-contain rounded-2xl shadow-2xl border border-white/10"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}