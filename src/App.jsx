/* ------------------------------------------------------------------ */
/*  APP.JSX — OBSIDIAN PORTFOLIO v10                                   */
/* ------------------------------------------------------------------ */

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { createPortal } from "react-dom"
import {
  AnimatePresence,
  MotionConfig,
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion"
import {
  AlertCircle,
  ArrowUp,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Bot,
  Brain,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Copy,
  Cpu,
  Database,
  GitBranch,
  GraduationCap,
  Layers,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Pause,
  Play,
  Recycle,
  Rocket,
  Send,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  Webhook,
  X,
  Zap,
} from "lucide-react"

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

const WEB3FORMS_ACCESS_KEY = "1c1e4594-402c-4a2b-a1c3-357dc69c10e8"

const profile = {
  name: "Alan Antony P S",
  role: "Full-Stack & Mobile Developer",
  email: "alanantonyps@gmail.com",
  avatar: "AlanAntony_Photo.jpeg",
  location: "Kochi, Kerala, India",
  availability: "Available for Developer, UI & QA roles",
  bio: "B.Sc. Computer Science graduate specialized in cross-platform mobile apps (Flutter), robust backends (Django/PHP), and AI integration.",
  roles: [
    "Full-Stack Developer",
    "Flutter Mobile Engineer",
    "AI Integration Specialist",
    "UI-Focused Problem Solver",
  ],
  links: {
    linkedin: "https://www.linkedin.com/in/alan-antony-ps-224a49344",
    github: "https://github.com/alanantonyps",
  },
}

const projectsData = [
  {
    id: "rcss-grievance",
    title: "RCSS Grievance Redressal Portal",
    subtitle: "Institutional Grievance Management & UI Modernization",
    tech: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3"],
    summary:
      "Purpose-built web portal for Rajagiri College of Social Sciences enabling students and staff to submit, track, and resolve grievances transparently, backed by role-based dashboards, OTP recovery, and automated email alerts.",
    details: [
      "Engineered the backend architecture and relational database workflows in PHP and MySQL for Rajagiri College of Social Sciences (RLabZ).",
      "Implemented secure role-based dashboards for students, faculty, and administrators to submit, track, and resolve grievances.",
      "Integrated OTP-based password recovery, automated email notifications, and cPanel production deployment.",
    ],
    Icon: MessageSquare,
    accent: "jade",
  },
  {
    id: "clean-eco",
    title: "Clean Eco",
    subtitle: "Waste Management Ecosystem",
    tech: ["Flutter", "Django", "Python", "MySQL"],
    summary:
      "Dual-platform solution (Mobile + Web) for urban waste scheduling, recycling marketplace, and logistics optimization.",
    details: [
      "Built a cross-platform mobile app in Flutter for citizens to schedule pickups and track collection status in real time.",
      "Engineered a Django + MySQL backend powering the recycling marketplace and route logistics optimization.",
      "Designed an admin web dashboard for municipal staff to manage schedules, vendors, and analytics.",
    ],
    Icon: Recycle,
    accent: "gold",
  },
  {
    id: "itact-advisor",
    title: "ITAct Advisor",
    subtitle: "Cybersecurity Legal AI Assistant",
    tech: ["PHP", "Ollama AI", "MySQL", "JavaScript"],
    summary:
      "Hybrid chatbot delivering instant guidance on Indian IT Act provisions using integrated local Large Language Models.",
    details: [
      "Developed a hybrid chatbot blending rule-based logic with locally hosted LLMs via Ollama for accurate legal guidance.",
      "Implemented a PHP + MySQL backend to manage IT Act provisions, query history, and contextual responses.",
      "Focused on privacy by running language models locally rather than relying on third-party cloud APIs.",
    ],
    Icon: ShieldCheck,
    accent: "ice",
  },
]

const skillsData = [
  {
    category: "Frontend & Mobile",
    skills: [
      { name: "Flutter", level: 90 },
      { name: "React", level: 85 },
      { name: "JavaScript", level: 88 },
      { name: "Dart", level: 86 },
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 92 },
      { name: "Tailwind CSS", level: 88 },
    ],
    Icon: Smartphone,
    accent: "jade",
  },
  {
    category: "Backend & Core",
    skills: [
      { name: "Django", level: 88 },
      { name: "Python", level: 90 },
      { name: "PHP", level: 87 },
      { name: "Node.js", level: 80 },
      { name: "MySQL", level: 89 },
      { name: "REST APIs", level: 86 },
      { name: "Git", level: 85 },
    ],
    Icon: Server,
    accent: "gold",
  },
  {
    category: "AI & Integration",
    skills: [
      { name: "Ollama AI", level: 85 },
      { name: "LLM Integration", level: 84 },
      { name: "Chatbot Development", level: 88 },
      { name: "AI-powered Solutions", level: 82 },
    ],
    Icon: Cpu,
    accent: "ice",
  },
]

const experienceData = [
  {
    title: "Clean Eco — Waste Management Ecosystem",
    company: "Academic Project",
    period: "2023 — 2024",
    description:
      "Developed a dual-platform solution (Mobile + Web) for urban waste scheduling, recycling marketplace, and logistics optimization using Flutter and Django.",
    Icon: Recycle,
  },
  {
    title: "ITAct Advisor — Cybersecurity Legal AI Assistant",
    company: "Academic Project",
    period: "2023 — 2024",
    description:
      "Created a hybrid chatbot delivering instant guidance on Indian IT Act provisions using integrated local Large Language Models with PHP and Ollama AI.",
    Icon: ShieldCheck,
  },
  {
    title: "RCSS Grievance Redressal Portal",
    company: "Rajagiri College of Social Sciences (RLabZ)",
    period: "2026",
    description:
      "Purpose-built web portal for Rajagiri College of Social Sciences enabling students and staff to submit, track, and resolve grievances transparently, backed by role-based dashboards, OTP recovery, and automated email alerts.",
    Icon: MessageSquare,
  },
]

const educationData = [
  {
    degree: "MSc Computer Science (Data Analytics)",
    school: "Rajagiri College of Social Science, Kalamassery",
    period: "2026 — Present",
    description: "Currently pursuing a master's degree with specialization in Data Analytics.",
    status: "current",
  },
  {
    degree: "BSc Computer Science",
    school: "St. Albert's College (Autonomous), Ernakulam",
    period: "2023 — 2026",
    description:
      "Graduated with a strong foundation in computer science, programming, and software development.",
    status: "completed",
  },
]

const certificationsData = [
  {
    title: "Foundations of Cybersecurity",
    issuer: "Google Career Certificate",
    brand: "google",
    date: "2024",
    credential: "Professional Certificate",
    description:
      "Comprehensive training in cybersecurity fundamentals, threat detection, and security best practices.",
  },
  {
    title: "Data Analytics with Python",
    issuer: "IBM SkillsBuild Certification",
    brand: "ibm",
    date: "2024",
    credential: "SkillsBuild Badge",
    description:
      "Advanced data analysis techniques using Python, pandas, and data visualization tools.",
  },
  {
    title: "Industrial Visit: Srishti Innovations, Technopark, Trivandrum",
    issuer: "Operational Workflows & IT Practices",
    brand: "company",
    date: "2024",
    credential: "Industry Training",
    description:
      "Hands-on exposure to real-world IT operations, software development lifecycle, and industry best practices.",
  },
]

const metricsData = [
  { to: 3, suffix: "", label: "Projects completed", Icon: Rocket, accent: "jade" },
  { to: 12, suffix: "+", label: "Technologies", Icon: Code2, accent: "gold" },
  { to: 3, suffix: "", label: "Certifications", Icon: BadgeCheck, accent: "ice" },
  { text: "M.Sc.", label: "Data Analytics", Icon: GraduationCap, accent: "jade" },
]

/* Education + experience merged into one newest-first timeline */
const timelineData = [
  {
    kind: "education",
    title: educationData[0].degree,
    org: educationData[0].school,
    period: educationData[0].period,
    description: educationData[0].description,
    status: educationData[0].status,
    Icon: GraduationCap,
  },
  {
    kind: "experience",
    title: experienceData[2].title,
    org: experienceData[2].company,
    period: experienceData[2].period,
    description: experienceData[2].description,
    Icon: experienceData[2].Icon,
  },
  {
    kind: "education",
    title: educationData[1].degree,
    org: educationData[1].school,
    period: educationData[1].period,
    description: educationData[1].description,
    status: educationData[1].status,
    Icon: GraduationCap,
  },
  {
    kind: "experience",
    title: experienceData[0].title,
    org: experienceData[0].company,
    period: experienceData[0].period,
    description: experienceData[0].description,
    Icon: experienceData[0].Icon,
  },
  {
    kind: "experience",
    title: experienceData[1].title,
    org: experienceData[1].company,
    period: experienceData[1].period,
    description: experienceData[1].description,
    Icon: experienceData[1].Icon,
  },
]

const navItems = [
  { id: "work", label: "Projects", Icon: Rocket },
  { id: "skills", label: "Skills", Icon: Zap },
  { id: "journey", label: "Journey", Icon: Briefcase },
  { id: "credentials", label: "Credentials", Icon: Award },
  { id: "contact", label: "Contact", Icon: Mail },
]

/* ------------------------------------------------------------------ */
/*  SHARED CONSTANTS & HELPERS                                         */
/* ------------------------------------------------------------------ */

const ease = [0.22, 1, 0.36, 1]

const ACCENT = {
  jade: {
    text: "text-mint",
    chip: "bg-jade/10 text-mint ring-jade/30",
    icon: "bg-jade/10 text-mint ring-jade/25",
    bar: "bg-mint",
  },
  gold: {
    text: "text-gold",
    chip: "bg-gold/10 text-gold ring-gold/30",
    icon: "bg-gold/10 text-gold ring-gold/25",
    bar: "bg-gold",
  },
  ice: {
    text: "text-ice",
    chip: "bg-ice/10 text-ice ring-ice/30",
    icon: "bg-ice/10 text-ice ring-ice/25",
    bar: "bg-ice",
  },
}

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
}

const staggerItem = {
  hidden: { opacity: 0, y: 28, scale: 0.985 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease } },
}

const modalStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.18 } },
}

const modalItem = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
}

const inViewOnce = { once: true, amount: 0.2 }

const press = {
  whileHover: { y: -2 },
  whileTap: { scale: 0.96, y: 0 },
  transition: { type: "spring", stiffness: 420, damping: 24 },
}

function cn(...classes) {
  return classes.filter(Boolean).join(" ")
}

function proficiency(level) {
  if (level >= 88) return { label: "Advanced", pips: 3 }
  if (level >= 84) return { label: "Proficient", pips: 2 }
  return { label: "Working", pips: 1 }
}

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    try {
      const ta = document.createElement("textarea")
      ta.value = text
      ta.setAttribute("readonly", "")
      ta.style.position = "fixed"
      ta.style.opacity = "0"
      document.body.appendChild(ta)
      ta.select()
      const ok = document.execCommand("copy")
      document.body.removeChild(ta)
      return ok
    } catch {
      return false
    }
  }
}

/* ------------------------------------------------------------------ */
/*  BRAND / SOCIAL ICONS                                               */
/* ------------------------------------------------------------------ */

function GoogleIcon({ className = "h-7 w-7" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  )
}

function IBMIcon({ className = "h-7 w-7" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="1" y="1" width="7" height="7" rx="0.5" fill="#0F62FE" />
      <rect x="1" y="11" width="7" height="7" rx="0.5" fill="#0F62FE" />
      <rect x="16" y="1" width="7" height="7" rx="0.5" fill="#0F62FE" />
      <rect x="16" y="11" width="7" height="7" rx="0.5" fill="#0F62FE" />
      <rect x="10.5" y="3" width="3" height="18" rx="1" fill="#0F62FE" />
    </svg>
  )
}

function GithubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.523 2 12 2Z" />
    </svg>
  )
}

function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function BrandIcon({ brand, className }) {
  if (brand === "google") return <GoogleIcon className={className} />
  if (brand === "ibm") return <IBMIcon className={className} />
  return <Building2 className={className} aria-hidden="true" />
}

/* ------------------------------------------------------------------ */
/*  SKILL ICONS                                                        */
/*  Simplified inline marks drawn for this page (no external assets).  */
/*  Anything without a mark falls back to a lucide icon or monogram.   */
/* ------------------------------------------------------------------ */

const MARK_FONT = "Inter, ui-sans-serif, system-ui, sans-serif"

function ReactMark({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#61DAFB" strokeWidth="1.2" aria-hidden="true">
      <ellipse cx="12" cy="12" rx="10" ry="4.1" />
      <ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="1.8" fill="#61DAFB" stroke="none" />
    </svg>
  )
}

function FlutterMark({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M14 2.5 4.5 12l3 3L20 2.5Z" fill="#54C5F8" />
      <path d="M14 12.3 9.6 16.7l4.4 4.8h6l-4.9-4.8 4.9-4.4Z" fill="#0175C2" />
      <path d="m9.6 16.7 2.4-2.4 2.4 2.4-2.4 2.4Z" fill="#29B6F6" />
    </svg>
  )
}

function JavaScriptMark({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
      <text x="20.5" y="19" textAnchor="end" fontSize="9.5" fontWeight="800" fontFamily={MARK_FONT} fill="#111827">
        JS
      </text>
    </svg>
  )
}

function Html5Mark({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M3.6 2.5h16.8l-1.5 17.1L12 21.5l-6.9-1.9Z" fill="#E34F26" />
      <path d="M12 4.3v15.5l5.4-1.5 1.3-14Z" fill="#EF652A" />
      <text x="12" y="15.4" textAnchor="middle" fontSize="10" fontWeight="800" fontFamily={MARK_FONT} fill="#fff">
        5
      </text>
    </svg>
  )
}

function Css3Mark({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M3.6 2.5h16.8l-1.5 17.1L12 21.5l-6.9-1.9Z" fill="#1572B6" />
      <path d="M12 4.3v15.5l5.4-1.5 1.3-14Z" fill="#33A9DC" />
      <text x="12" y="15.4" textAnchor="middle" fontSize="10" fontWeight="800" fontFamily={MARK_FONT} fill="#fff">
        3
      </text>
    </svg>
  )
}

function TailwindMark({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#38BDF8"
        d="M12 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.665 10.618 15.026 12 18 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12 4.8zM6 12c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.665 17.818 9.026 19.2 12 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6 12z"
      />
    </svg>
  )
}

function PythonMark({ className }) {
  const snake = "M11.9 2.2c-3.6 0-3.4 1.6-3.4 1.6v1.7H12V6H6.9S4.4 5.7 4.4 9.6s2.2 3.8 2.2 3.8h1.3v-1.8s-.1-2.2 2.1-2.2h3.6s2.1 0 2.1-2V4.2S16 2.2 11.9 2.2Z"
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d={snake} fill="#4B8BBE" />
      <circle cx="9.7" cy="4" r=".75" fill="#0d121c" />
      <g transform="rotate(180 12 12)">
        <path d={snake} fill="#FFD43B" />
        <circle cx="9.7" cy="4" r=".75" fill="#0d121c" />
      </g>
    </svg>
  )
}

function DjangoMark({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="3" y="2.5" width="18" height="19" rx="4.5" fill="#092E20" stroke="#44B78B" strokeOpacity="0.55" />
      <text x="12" y="15.6" textAnchor="middle" fontSize="9.5" fontWeight="800" fontFamily={MARK_FONT} fill="#44B78B">
        dj
      </text>
    </svg>
  )
}

function PhpMark({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <ellipse cx="12" cy="12" rx="11" ry="6.6" fill="#777BB4" />
      <text x="12" y="14.6" textAnchor="middle" fontSize="7.4" fontWeight="800" fontStyle="italic" fontFamily={MARK_FONT} fill="#fff">
        php
      </text>
    </svg>
  )
}

function NodeMark({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 2.2 20.4 7v10L12 21.8 3.6 17V7Z" fill="#5FA04E" />
      <text x="12" y="15.2" textAnchor="middle" fontSize="9.5" fontWeight="800" fontFamily={MARK_FONT} fill="#0d121c">
        N
      </text>
    </svg>
  )
}

function OllamaMark({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <g fill="none" stroke="#E7ECF3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7.5 9.2V4.8c0-1 .6-1.6 1.3-1.6s1.3.6 1.3 1.6V7" />
        <path d="M16.5 9.2V4.8c0-1-.6-1.6-1.3-1.6s-1.3.6-1.3 1.6V7" />
        <path d="M6 12.4c0-3 2.6-5.2 6-5.2s6 2.2 6 5.2v3.1c0 3-2.6 5.3-6 5.3s-6-2.3-6-5.3Z" />
        <ellipse cx="12" cy="16.1" rx="2.1" ry="1.4" />
      </g>
      <circle cx="9.4" cy="12.1" r="1" fill="#E7ECF3" />
      <circle cx="14.6" cy="12.1" r="1" fill="#E7ECF3" />
    </svg>
  )
}

function MonogramMark({ name, className }) {
  const letters = name
    .split(/[\s.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase()
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <text x="12" y="16" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily={MARK_FONT} fill="currentColor">
        {letters}
      </text>
    </svg>
  )
}

const SKILL_ICONS = {
  Flutter: { Mark: FlutterMark },
  React: { Mark: ReactMark },
  JavaScript: { Mark: JavaScriptMark },
  Dart: { Lucide: Target, color: "#2BB7F6" },
  HTML5: { Mark: Html5Mark },
  CSS3: { Mark: Css3Mark },
  "Tailwind CSS": { Mark: TailwindMark },
  Django: { Mark: DjangoMark },
  Python: { Mark: PythonMark },
  PHP: { Mark: PhpMark },
  "Node.js": { Mark: NodeMark },
  MySQL: { Lucide: Database, color: "#3AA7C7" },
  "REST APIs": { Lucide: Webhook, color: "#34d399" },
  Git: { Lucide: GitBranch, color: "#F05032" },
  "Ollama AI": { Mark: OllamaMark },
  "LLM Integration": { Lucide: Brain, color: "#38bdf8" },
  "Chatbot Development": { Lucide: Bot, color: "#34d399" },
  "AI-powered Solutions": { Lucide: Sparkles, color: "#f59e0b" },
}

function SkillIcon({ name }) {
  const entry = SKILL_ICONS[name]
  if (!entry) return <MonogramMark name={name} className="h-6 w-6 text-mist" />
  if (entry.Mark) return <entry.Mark className="h-6 w-6" />
  const Lucide = entry.Lucide
  return <Lucide className="h-5 w-5" style={{ color: entry.color }} strokeWidth={1.9} aria-hidden="true" />
}

/* ------------------------------------------------------------------ */
/*  PRIMITIVES                                                         */
/* ------------------------------------------------------------------ */

/* Card with a cursor-following glow. Writes CSS variables directly,
   so moving the pointer never triggers a React re-render. */
function SpotlightCard({ as: Tag = "div", className, children, ...rest }) {
  const onPointerMove = useCallback((e) => {
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`)
    el.style.setProperty("--my", `${e.clientY - rect.top}px`)
  }, [])

  return (
    <Tag onPointerMove={onPointerMove} className={cn("spot glass rounded-3xl", className)} {...rest}>
      {children}
    </Tag>
  )
}

function Reveal({ children, className, delay = 0, y = 24 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inViewOnce}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

/* Section title: scroll-linked drift + fade on the wrapper, masked line
   reveal on the heading. Opacity never drops far enough to hurt legibility. */
function SectionHeader({ title, description, className }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [26, -26])
  const opacity = useTransform(scrollYProgress, [0, 0.16, 0.78, 1], reduce ? [1, 1, 1, 1] : [0.35, 1, 1, 0.55])

  return (
    <motion.div ref={ref} style={{ y, opacity }} className={cn("max-w-2xl", className)}>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-ink text-balance sm:text-4xl lg:text-5xl">
        <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
          <motion.span
            className="block"
            initial={{ y: "110%" }}
            whileInView={{ y: 0 }}
            viewport={inViewOnce}
            transition={{ duration: 0.85, ease }}
          >
            {title}
          </motion.span>
        </span>
      </h2>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={inViewOnce}
        transition={{ duration: 0.7, delay: 0.15, ease }}
        className="mt-4 text-base text-mist text-pretty sm:text-lg"
      >
        {description}
      </motion.p>
    </motion.div>
  )
}

/* Soft colour wash that drifts at its own speed behind a section.
   The ref sits on a static wrapper so the transform never feeds back
   into the scroll measurement. Parent section must be `relative isolate`. */
function ParallaxGlow({ className, color, from = -80, to = 80 }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [from, to])

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <motion.div
        style={{ y, background: `radial-gradient(closest-side, ${color}, transparent)` }}
        className={cn("absolute rounded-full", className)}
      />
    </div>
  )
}

function TechBadge({ children }) {
  return (
    <span className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-xs text-mist ring-1 ring-white/10">
      {children}
    </span>
  )
}

function Counter({ to, suffix = "" }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const value = useMotionValue(reduce ? to : 0)
  const text = useTransform(value, (v) => `${Math.round(v)}${suffix}`)

  useEffect(() => {
    if (!inView || reduce) return
    const controls = animate(value, to, { duration: 1.6, ease })
    return () => controls.stop()
  }, [inView, reduce, value, to])

  return <motion.span ref={ref}>{text}</motion.span>
}

/* ------------------------------------------------------------------ */
/*  NAVIGATION + SCROLL PROGRESS                                       */
/* ------------------------------------------------------------------ */

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 })
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-jade via-mint to-gold"
    />
  )
}

function Navigation() {
  const [active, setActive] = useState("home")
  const reduce = useReducedMotion()

  useEffect(() => {
    const ids = ["home", ...navItems.map((n) => n.id)]
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: "-40% 0px -55% 0px" },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-3">
      <motion.nav
        aria-label="Primary"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.2, ease }}
        className="glass-strong pointer-events-auto flex items-center gap-1 rounded-full p-1.5"
      >
        <motion.button
          type="button"
          onClick={() => scrollTo("home")}
          aria-label="Back to top"
          {...press}
          className="mr-1 flex h-10 w-10 items-center justify-center rounded-full bg-mint font-display text-sm font-bold text-obsidian"
        >
          AA
        </motion.button>

        {navItems.map(({ id, label, Icon }) => {
          const isActive = active === id
          return (
            <motion.button
              key={id}
              type="button"
              onClick={() => scrollTo(id)}
              aria-label={label}
              aria-current={isActive ? "location" : undefined}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className={cn(
                "relative flex items-center gap-2 rounded-full px-3 py-2.5 text-sm font-medium transition-colors sm:px-4",
                isActive ? "text-ink" : "text-mist hover:text-ink",
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-white/10 ring-1 ring-white/10"
                  transition={{ type: "spring", stiffness: 480, damping: 36 }}
                />
              )}
              <Icon className={cn("relative z-10 h-4 w-4", isActive && "text-mint")} aria-hidden="true" />
              <span className="relative z-10 hidden md:inline">{label}</span>
            </motion.button>
          )
        })}
      </motion.nav>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  HERO                                                               */
/* ------------------------------------------------------------------ */

function useRoleCycle(roles, paused) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % roles.length), 2800)
    return () => clearInterval(timer)
  }, [roles.length, paused])
  return roles[index]
}

function Hero({ onCopy, copied }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const [imgOk, setImgOk] = useState(true)
  const role = useRoleCycle(profile.roles, reduce)

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const photoY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 70])
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.94])
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -46])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, reduce ? 1 : 0.3])
  const backdropY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 110])

  const onPointerMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty("--hx", `${e.clientX - rect.left}px`)
    el.style.setProperty("--hy", `${e.clientY - rect.top}px`)
  }

  const words = profile.name.split(" ")
  const nameLines = [words.slice(0, 2).join(" "), words.slice(2).join(" ")]

  return (
    <section
      id="home"
      ref={ref}
      onPointerMove={onPointerMove}
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28"
    >
      {/* Backdrop: mesh + grid drift slower than content; pointer spotlight stays pinned */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <motion.div style={{ y: backdropY }} className="absolute -inset-y-16 inset-x-0">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(60rem 40rem at 8% 0%, rgb(16 185 129 / 16%), transparent 60%), radial-gradient(50rem 36rem at 100% 100%, rgb(245 158 11 / 10%), transparent 60%)",
            }}
          />
          <div className="bg-grid absolute inset-0" />
        </motion.div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(520px circle at var(--hx, 72%) var(--hy, 28%), rgb(52 211 153 / 11%), transparent 60%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-obsidian to-transparent" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        {/* Copy */}
        <motion.div style={{ y: copyY, opacity: copyOpacity }}>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease }}
            className="inline-flex items-center gap-2.5 rounded-full bg-jade/10 py-1.5 pl-3 pr-4 text-sm text-mint ring-1 ring-jade/30"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
            </span>
            {profile.availability}
          </motion.div>

          <h1 className="mt-7 font-display text-[clamp(3rem,9vw,6.25rem)] font-bold leading-[0.95] tracking-tight text-ink">
            {nameLines.map((line, i) => (
              <span key={line} className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                <motion.span
                  className={cn("block", i === 1 && "text-mist")}
                  initial={{ y: "108%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.2 + i * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <div className="mt-6 h-9 overflow-hidden font-display text-xl text-mist sm:text-2xl" aria-live="off">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={role}
                initial={{ y: 28, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -28, opacity: 0 }}
                transition={{ duration: 0.38, ease }}
                className="text-mint"
              >
                {role}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7, ease }}
            className="mt-5 max-w-xl text-base leading-relaxed text-mist text-pretty sm:text-lg"
          >
            {profile.bio}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85, ease }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <motion.button
              type="button"
              onClick={onCopy}
              {...press}
              className="inline-flex items-center gap-2.5 rounded-full bg-mint px-6 py-3.5 text-sm font-semibold text-obsidian shadow-[0_10px_30px_-10px_rgb(52_211_153/70%)]"
            >
              {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
              {copied ? "Email copied" : "Copy email"}
            </motion.button>

            <motion.a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              {...press}
              className="glass inline-flex items-center gap-2.5 rounded-full px-5 py-3.5 text-sm font-medium text-ink hover:bg-white/[0.07]"
            >
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
            </motion.a>

            <motion.a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer noopener"
              {...press}
              className="glass inline-flex items-center gap-2.5 rounded-full px-5 py-3.5 text-sm font-medium text-ink hover:bg-white/[0.07]"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Portrait */}
        <motion.div style={{ y: photoY, scale: photoScale }} className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <motion.div
            initial={reduce ? false : { clipPath: "inset(0 0 100% 0 round 28px)" }}
            animate={{ clipPath: "inset(0 0 0% 0 round 28px)" }}
            transition={{ duration: 1.1, delay: 0.3, ease }}
            className="glass relative aspect-[4/5] overflow-hidden rounded-[28px]"
          >
            {imgOk ? (
              <img
                src={`${import.meta.env.BASE_URL}${profile.avatar}`}
                alt={`Portrait of ${profile.name}`}
                className="h-full w-full object-cover"
                decoding="async"
                onError={() => setImgOk(false)}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-jade/20 via-midnight to-gold/10">
                <span className="font-display text-7xl font-bold text-ink/80">AA</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/10 to-transparent" />

            <div className="absolute inset-x-4 bottom-4 flex flex-col gap-2">
              <div className="glass-strong inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-2 text-sm text-ink">
                <MapPin className="h-4 w-4 text-mint" aria-hidden="true" />
                {profile.location}
              </div>
              <div className="glass-strong inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-2 text-sm text-ink">
                <GraduationCap className="h-4 w-4 text-gold" aria-hidden="true" />
                {educationData[0].degree}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  METRICS                                                            */
/* ------------------------------------------------------------------ */

function Metrics() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={inViewOnce}
      className="grid grid-cols-2 gap-3 lg:grid-cols-[1.2fr_1fr_1fr_1.2fr]"
    >
      {metricsData.map(({ to, suffix, text, label, Icon, accent }) => (
        <SpotlightCard
          key={label}
          as={motion.div}
          variants={staggerItem}
          whileHover={{ y: -3 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="p-6"
        >
          <span className={cn("flex h-10 w-10 items-center justify-center rounded-xl ring-1", ACCENT[accent].icon)}>
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="mt-6 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            {text ?? <Counter to={to} suffix={suffix} />}
          </p>
          <p className="mt-1 text-sm text-mist">{label}</p>
        </SpotlightCard>
      ))}
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/*  PROJECTS                                                           */
/* ------------------------------------------------------------------ */

function RCSSPreview() {
  const rows = [
    { label: "Grievance submitted", state: "done" },
    { label: "Under review", state: "active" },
    { label: "Resolved", state: "todo" },
  ]
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-jade/15 via-midnight to-obsidian">
      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-60" />
      <div className="relative mx-auto flex h-full max-w-sm flex-col justify-center gap-3 p-6">
        <div className="flex flex-wrap gap-2">
          {["Student", "Faculty", "Admin"].map((r) => (
            <span key={r} className="rounded-full bg-jade/10 px-2.5 py-1 font-mono text-xs text-mint ring-1 ring-jade/25">
              {r}
            </span>
          ))}
        </div>
        {rows.map((row) => (
          <div
            key={row.label}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3.5 py-3 ring-1",
              row.state === "todo" ? "bg-white/[0.02] ring-white/5" : "bg-white/[0.05] ring-white/10",
            )}
          >
            <span
              className={cn(
                "flex h-6 w-6 items-center justify-center rounded-full",
                row.state === "done" && "bg-mint text-obsidian",
                row.state === "active" && "bg-gold/20 text-gold ring-1 ring-gold/40",
                row.state === "todo" && "ring-1 ring-white/15",
              )}
            >
              {row.state === "done" && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
              {row.state === "active" && <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />}
            </span>
            <span className={cn("text-sm", row.state === "todo" ? "text-mist" : "text-ink")}>{row.label}</span>
          </div>
        ))}
        <div className="flex items-center gap-2 font-mono text-xs text-mist">
          <Mail className="h-3.5 w-3.5 text-mint" aria-hidden="true" />
          OTP recovery · email alerts
        </div>
      </div>
    </div>
  )
}

function EcoPreview() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-gold/15 via-midnight to-obsidian">
      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-60" />
      <svg viewBox="0 0 320 180" className="relative h-full w-full" role="img" aria-label="Pickup route from schedule to collect to recycle">
        <path
          d="M28 138 C 88 138, 92 62, 160 70 S 252 142, 296 52"
          fill="none"
          className="stroke-gold/70"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="6 6"
          style={{ animation: "dash-flow 2.4s linear infinite" }}
        />
        {[
          { x: 28, y: 138, label: "Schedule", anchor: "start" },
          { x: 160, y: 70, label: "Collect", anchor: "middle" },
          { x: 296, y: 52, label: "Recycle", anchor: "end" },
        ].map((n) => (
          <g key={n.label}>
            <circle cx={n.x} cy={n.y} r="9" className="fill-midnight stroke-gold" strokeWidth="2.5" />
            <circle cx={n.x} cy={n.y} r="3" className="fill-gold" />
            <text
              x={n.x}
              y={n.y + (n.label === "Collect" ? -18 : 26)}
              textAnchor={n.anchor}
              className="fill-mist"
              style={{ fontFamily: "var(--font-mono)", fontSize: 10 }}
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}

function ITActPreview() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-ice/15 via-midnight to-obsidian">
      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-60" />
      <div className="relative mx-auto flex h-full max-w-xs flex-col justify-center gap-2.5 p-5">
        <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-white/10 px-3.5 py-2.5 text-sm text-ink">
          Ask about the IT Act
        </div>
        <div className="flex max-w-[88%] items-start gap-2.5 rounded-2xl rounded-bl-md bg-ice/10 px-3.5 py-2.5 ring-1 ring-ice/25">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-ice" aria-hidden="true" />
          <span className="flex items-center gap-1 pt-1.5" aria-hidden="true">
            {[0, 1, 2].map((d) => (
              <span
                key={d}
                className="h-1.5 w-1.5 animate-pulse rounded-full bg-ice"
                style={{ animationDelay: `${d * 160}ms` }}
              />
            ))}
          </span>
        </div>
        <span className="font-mono text-xs text-mist">Runs locally via Ollama</span>
      </div>
    </div>
  )
}

function ProjectPreview({ id }) {
  if (id === "rcss-grievance") return <RCSSPreview />
  if (id === "clean-eco") return <EcoPreview />
  return <ITActPreview />
}

function ProjectCard({ project, featured, onOpen }) {
  const a = ACCENT[project.accent]
  const reduce = useReducedMotion()
  const previewRef = useRef(null)

  /* The preview window stays put while the artwork inside drifts a few pixels.
     Translate only (no scale), so the text inside stays sharp. */
  const { scrollYProgress } = useScroll({ target: previewRef, offset: ["start end", "end start"] })
  const previewY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-18, 18])

  return (
    <SpotlightCard
      as={motion.article}
      variants={staggerItem}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      onClick={() => onOpen(project)}
      className={cn("group flex cursor-pointer flex-col overflow-hidden", featured ? "lg:col-span-3 lg:row-span-2" : "lg:col-span-2")}
    >
      <div
        ref={previewRef}
        className={cn("relative overflow-hidden border-b border-white/5", featured ? "min-h-[15rem] flex-1" : "h-44")}
      >
        <motion.div style={{ y: previewY }} className="absolute -inset-y-5 inset-x-0">
          <ProjectPreview id={project.id} />
        </motion.div>
      </div>

      <div className="p-6 sm:p-7">
        <div className="flex items-start gap-4">
          <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105", a.icon)}>
            <project.Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className={cn("font-display font-semibold tracking-tight text-ink", featured ? "text-2xl sm:text-3xl" : "text-xl")}>
              {project.title}
            </h3>
            <p className={cn("mt-1 text-sm", a.text)}>{project.subtitle}</p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-mist">{project.summary}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <TechBadge key={t}>{t}</TechBadge>
          ))}
        </div>

        <button
          type="button"
          aria-label={`Open case study: ${project.title}`}
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors group-hover:text-mint"
        >
          Open case study
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </button>
      </div>
    </SpotlightCard>
  )
}

function CaseStudyModal({ project, onClose }) {
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!project) return
    const opener = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()

    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose()
        return
      }
      if (e.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
        if (!focusable.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener("keydown", onKey)

    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = prevOverflow
      if (opener instanceof HTMLElement) opener.focus()
    }
  }, [project, onClose])

  const meta = project ? experienceData.find((e) => e.title.startsWith(project.title)) : null
  const a = project ? ACCENT[project.accent] : null

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-obsidian/80 p-0 backdrop-blur-md sm:items-center sm:p-6"
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            initial={{ opacity: 0, y: 56, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 260, damping: 28, mass: 0.9 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-strong relative max-h-[92svh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-t-3xl sm:rounded-3xl"
          >
            <motion.button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              whileHover={{ rotate: 90 }}
              whileTap={{ scale: 0.88 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-obsidian/70 text-ink ring-1 ring-white/15 transition-colors hover:bg-obsidian"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </motion.button>

            <motion.div
              initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }}
              animate={{ clipPath: "inset(0 0 0% 0)" }}
              transition={{ duration: 0.7, delay: 0.08, ease }}
              className="h-56 overflow-hidden border-b border-white/5"
            >
              <ProjectPreview id={project.id} />
            </motion.div>

            <motion.div variants={modalStagger} initial="hidden" animate="show" className="p-6 sm:p-8">
              <motion.h3
                variants={modalItem}
                id="case-study-title"
                className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
              >
                {project.title}
              </motion.h3>
              <motion.p variants={modalItem} className={cn("mt-1 text-sm", a.text)}>
                {project.subtitle}
              </motion.p>

              {meta && (
                <motion.p variants={modalItem} className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-mist">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {meta.company}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {meta.period}
                  </span>
                </motion.p>
              )}

              <motion.p variants={modalItem} className="mt-5 text-base leading-relaxed text-ink/90">
                {project.summary}
              </motion.p>

              <motion.h4 variants={modalItem} className="mt-8 font-display text-lg font-semibold text-ink">
                What I built
              </motion.h4>
              <motion.ul variants={modalStagger} className="mt-3 space-y-3">
                {project.details.map((d) => (
                  <motion.li key={d} variants={modalItem} className="flex gap-3 text-sm leading-relaxed text-mist">
                    <CheckCircle2 className={cn("mt-0.5 h-4 w-4 shrink-0", a.text)} aria-hidden="true" />
                    <span>{d}</span>
                  </motion.li>
                ))}
              </motion.ul>

              <motion.h4 variants={modalItem} className="mt-8 font-display text-lg font-semibold text-ink">
                Stack
              </motion.h4>
              <motion.div variants={modalItem} className="mt-3 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <TechBadge key={t}>{t}</TechBadge>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

function Projects() {
  const [activeProject, setActiveProject] = useState(null)
  const closeModal = useCallback(() => setActiveProject(null), [])

  return (
    <section id="work" className="relative isolate py-24 lg:py-32">
      <ParallaxGlow
        color="rgb(16 185 129 / 11%)"
        className="-right-56 top-24 h-[34rem] w-[34rem]"
      />

      <SectionHeader
        title="Selected projects"
        description="Three builds across web, mobile and applied AI. Open any card for the case study."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={inViewOnce}
        className="mt-12 grid gap-5 lg:grid-cols-5"
      >
        {projectsData.map((p, i) => (
          <ProjectCard key={p.id} project={p} featured={i === 0} onOpen={setActiveProject} />
        ))}
      </motion.div>

      <CaseStudyModal project={activeProject} onClose={closeModal} />
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  SKILLS — AUTO-SCROLLING MARQUEE                                    */
/* ------------------------------------------------------------------ */

const totalSkills = skillsData.reduce((n, c) => n + c.skills.length, 0)

const skillTabs = [
  { id: "all", label: "All skills", count: totalSkills, Icon: Layers, accent: "jade" },
  ...skillsData.map((c, i) => ({
    id: String(i),
    label: c.category,
    count: c.skills.length,
    Icon: c.Icon,
    accent: c.accent,
  })),
]

function SkillPill({ skill, accent, hidden = false }) {
  const p = proficiency(skill.level)
  const a = ACCENT[accent]
  return (
    <li
      aria-hidden={hidden || undefined}
      className="skill-pill glass flex shrink-0 items-center gap-3 rounded-2xl py-2.5 pl-2.5 pr-5"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] ring-1 ring-white/10">
        <SkillIcon name={skill.name} />
      </span>
      <span className="flex flex-col">
        <span className="whitespace-nowrap font-medium leading-tight text-ink">{skill.name}</span>
        <span className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] leading-none text-mist">
          <span className="flex gap-0.5" aria-hidden="true">
            {[0, 1, 2].map((n) => (
              <span key={n} className={cn("h-1.5 w-2 rounded-full", n < p.pips ? a.bar : "bg-white/10")} />
            ))}
          </span>
          {p.label}
        </span>
      </span>
    </li>
  )
}

/*
  One marquee track. Motion is driven by a single motion value written
  every frame (transform only, no React state), with a spring-smoothed speed
  factor so hover / focus / pause ease the track to a stop and back.

  Seamless loop: the pill set is rendered twice, back to back, and the track
  wraps by exactly one measured set width, so there is no jump at the seam.
  Each set carries trailing padding equal to the gap, keeping both halves identical.
*/
function MarqueeRow({ skills, accent, dir = 1, speed = 36, paused, reduce, label }) {
  const rowRef = useRef(null)
  const setRef = useRef(null)
  const x = useMotionValue(0)
  const factor = useSpring(1, { stiffness: 70, damping: 18, mass: 0.6 })
  const widthRef = useRef(0)
  const holdRef = useRef(false)
  const inView = useInView(rowRef, { margin: "120px 0px" })

  const sync = useCallback(() => {
    factor.set(holdRef.current || paused ? 0 : 1)
  }, [factor, paused])

  useEffect(() => {
    sync()
  }, [sync])

  /* Repeat the pills until one set is comfortably wider than the panel */
  const loop = useMemo(() => {
    const reps = Math.max(1, Math.ceil(9 / skills.length))
    return Array.from({ length: reps }, () => skills).flat()
  }, [skills])

  useEffect(() => {
    if (reduce || !setRef.current) return
    const el = setRef.current
    const measure = () => {
      const w = el.getBoundingClientRect().width
      if (!w) return
      const first = widthRef.current === 0
      widthRef.current = w
      if (first) x.set(dir === 1 ? 0 : -w)
      else x.set(Math.min(0, Math.max(-w, x.get())))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [reduce, dir, x, loop])

  useAnimationFrame((_, delta) => {
    const w = widthRef.current
    if (reduce || !w || !inView) return
    const f = factor.get()
    if (f < 0.002) return
    const step = (speed * f * Math.min(delta, 64)) / 1000
    let next = x.get() - dir * step
    if (next <= -w) next += w
    else if (next > 0) next -= w
    x.set(next)
  })

  /* Reduced motion: no animation at all, just a wrapped static list */
  if (reduce) {
    return (
      <ul role="list" aria-label={label} className="flex flex-wrap gap-3 px-5 sm:px-7">
        {skills.map((s) => (
          <SkillPill key={s.name} skill={s} accent={accent} />
        ))}
      </ul>
    )
  }

  const hold = (value) => {
    holdRef.current = value
    sync()
  }

  return (
    <div
      ref={rowRef}
      role="group"
      aria-label={`${label}, scrolling list`}
      tabIndex={0}
      onPointerEnter={(e) => e.pointerType === "mouse" && hold(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && hold(false)}
      onPointerDown={(e) => e.pointerType !== "mouse" && hold(true)}
      onPointerUp={(e) => e.pointerType !== "mouse" && hold(false)}
      onPointerCancel={() => hold(false)}
      onFocus={() => hold(true)}
      onBlur={() => hold(false)}
      className="marquee-mask relative overflow-hidden py-2"
    >
      <motion.div style={{ x }} className="flex w-max will-change-transform">
        <ul ref={setRef} role="list" aria-label={label} className="flex shrink-0 gap-3 pr-3">
          {loop.map((s, i) => (
            <SkillPill key={`${s.name}-${i}`} skill={s} accent={accent} hidden={i >= skills.length} />
          ))}
        </ul>
        <ul role="list" aria-hidden="true" className="flex shrink-0 gap-3 pr-3">
          {loop.map((s, i) => (
            <SkillPill key={`${s.name}-dup-${i}`} skill={s} accent={accent} hidden />
          ))}
        </ul>
      </motion.div>
    </div>
  )
}

function Skills() {
  const reduce = useReducedMotion()
  const [filter, setFilter] = useState("all")
  const [paused, setPaused] = useState(false)

  /* "All" shows one row per category, alternating direction.
     A single category is split across two rows that run opposite ways. */
  const rows = useMemo(() => {
    if (filter === "all") {
      return skillsData.map((c, i) => ({
        key: c.category,
        title: c.category,
        Icon: c.Icon,
        accent: c.accent,
        skills: c.skills,
        dir: i % 2 === 0 ? 1 : -1,
        speed: [34, 40, 30][i] ?? 34,
      }))
    }
    const c = skillsData[Number(filter)]
    return [0, 1].map((r) => ({
      key: `${c.category}-${r}`,
      title: c.category,
      Icon: c.Icon,
      accent: c.accent,
      skills: c.skills.filter((_, i) => i % 2 === r),
      dir: r === 0 ? 1 : -1,
      speed: r === 0 ? 36 : 42,
    }))
  }, [filter])

  const onTabKeyDown = (e) => {
    const index = skillTabs.findIndex((t) => t.id === filter)
    const last = skillTabs.length - 1
    let next = null
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = index === last ? 0 : index + 1
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = index === 0 ? last : index - 1
    if (e.key === "Home") next = 0
    if (e.key === "End") next = last
    if (next === null) return
    e.preventDefault()
    setFilter(skillTabs[next].id)
    document.getElementById(`skill-tab-${skillTabs[next].id}`)?.focus()
  }

  return (
    <section id="skills" className="relative isolate py-24 lg:py-32">
      <ParallaxGlow
        color="rgb(245 158 11 / 8%)"
        className="-left-56 top-40 h-[32rem] w-[32rem]"
        from={-60}
        to={100}
      />

      <SectionHeader
        title="Technical capabilities"
        description="The tools I work with across mobile, backend and AI, grouped by area."
      />

      <Reveal className="mt-12">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Skill categories"
            onKeyDown={onTabKeyDown}
            className="hide-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
          >
            {skillTabs.map((t) => {
              const selected = t.id === filter
              return (
                <button
                  key={t.id}
                  id={`skill-tab-${t.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="skills-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setFilter(t.id)}
                  className={cn(
                    "relative flex shrink-0 items-center gap-2.5 rounded-full py-2 pl-2 pr-4 text-sm font-medium transition-colors",
                    selected ? "text-ink" : "text-mist hover:text-ink",
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="skill-tab-bg"
                      className="absolute inset-0 rounded-full bg-white/[0.08] ring-1 ring-white/15"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className={cn("relative flex h-7 w-7 items-center justify-center rounded-full ring-1", ACCENT[t.accent].icon)}>
                    <t.Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="relative whitespace-nowrap">{t.label}</span>
                  <span className="relative font-mono text-xs text-mist">{t.count}</span>
                </button>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <div className="flex items-center gap-4 font-mono text-xs text-mist" aria-hidden="true">
              {[3, 2, 1].map((n) => (
                <span key={n} className="inline-flex items-center gap-1.5">
                  <span className="flex gap-0.5">
                    {[0, 1, 2].map((p) => (
                      <span key={p} className={cn("h-1.5 w-2 rounded-full", p < n ? ACCENT.jade.bar : "bg-white/10")} />
                    ))}
                  </span>
                  {n === 3 ? "Advanced" : n === 2 ? "Proficient" : "Working"}
                </span>
              ))}
            </div>

            {!reduce && (
              <motion.button
                type="button"
                onClick={() => setPaused((p) => !p)}
                {...press}
                className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-ink hover:bg-white/[0.07]"
              >
                {paused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
                {paused ? "Resume scrolling" : "Pause scrolling"}
              </motion.button>
            )}
          </div>
        </div>

        <div
          id="skills-panel"
          role="tabpanel"
          aria-labelledby={`skill-tab-${filter}`}
          className="glass mt-5 overflow-hidden rounded-3xl py-6 sm:py-8"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease }}
              className="space-y-6"
            >
              {rows.map((row) => (
                <div key={row.key}>
                  {filter === "all" && (
                    <div className="mb-2 flex items-center gap-2.5 px-5 sm:px-7">
                      <span className={cn("flex h-6 w-6 items-center justify-center rounded-lg ring-1", ACCENT[row.accent].icon)}>
                        <row.Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-sm font-semibold text-ink">{row.title}</h3>
                    </div>
                  )}
                  <MarqueeRow
                    skills={row.skills}
                    accent={row.accent}
                    dir={row.dir}
                    speed={row.speed}
                    paused={paused}
                    reduce={reduce}
                    label={row.title}
                  />
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  JOURNEY (EXPERIENCE + EDUCATION TIMELINE)                          */
/* ------------------------------------------------------------------ */

function TimelineItem({ item }) {
  const ref = useRef(null)
  /* Marker lights up once the card crosses the middle of the viewport,
     in step with the progress line filling down the rail. */
  const reached = useInView(ref, { once: true, margin: "0px 0px -45% 0px" })
  const isEdu = item.kind === "education"

  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, x: 28 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={inViewOnce}
      transition={{ duration: 0.7, ease }}
      className="relative"
    >
      <motion.span
        animate={{ scale: reached ? 1 : 0.84 }}
        transition={{ type: "spring", stiffness: 380, damping: 22 }}
        className={cn(
          "absolute -left-10 top-5 flex h-8 w-8 items-center justify-center rounded-full bg-midnight ring-1 transition-colors duration-500 sm:-left-14 sm:h-10 sm:w-10",
          reached ? (isEdu ? "text-mint ring-jade/60" : "text-gold ring-gold/60") : "text-mist ring-white/15",
        )}
      >
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0, scale: 1 }}
          animate={reached ? { opacity: [0.9, 0], scale: [1, 1.8] } : { opacity: 0, scale: 1 }}
          transition={{ duration: 1, ease }}
          className={cn("absolute inset-0 rounded-full ring-2", isEdu ? "ring-mint/50" : "ring-gold/50")}
        />
        <item.Icon className="relative h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
      </motion.span>

      <SpotlightCard className="p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "rounded-full px-2.5 py-1 font-mono text-xs ring-1",
              isEdu ? ACCENT.jade.chip : ACCENT.gold.chip,
            )}
          >
            {isEdu ? "Education" : "Experience"}
          </span>
          {item.status && (
            <span className="rounded-full bg-white/5 px-2.5 py-1 font-mono text-xs capitalize text-mist ring-1 ring-white/10">
              {item.status}
            </span>
          )}
          <span className="ml-auto font-mono text-xs text-mist">{item.period}</span>
        </div>
        <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink sm:text-xl">{item.title}</h3>
        <p className="mt-1 text-sm text-mint">{item.org}</p>
        <p className="mt-3 text-sm leading-relaxed text-mist">{item.description}</p>
      </SpotlightCard>
    </motion.li>
  )
}

function Journey() {
  const trackRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 75%", "end 55%"] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 })

  return (
    <section id="journey" className="relative isolate py-24 lg:py-32">
      <ParallaxGlow
        color="rgb(56 189 248 / 7%)"
        className="-right-48 top-1/3 h-[30rem] w-[30rem]"
        from={-90}
        to={90}
      />

      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader
            title="Experience & education"
            description="Study and project work in one timeline, newest first."
          />
        </div>

        <div ref={trackRef} className="relative pl-10 sm:pl-14">
          <div aria-hidden="true" className="absolute bottom-2 left-4 top-2 w-px bg-white/10 sm:left-5" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY }}
            className="absolute bottom-2 left-4 top-2 w-px origin-top bg-gradient-to-b from-mint via-jade to-gold sm:left-5"
          />

          <ol className="space-y-6">
            {timelineData.map((item) => (
              <TimelineItem key={item.title} item={item} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  CREDENTIALS                                                        */
/* ------------------------------------------------------------------ */

function Credentials() {
  return (
    <section id="credentials" className="py-24 lg:py-32">
      <SectionHeader title="Credentials" description="Certifications and industry exposure." />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={inViewOnce}
        className="mt-12 grid gap-5 md:grid-cols-3"
      >
        {certificationsData.map((c) => (
          <SpotlightCard
            key={c.title}
            as={motion.article}
            variants={staggerItem}
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="group flex flex-col p-7"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.06] text-gold ring-1 ring-white/10 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
              <BrandIcon brand={c.brand} className="h-7 w-7" />
            </span>
            <p className="mt-6 text-sm text-mint">{c.issuer}</p>
            <h3 className="mt-1 font-display text-xl font-semibold leading-snug text-ink">{c.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{c.description}</p>
            <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4 font-mono text-xs text-mist">
              <span className="inline-flex items-center gap-1.5">
                <BadgeCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                {c.credential}
              </span>
              <span>{c.date}</span>
            </div>
          </SpotlightCard>
        ))}
      </motion.div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  CONTACT (WEB3FORMS)                                                */
/* ------------------------------------------------------------------ */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateForm(v) {
  const errors = {}
  if (!v.name.trim()) errors.name = "Enter your name."
  if (!v.email.trim()) errors.email = "Enter your email address."
  else if (!EMAIL_PATTERN.test(v.email.trim())) errors.email = "Enter a valid email address, like name@example.com."
  if (v.message.trim().length < 10) errors.message = "Write at least 10 characters so I have some context."
  return errors
}

const fieldClass =
  "w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-ink outline-none transition placeholder:text-mist/60 focus-visible:outline-none focus:ring-4"

function Field({ id, label, optional, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-center justify-between text-sm font-medium text-ink">
        {label}
        {optional && <span className="font-mono text-xs font-normal text-mist">Optional</span>}
      </label>
      {children}
      <div id={`${id}-error`} className="min-h-[1.25rem]">
        <AnimatePresence initial={false}>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function Contact({ onCopy, copied }) {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" })
  const [touched, setTouched] = useState({})
  const [formStatus, setFormStatus] = useState("idle") // idle | sending | sent | error
  const resetTimer = useRef(null)

  useEffect(() => () => clearTimeout(resetTimer.current), [])

  const errors = validateForm(formData)
  const showError = (name) => (touched[name] ? errors[name] : undefined)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
  }

  const scheduleReset = () => {
    clearTimeout(resetTimer.current)
    resetTimer.current = setTimeout(() => setFormStatus("idle"), 5000)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setTouched({ name: true, email: true, message: true, subject: true })
    if (Object.keys(errors).length > 0) return

    setFormStatus("sending")

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          subject: formData.subject || "Portfolio Contact Message",
          message: formData.message,
          from_name: "Portfolio Contact Form",
          botcheck: false,
        }),
      })

      const data = await response.json()

      if (data.success) {
        setFormStatus("sent")
        setFormData({ name: "", email: "", subject: "", message: "" })
        setTouched({})
        scheduleReset()
      } else {
        throw new Error(data.message || "Failed to send message")
      }
    } catch (error) {
      console.error("Error sending message:", error)
      setFormStatus("error")
      scheduleReset()
    }
  }

  const buttonLabel = {
    idle: { icon: Send, text: "Send message" },
    sending: { icon: Loader2, text: "Sending…" },
    sent: { icon: CheckCircle2, text: "Message sent" },
    error: { icon: AlertCircle, text: "Send failed" },
  }[formStatus]
  const ButtonIcon = buttonLabel.icon

  const details = [
    { Icon: MapPin, label: "Based in", value: profile.location },
    { Icon: Briefcase, label: "Availability", value: profile.availability },
    { Icon: Clock, label: "Response time", value: "Average response time: 24 hours" },
  ]

  return (
    <section id="contact" className="relative isolate py-24 lg:py-32">
      <ParallaxGlow
        color="rgb(16 185 129 / 9%)"
        className="-left-48 top-1/4 h-[30rem] w-[30rem]"
        from={-70}
        to={70}
      />

      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
        {/* Direct contact */}
        <Reveal>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink text-balance sm:text-4xl lg:text-5xl">
            Let's work together
          </h2>
          <p className="mt-4 max-w-md text-base text-mist text-pretty sm:text-lg">
            I'm open to developer, UI and QA roles. Send a note and I'll reply within 24 hours.
          </p>

          <SpotlightCard className="mt-8 p-5">
            <p className="text-sm text-mist">Email</p>
            <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
              <a href={`mailto:${profile.email}`} className="break-all font-mono text-sm text-ink hover:text-mint sm:text-base">
                {profile.email}
              </a>
              <motion.button
                type="button"
                onClick={onCopy}
                {...press}
                className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-4 py-2 text-sm font-medium text-ink ring-1 ring-white/10 hover:bg-white/10"
              >
                {copied ? <Check className="h-4 w-4 text-mint" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                {copied ? "Copied" : "Copy"}
              </motion.button>
            </div>
          </SpotlightCard>

          <ul className="mt-6 space-y-4">
            {details.map(({ Icon, label, value }) => (
              <li key={label} className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-mint ring-1 ring-white/10">
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs text-mist">{label}</span>
                  <span className="block text-sm text-ink">{value}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex items-center gap-3">
            <motion.a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn"
              {...press}
              className="glass flex h-12 w-12 items-center justify-center rounded-full text-mist hover:text-ink"
            >
              <LinkedinIcon className="h-5 w-5" />
            </motion.a>
            <motion.a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
              {...press}
              className="glass flex h-12 w-12 items-center justify-center rounded-full text-mist hover:text-ink"
            >
              <GithubIcon className="h-5 w-5" />
            </motion.a>
          </div>
        </Reveal>

        {/* Form */}
        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit} noValidate className="glass rounded-3xl p-6 sm:p-8">
            <div className="grid gap-x-5 sm:grid-cols-2">
              <Field id="name" label="Name" error={showError("name")}>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(showError("name"))}
                  aria-describedby="name-error"
                  placeholder="Your name"
                  className={cn(fieldClass, showError("name") ? "border-red-400/60 focus:ring-red-400/10" : "border-white/10 focus:border-mint/60 focus:ring-mint/10")}
                />
              </Field>

              <Field id="email" label="Email" error={showError("email")}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(showError("email"))}
                  aria-describedby="email-error"
                  placeholder="you@example.com"
                  className={cn(fieldClass, showError("email") ? "border-red-400/60 focus:ring-red-400/10" : "border-white/10 focus:border-mint/60 focus:ring-mint/10")}
                />
              </Field>
            </div>

            <Field id="subject" label="Subject" optional>
              <input
                id="subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleInputChange}
                onBlur={handleBlur}
                placeholder="What is this about?"
                className={cn(fieldClass, "border-white/10 focus:border-mint/60 focus:ring-mint/10")}
              />
            </Field>

            <Field id="message" label="Message" error={showError("message")}>
              <textarea
                id="message"
                name="message"
                rows={6}
                maxLength={1000}
                value={formData.message}
                onChange={handleInputChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(showError("message"))}
                aria-describedby="message-error"
                placeholder="Tell me about the role or project"
                className={cn(fieldClass, "resize-none", showError("message") ? "border-red-400/60 focus:ring-red-400/10" : "border-white/10 focus:border-mint/60 focus:ring-mint/10")}
              />
              <p className="mt-1 text-right font-mono text-xs text-mist">{formData.message.length} / 1000</p>
            </Field>

            <motion.button
              type="submit"
              disabled={formStatus === "sending"}
              whileHover={formStatus === "sending" ? undefined : { y: -2 }}
              whileTap={formStatus === "sending" ? undefined : { scale: 0.97 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className={cn(
                "mt-2 flex w-full items-center justify-center rounded-full px-6 py-4 text-sm font-semibold ring-1 transition-colors disabled:cursor-not-allowed",
                formStatus === "sent" && "bg-jade/15 text-mint ring-jade/40",
                formStatus === "error" && "bg-red-500/15 text-red-300 ring-red-400/40",
                (formStatus === "idle" || formStatus === "sending") && "bg-mint text-obsidian ring-transparent hover:bg-jade",
              )}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={formStatus}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                  className="inline-flex items-center gap-2.5"
                >
                  <ButtonIcon className={cn("h-4 w-4", formStatus === "sending" && "animate-spin")} aria-hidden="true" />
                  {buttonLabel.text}
                </motion.span>
              </AnimatePresence>
            </motion.button>

            <div aria-live="polite" className="min-h-[3rem] pt-4">
              <AnimatePresence mode="wait">
                {formStatus === "sent" && (
                  <motion.p
                    key="sent"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="text-center text-sm font-medium text-mint"
                  >
                    Thank you for your message! I'll get back to you within 24 hours.
                  </motion.p>
                )}
                {formStatus === "error" && (
                  <motion.p
                    key="error"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="text-center text-sm font-medium text-red-300"
                  >
                    Something went wrong. Please try again or{" "}
                    <a href={`mailto:${profile.email}`} className="underline underline-offset-2">
                      email me directly
                    </a>
                    .
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  FOOTER                                                             */
/* ------------------------------------------------------------------ */

function Footer() {
  const reduce = useReducedMotion()
  const socials = [
    { href: `mailto:${profile.email}`, label: "Email", Icon: Mail, external: false },
    { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedinIcon, external: true },
    { href: profile.links.github, label: "GitHub", Icon: GithubIcon, external: true },
  ]

  return (
    <footer className="border-t border-white/10 pb-10 pt-12">
      <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-xl font-semibold text-ink">{profile.name}</p>
          <p className="mt-1 text-sm text-mist">{profile.role}</p>
        </div>

        <div className="flex items-center gap-3">
          {socials.map(({ href, label, Icon, external }) => (
            <motion.a
              key={label}
              href={href}
              aria-label={label}
              {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
              {...press}
              className="glass flex h-11 w-11 items-center justify-center rounded-full text-mist hover:text-mint"
            >
              <Icon className="h-5 w-5" />
            </motion.a>
          ))}
          <motion.button
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
            {...press}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-mint text-obsidian"
          >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
          </motion.button>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/5 pt-6 text-xs text-mist sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <p className="font-mono">Built with React, Tailwind CSS and Framer Motion</p>
      </div>
    </footer>
  )
}

/* ------------------------------------------------------------------ */
/*  TOAST                                                              */
/* ------------------------------------------------------------------ */

function Toast({ toast }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[80] flex justify-center px-4">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            role="status"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease }}
            className="glass-strong flex items-center gap-3 rounded-full py-3 pl-4 pr-5 text-sm text-ink"
          >
            {toast.ok ? (
              <CheckCircle2 className="h-5 w-5 text-mint" aria-hidden="true" />
            ) : (
              <AlertCircle className="h-5 w-5 text-red-300" aria-hidden="true" />
            )}
            {toast.ok ? "Email copied to clipboard" : `Couldn't copy. Email me at ${profile.email}`}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  APP                                                                */
/* ------------------------------------------------------------------ */

export default function App() {
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)

  useEffect(() => () => clearTimeout(toastTimer.current), [])

  const copyEmail = useCallback(async () => {
    const ok = await copyToClipboard(profile.email)
    setToast({ ok, id: Date.now() })
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 2400)
  }, [])

  const copied = toast?.ok === true

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-screen overflow-x-clip bg-obsidian text-ink">
        <ScrollProgress />
        <Navigation />

        <Hero onCopy={copyEmail} copied={copied} />

        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Metrics />
          <Projects />
          <Skills />
          <Journey />
          <Credentials />
          <Contact onCopy={copyEmail} copied={copied} />
          <Footer />
        </div>

        <Toast toast={toast} />
      </main>
    </MotionConfig>
  )
}