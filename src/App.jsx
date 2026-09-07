/* ------------------------------------------------------------------ */
/*  APP.JSX — ELITE PORTFOLIO v7 (IMPROVED GLOW)                      */
/* ------------------------------------------------------------------ */

"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import {
  AnimatePresence,
  motion,
  useAnimation,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion"
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  Check,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  GraduationCap,
  Handshake,
  Mail,
  MapPin,
  Network,
  Recycle,
  Rocket,
  Send,
  Server,
  ShieldCheck,
  Smartphone,
  X,
  Zap,
  Code2,
  Cpu,
  Layers,
  Trophy,
  BadgeCheck,
  Sparkles,
  Star,
  MessageSquare,
  User,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react"

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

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
    id: "clean-eco",
    tag: "01",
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
    gradient: "from-emerald-400 via-green-500 to-teal-400",
  },
  {
    id: "itact-advisor",
    tag: "02",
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
    gradient: "from-violet-400 via-purple-500 to-fuchsia-400",
  },
]

const skillsData = [
  {
    category: "Frontend & Mobile",
    skills: ["Flutter", "React", "JavaScript", "Dart", "Tailwind CSS"],
    Icon: Smartphone,
    gradient: "from-cyan-400 via-blue-500 to-indigo-400",
  },
  {
    category: "Backend & Core",
    skills: ["Django", "Python", "PHP", "Node.js", "MySQL", "Git"],
    Icon: Server,
    gradient: "from-amber-400 via-orange-500 to-red-400",
  },
  {
    category: "AI & Integration",
    skills: ["Ollama AI", "LLM Integration", "Chatbot Development", "AI-powered Solutions"],
    Icon: Cpu,
    gradient: "from-rose-400 via-pink-500 to-fuchsia-400",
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
    gradient: "from-emerald-400 via-green-500 to-teal-400",
  },
  {
    title: "ITAct Advisor — Cybersecurity Legal AI Assistant",
    company: "Academic Project",
    period: "2023 — 2024",
    description:
      "Created a hybrid chatbot delivering instant guidance on Indian IT Act provisions using integrated local Large Language Models with PHP and Ollama AI.",
    Icon: ShieldCheck,
    gradient: "from-violet-400 via-purple-500 to-fuchsia-400",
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
    description: "Graduated with a strong foundation in computer science, programming, and software development.",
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
    description: "Comprehensive training in cybersecurity fundamentals, threat detection, and security best practices.",
  },
  {
    title: "Data Analytics with Python",
    issuer: "IBM SkillsBuild Certification",
    brand: "ibm",
    date: "2024",
    credential: "SkillsBuild Badge",
    description: "Advanced data analysis techniques using Python, pandas, and data visualization tools.",
  },
  {
    title: "Industrial Visit: Srishti Innovations, Technopark, Trivandrum",
    issuer: "Operational Workflows & IT Practices",
    brand: "company",
    date: "2024",
    credential: "Industry Training",
    description: "Hands-on exposure to real-world IT operations, software development lifecycle, and industry best practices.",
  },
]

/* ------------------------------------------------------------------ */
/*  BRAND / SOCIAL ICONS                                               */
/* ------------------------------------------------------------------ */

function GoogleIcon({ className = "h-7 w-7" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  )
}

function IBMIcon({ className = "h-7 w-7" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="1" width="7" height="7" rx="0.5" fill="#0F62FE" />
      <rect x="1" y="11" width="7" height="7" rx="0.5" fill="#0F62FE" />
      <rect x="16" y="1" width="7" height="7" rx="0.5" fill="#0F62FE" />
      <rect x="16" y="11" width="7" height="7" rx="0.5" fill="#0F62FE" />
      <rect x="10.5" y="3" width="3" height="18" rx="1" fill="#0F62FE" />
    </svg>
  )
}

function CompanyIcon({ className = "h-7 w-7" }) {
  return <Building2 className={className} />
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

/* ------------------------------------------------------------------ */
/*  HELPERS                                                            */
/* ------------------------------------------------------------------ */

function cn(...classes) {
  return classes.filter(Boolean).join(" ")
}

function useTypewriter(words, speed = 55, pause = 1600) {
  const shouldReduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (shouldReduceMotion) return
    const current = words[index]

    if (!deleting && subIndex === current.length) {
      const t = setTimeout(() => setDeleting(true), pause)
      return () => clearTimeout(t)
    }
    if (deleting && subIndex === 0) {
      setDeleting(false)
      setIndex((i) => (i + 1) % words.length)
      return
    }
    const t = setTimeout(
      () => setSubIndex((s) => s + (deleting ? -1 : 1)),
      deleting ? speed / 2 : speed,
    )
    return () => clearTimeout(t)
  }, [subIndex, deleting, index, words, speed, pause, shouldReduceMotion])

  if (shouldReduceMotion) return words[0]
  return words[index].substring(0, subIndex)
}

/* ------------------------------------------------------------------ */
/*  CUSTOM CURSOR                                                      */
/* ------------------------------------------------------------------ */

function CustomCursor() {
  const dotRef = useRef(null)
  const outlineRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') return

    const dot = dotRef.current
    const outline = outlineRef.current
    if (!dot || !outline) return

    let cursorX = -100
    let cursorY = -100
    let outlineX = -100
    let outlineY = -100

    const updateCursor = (e) => {
      cursorX = e.clientX
      cursorY = e.clientY
      
      const target = e.target
      const isHovering = target.matches('a, button, [role="button"], input, textarea, select, .cursor-glow') ||
                         target.closest('a, button, [role="button"], input, textarea, select, .cursor-glow') !== null
      
      if (isHovering) {
        dot.style.width = '24px'
        dot.style.height = '24px'
        dot.style.transform = `translate3d(${cursorX - 12}px, ${cursorY - 12}px, 0)`
        dot.style.backgroundColor = 'rgba(6, 182, 212, 0.2)'
        dot.style.border = '2px solid rgba(6, 182, 212, 0.9)'
        dot.style.boxShadow = '0 0 30px rgba(6, 182, 212, 0.7), 0 0 60px rgba(6, 182, 212, 0.3)'
        outline.style.width = '48px'
        outline.style.height = '48px'
      } else {
        dot.style.width = '8px'
        dot.style.height = '8px'
        dot.style.transform = `translate3d(${cursorX - 4}px, ${cursorY - 4}px, 0)`
        dot.style.backgroundColor = 'rgb(6, 182, 212)'
        dot.style.border = 'none'
        dot.style.boxShadow = '0 0 20px rgba(6, 182, 212, 0.8), 0 0 40px rgba(6, 182, 212, 0.4)'
        outline.style.width = '32px'
        outline.style.height = '32px'
      }
    }

    const animateOutline = () => {
      const dx = cursorX - outlineX
      const dy = cursorY - outlineY
      outlineX += dx * 0.15
      outlineY += dy * 0.15
      const halfSize = parseFloat(outline.style.width) / 2 || 16
      outline.style.transform = `translate3d(${outlineX - halfSize}px, ${outlineY - halfSize}px, 0)`
      requestAnimationFrame(animateOutline)
    }

    document.addEventListener('mousemove', updateCursor)
    document.addEventListener('mouseenter', () => { dot.style.opacity = '1'; outline.style.opacity = '1' })
    document.addEventListener('mouseleave', () => { dot.style.opacity = '0'; outline.style.opacity = '0' })
    
    const animFrame = requestAnimationFrame(animateOutline)
    return () => {
      document.removeEventListener('mousemove', updateCursor)
      document.removeEventListener('mouseenter', () => {})
      document.removeEventListener('mouseleave', () => {})
      cancelAnimationFrame(animFrame)
    }
  }, [shouldReduceMotion])

  if (shouldReduceMotion) return null

  return (
    <>
      <style>{`
        @media (min-width: 768px) {
          html, body, a, button, [role="button"], input, textarea, select, .cursor-glow {
            cursor: none !important;
          }
        }
      `}</style>
      <div ref={dotRef} className="pointer-events-none fixed top-0 left-0 z-[99999] hidden md:block rounded-full" style={{ width: '8px', height: '8px', backgroundColor: 'rgb(6, 182, 212)', boxShadow: '0 0 20px rgba(6, 182, 212, 0.8), 0 0 40px rgba(6, 182, 212, 0.4)', opacity: 0, transition: 'width 0.2s ease, height 0.2s ease, background-color 0.2s ease, border 0.2s ease, box-shadow 0.2s ease', willChange: 'transform, width, height' }} />
      <div ref={outlineRef} className="pointer-events-none fixed top-0 left-0 z-[99998] hidden md:block rounded-full" style={{ width: '32px', height: '32px', border: '1.5px solid rgba(6, 182, 212, 0.4)', opacity: 0, transition: 'width 0.3s ease, height 0.3s ease', willChange: 'transform, width, height' }} />
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  ANIMATED BACKGROUND                                                */
/* ------------------------------------------------------------------ */

function AnimatedBackground() {
  const shouldReduceMotion = useReducedMotion()
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'linear-gradient(to right, rgba(6, 182, 212, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(6, 182, 212, 0.1) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
      {!shouldReduceMotion && (
        <>
          <motion.div animate={{ x: [0, 150, 0], y: [0, 80, 0], scale: [1, 1.3, 1], opacity: [0.08, 0.15, 0.08] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute -top-40 left-1/4 h-[600px] w-[600px] rounded-full bg-cyan-500 blur-3xl" />
          <motion.div animate={{ x: [0, -120, 0], y: [0, -60, 0], scale: [1, 1.2, 1], opacity: [0.08, 0.12, 0.08] }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} className="absolute bottom-0 right-1/4 h-[500px] w-[500px] rounded-full bg-purple-500 blur-3xl" />
        </>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  SCROLL REVEAL                                                      */
/* ------------------------------------------------------------------ */

function ScrollReveal({ children, direction = "up", delay = 0, className = "" }) {
  const controls = useAnimation()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  useEffect(() => { if (inView) controls.start("visible") }, [controls, inView])
  return (
    <motion.div ref={ref} initial="hidden" animate={controls} variants={{ hidden: { opacity: 0, filter: "blur(10px)", y: direction === "up" ? 60 : 0, x: direction === "left" ? 60 : direction === "right" ? -60 : 0 }, visible: { opacity: 1, x: 0, y: 0, filter: "blur(0px)", transition: { duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] } } }} className={className}>
      {children}
    </motion.div>
  )
}

function SectionHeading({ overline, children }) {
  return (
    <div className="mb-16 text-center">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-6 flex items-center justify-center gap-4">
        <motion.span className="h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent" initial={{ width: 0 }} whileInView={{ width: "5rem" }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} />
        <motion.span className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400" whileHover={{ scale: 1.05 }}>{overline}</motion.span>
        <motion.span className="h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent" initial={{ width: 0 }} whileInView={{ width: "5rem" }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} />
      </motion.div>
      <h2 className="font-display text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">{children}</h2>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  TILT CARD                                                          */
/* ------------------------------------------------------------------ */

function TiltCard({ children, className, intensity = 10 }) {
  const ref = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const rotateX = useSpring(0, { stiffness: 300, damping: 30 })
  const rotateY = useSpring(0, { stiffness: 300, damping: 30 })
  const handleMove = (e) => {
    if (shouldReduceMotion) return
    const el = ref.current; if (!el) return
    const rect = el.getBoundingClientRect()
    rotateY.set((((e.clientX - rect.left) / rect.width) - 0.5) * intensity)
    rotateX.set((0.5 - ((e.clientY - rect.top) / rect.height)) * intensity)
  }
  return (
    <div className="perspective-1000">
      <motion.div ref={ref} onMouseMove={handleMove} onMouseLeave={() => { rotateX.set(0); rotateY.set(0) }} style={{ rotateX, rotateY }} whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 400, damping: 30 }} className={cn("preserve-3d", className)}>{children}</motion.div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  MAGNETIC BUTTON                                                    */
/* ------------------------------------------------------------------ */

function MagneticButton({ children, className, onClick, href, target, rel, type, disabled }) {
  const ref = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const x = useSpring(0, { stiffness: 400, damping: 30 })
  const y = useSpring(0, { stiffness: 400, damping: 30 })
  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.3)
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.3)
  }
  const Component = href ? motion.a : motion.button
  return (
    <Component ref={ref} href={href} target={target} rel={rel} onClick={onClick} type={type} disabled={disabled} onMouseMove={handleMouseMove} onMouseLeave={() => { x.set(0); y.set(0) }} style={{ x, y }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className={className}>{children}</Component>
  )
}

/* ------------------------------------------------------------------ */
/*  HIRE ME BUTTON                                                     */
/* ------------------------------------------------------------------ */

function HireMeButton() {
  return (
    <motion.a href={profile.links.linkedin} target="_blank" rel="noreferrer" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1, duration: 0.5 }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="fixed right-6 top-6 z-50 flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition-all hover:shadow-cyan-500/50">
      <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }} className="h-2 w-2 rounded-full bg-white" />
      Hire Me
      <ExternalLink className="h-4 w-4" />
    </motion.a>
  )
}

/* ------------------------------------------------------------------ */
/*  HERO                                                               */
/* ------------------------------------------------------------------ */

function Hero() {
  const [copied, setCopied] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const typedRole = useTypewriter(profile.roles)
  const copyEmail = useCallback(() => { navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 2000) }, [])

  return (
    <section id="hero" className="relative flex min-h-screen flex-col items-center justify-center text-center pt-28 pb-32">
      <motion.div variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } } }} initial="hidden" animate="visible" className="w-full">
        <motion.div variants={{ hidden: { opacity: 0, y: 40, filter: "blur(10px)" }, visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] } } }} className="relative mx-auto mb-12 mt-8 inline-block">
          {!shouldReduceMotion && (
            <>
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="absolute -inset-6 rounded-full border border-dashed border-cyan-400/20" />
              <motion.div animate={{ rotate: -360 }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} className="absolute -inset-10 rounded-full border border-dashed border-purple-400/15" />
            </>
          )}
          <motion.div animate={{ boxShadow: ["0 0 30px rgba(6, 182, 212, 0.3), 0 0 60px rgba(6, 182, 212, 0.1)", "0 0 50px rgba(168, 85, 247, 0.3), 0 0 80px rgba(168, 85, 247, 0.1)", "0 0 30px rgba(6, 182, 212, 0.3), 0 0 60px rgba(6, 182, 212, 0.1)"] }} transition={{ duration: 3, repeat: Infinity }} className="absolute -inset-3 rounded-full" />
          <div className="relative h-48 w-48 overflow-hidden rounded-full bg-gradient-to-br from-cyan-400 via-purple-500 to-pink-500 p-[4px] md:h-56 md:w-56">
            <div className="h-full w-full overflow-hidden rounded-full bg-slate-900">
              <img src={profile.avatar} alt={profile.name} className="h-full w-full object-cover" />
            </div>
          </div>
          <motion.div className="absolute -bottom-2 left-1/2 -translate-x-1/2" whileHover={{ scale: 1.1 }}>
            <div className="flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 shadow-2xl ring-1 ring-cyan-400/30">
              <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" /></span>
              <span className="text-sm font-medium text-emerald-400">Available</span>
            </div>
          </motion.div>
        </motion.div>
        <motion.div variants={{ hidden: { opacity: 0, y: 40, filter: "blur(10px)" }, visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8 } } }} className="mb-8 flex flex-wrap items-center justify-center gap-3">
          <motion.span whileHover={{ scale: 1.05, y: -2 }} className="inline-flex items-center gap-2 rounded-full bg-cyan-400/10 px-5 py-2.5 text-sm font-medium text-cyan-400 ring-1 ring-cyan-400/30"><MapPin className="h-4 w-4" />{profile.location}</motion.span>
          <motion.span whileHover={{ scale: 1.05, y: -2 }} className="inline-flex items-center gap-2 rounded-full bg-purple-400/10 px-5 py-2.5 text-sm font-medium text-purple-400 ring-1 ring-purple-400/30"><Briefcase className="h-4 w-4" />{profile.availability}</motion.span>
        </motion.div>
        <motion.h1 variants={{ hidden: { opacity: 0, y: 40, filter: "blur(10px)" }, visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8 } } }} className="mb-6 font-display text-5xl font-bold tracking-tight md:text-7xl lg:text-8xl">
          <motion.span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-[length:200%_auto] bg-clip-text text-transparent" animate={{ backgroundPosition: ["0% center", "200% center"] }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }}>{profile.name}</motion.span>
        </motion.h1>
        <motion.div variants={{ hidden: { opacity: 0, y: 40, filter: "blur(10px)" }, visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8 } } }} className="mb-8">
          <div className="inline-flex items-center gap-3 rounded-2xl bg-white/[0.03] px-6 py-3 ring-1 ring-white/10">
            <Code2 className="h-5 w-5 text-cyan-400" />
            <p className="font-mono text-lg font-medium text-purple-400 md:text-xl"><span className="text-cyan-400">{'<'}</span>{typedRole}<span className="text-cyan-400">{' />'}</span><span className="ml-1 animate-pulse text-cyan-400">|</span></p>
          </div>
        </motion.div>
        <motion.p variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }} className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-slate-400">{profile.bio}</motion.p>
        <motion.div variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }} className="flex flex-wrap items-center justify-center gap-4">
          <MagneticButton onClick={copyEmail} className="group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 px-8 py-4 font-semibold text-white shadow-lg shadow-cyan-500/25 transition-all hover:shadow-cyan-500/50">
            <motion.div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 transition-opacity group-hover:opacity-100" initial={false} />
            <span className="relative z-10 flex items-center gap-2">{copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}{copied ? "Email Copied!" : "Copy Email"}</span>
          </MagneticButton>
          <MagneticButton href={profile.links.linkedin} target="_blank" rel="noreferrer" className="group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl bg-white/5 px-8 py-4 font-semibold text-white ring-1 ring-white/10 transition-all hover:bg-white/10 hover:ring-cyan-400/50">
            <LinkedinIcon className="h-5 w-5 transition-colors group-hover:text-cyan-400" />LinkedIn<ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticButton>
          <MagneticButton href={profile.links.github} target="_blank" rel="noreferrer" className="group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl bg-white/5 px-8 py-4 font-semibold text-white ring-1 ring-white/10 transition-all hover:bg-white/10 hover:ring-purple-400/50">
            <GithubIcon className="h-5 w-5 transition-colors group-hover:text-purple-400" />GitHub<ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticButton>
        </motion.div>
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="absolute bottom-16 left-1/2 -translate-x-1/2">
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} className="flex flex-col items-center gap-3">
          <span className="text-xs font-medium uppercase tracking-widest text-slate-500">Explore</span>
          <motion.div animate={{ boxShadow: ["0 0 20px rgba(6, 182, 212, 0.3)", "0 0 40px rgba(6, 182, 212, 0.6)", "0 0 20px rgba(6, 182, 212, 0.3)"] }} transition={{ duration: 2, repeat: Infinity }} className="rounded-full p-2"><ArrowDown className="h-5 w-5 text-cyan-400" /></motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  STATS / SKILLS / EXPERIENCE / EDUCATION / PROJECTS                 */
/* ------------------------------------------------------------------ */

function StatItem({ stat }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const shouldReduceMotion = useReducedMotion()
  useEffect(() => {
    if (!inView) return
    if (shouldReduceMotion) { setCount(stat.value); return }
    let startTime = null; const duration = 1500; let frame
    const animate = (t) => { if (!startTime) startTime = t; const progress = Math.min((t - startTime) / duration, 1); setCount(Math.floor((1 - Math.pow(1 - progress, 4)) * stat.value)); if (progress < 1) frame = requestAnimationFrame(animate) }
    frame = requestAnimationFrame(animate); return () => cancelAnimationFrame(frame)
  }, [inView, stat.value, shouldReduceMotion])
  return (
    <motion.div ref={ref} whileHover={{ y: -6, scale: 1.02 }} className="cursor-glow group relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800/80 to-slate-900/80 p-8 ring-1 ring-white/10 transition-all hover:ring-cyan-400/50">
      <motion.div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 transition-opacity group-hover:opacity-100" animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }} transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }} />
      <div className="relative">
        <motion.div animate={{ rotate: [0, 15, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}><stat.icon className="mx-auto mb-4 h-8 w-8 text-cyan-400" /></motion.div>
        <div className="font-display text-4xl font-bold text-white md:text-5xl"><motion.span key={count} initial={{ scale: 1.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.3 }}>{count}</motion.span>{stat.suffix}</div>
        <div className="mt-2 text-sm font-medium text-slate-400">{stat.label}</div>
      </div>
    </motion.div>
  )
}

function StatsCounter() {
  const stats = [{ label: "Projects Completed", value: 2, suffix: "", icon: Rocket }, { label: "Technologies", value: 12, suffix: "+", icon: Layers }, { label: "Certifications", value: 3, suffix: "", icon: Award }]
  return <ScrollReveal><div className="mx-auto max-w-4xl"><div className="grid grid-cols-1 gap-6 sm:grid-cols-3">{stats.map((stat) => <StatItem key={stat.label} stat={stat} />)}</div></div></ScrollReveal>
}

function Skills() {
  return (
    <section id="capabilities" className="relative">
      <ScrollReveal><SectionHeading overline="Technical Expertise">Core <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Technologies</span></SectionHeading></ScrollReveal>
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
        {skillsData.map((group, idx) => (
          <ScrollReveal key={group.category} delay={idx * 0.15} direction={idx % 2 === 0 ? "left" : "right"}>
            <TiltCard intensity={8} className="cursor-glow group h-full">
              <div className="relative h-full overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800/80 to-slate-900/80 p-8 ring-1 ring-white/10 transition-all hover:ring-cyan-400/50">
                <motion.div className={`absolute inset-0 bg-gradient-to-br ${group.gradient} opacity-0 transition-opacity group-hover:opacity-5`} />
                <div className="relative">
                  <div className="mb-8 flex items-center gap-4">
                    <motion.span whileHover={{ rotate: 360, scale: 1.1 }} transition={{ duration: 0.6 }} className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${group.gradient} ring-1 ring-white/20 shadow-lg`}><group.Icon className="h-7 w-7 text-white" /></motion.span>
                    <h3 className="font-display text-lg font-bold text-white">{group.category}</h3>
                  </div>
                  <div className="space-y-4">
                    {group.skills.map((skill, skillIdx) => {
                      const randomPercent = 80 + Math.floor(Math.random() * 18)
                      return (
                        <motion.div key={skill} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: skillIdx * 0.1 }} whileHover={{ x: 5 }} className="space-y-1.5">
                          <div className="flex items-center justify-between"><span className="text-sm font-medium text-slate-300">{skill}</span><span className="text-xs text-cyan-400">{randomPercent}%</span></div>
                          <div className="h-1.5 overflow-hidden rounded-full bg-white/5"><motion.div initial={{ width: 0 }} whileInView={{ width: `${randomPercent}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: skillIdx * 0.1 }} className={`h-full rounded-full bg-gradient-to-r ${group.gradient}`} /></div>
                        </motion.div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </TiltCard>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="buildlog" className="relative">
      <ScrollReveal><SectionHeading overline="Professional Journey">Project <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Experience</span></SectionHeading></ScrollReveal>
      <div className="mx-auto max-w-4xl space-y-8">
        {experienceData.map((exp, idx) => (
          <ScrollReveal key={idx} delay={idx * 0.15} direction={idx % 2 === 0 ? "left" : "right"}>
            <motion.div whileHover={{ y: -4, scale: 1.01 }} className="cursor-glow group relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800/80 to-slate-900/80 p-8 ring-1 ring-white/10 transition-all hover:ring-cyan-400/50">
              <motion.div className={`absolute inset-0 bg-gradient-to-br ${exp.gradient} opacity-0 transition-opacity group-hover:opacity-5`} />
              <div className="relative flex flex-col gap-6 md:flex-row md:items-start">
                <motion.span whileHover={{ rotate: 15, scale: 1.1 }} className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${exp.gradient} ring-1 ring-white/20 shadow-lg`}><exp.Icon className="h-8 w-8 text-white" /></motion.span>
                <div className="flex-1">
                  <div className="mb-4 flex flex-wrap items-center gap-3"><span className={`rounded-full bg-gradient-to-r ${exp.gradient} bg-opacity-10 px-4 py-1.5 text-xs font-medium text-white ring-1 ring-white/20`}>{exp.period}</span></div>
                  <h3 className="mb-2 font-display text-xl font-bold text-white">{exp.title}</h3>
                  <p className={`mb-4 text-sm font-semibold bg-gradient-to-r ${exp.gradient} bg-clip-text text-transparent`}>{exp.company}</p>
                  <p className="text-base leading-relaxed text-slate-400">{exp.description}</p>
                </div>
              </div>
            </motion.div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}

function Education() {
  return (
    <section id="education" className="relative">
      <ScrollReveal><SectionHeading overline="Academic Journey">Education <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">&</span> Background</SectionHeading></ScrollReveal>
      <div className="mx-auto max-w-4xl space-y-6">
        {educationData.map((edu, idx) => (
          <ScrollReveal key={idx} delay={idx * 0.15} direction={idx % 2 === 0 ? "left" : "right"}>
            <motion.div whileHover={{ y: -4, scale: 1.01 }} className="cursor-glow group relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800/80 to-slate-900/80 p-8 ring-1 ring-white/10 transition-all hover:ring-cyan-400/50">
              <motion.div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 transition-opacity group-hover:opacity-100" animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }} transition={{ duration: 5, repeat: Infinity, repeatType: "reverse" }} />
              <div className="relative flex flex-col gap-6 md:flex-row md:items-start">
                <motion.span whileHover={{ rotate: 15, scale: 1.1 }} className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-400 ring-1 ring-white/20 shadow-lg"><GraduationCap className="h-8 w-8 text-white" /></motion.span>
                <div className="flex-1">
                  <div className="mb-4 flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-cyan-400/10 px-4 py-1.5 text-xs font-medium text-cyan-400 ring-1 ring-cyan-400/30">{edu.period}</span>
                    {edu.status === "current" && <motion.span animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }} className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-4 py-1.5 text-xs font-medium text-emerald-400 ring-1 ring-emerald-400/30"><span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" /></span>Pursuing</motion.span>}
                  </div>
                  <h3 className="mb-2 font-display text-xl font-bold text-white">{edu.degree}</h3>
                  <p className="mb-4 text-sm font-semibold text-purple-400">{edu.school}</p>
                  <p className="text-base leading-relaxed text-slate-400">{edu.description}</p>
                </div>
              </div>
            </motion.div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}

function Projects() {
  const [active, setActive] = useState(null)
  return (
    <section id="work" className="relative">
      <ScrollReveal><SectionHeading overline="Portfolio">Featured <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Projects</span></SectionHeading></ScrollReveal>
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
        {projectsData.map((proj, idx) => (
          <ScrollReveal key={proj.id} delay={idx * 0.1}>
            <TiltCard className="cursor-glow group h-full" intensity={12}>
              <motion.button layoutId={`card-${proj.id}`} onClick={() => setActive(proj)} className="relative flex h-full w-full flex-col overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800/80 to-slate-900/80 p-8 text-left ring-1 ring-white/10 transition-all hover:ring-cyan-400/50">
                <motion.div className={`absolute inset-0 bg-gradient-to-br ${proj.gradient} opacity-0 transition-opacity group-hover:opacity-10`} />
                <div className="relative flex h-full flex-col">
                  <div className="mb-6 flex items-center justify-between">
                    <motion.span whileHover={{ rotate: 15, scale: 1.1 }} className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${proj.gradient} ring-1 ring-white/20 shadow-lg`}><proj.Icon className="h-7 w-7 text-white" /></motion.span>
                    <span className="font-mono text-sm text-slate-500">#{proj.tag}</span>
                  </div>
                  <motion.h3 layoutId={`title-${proj.id}`} className="mb-2 font-display text-2xl font-bold text-white">{proj.title}</motion.h3>
                  <p className={`mb-4 text-sm font-semibold bg-gradient-to-r ${proj.gradient} bg-clip-text text-transparent`}>{proj.subtitle}</p>
                  <p className="mb-6 flex-1 text-base leading-relaxed text-slate-400">{proj.summary}</p>
                  <div className="flex flex-wrap gap-2 border-t border-white/10 pt-6">{proj.tech.map((t) => <motion.span key={t} whileHover={{ scale: 1.1 }} className="rounded-lg bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 ring-1 ring-white/10">{t}</motion.span>)}</div>
                  <motion.span className={`mt-6 inline-flex items-center gap-1 text-sm font-semibold bg-gradient-to-r ${proj.gradient} bg-clip-text text-transparent`} whileHover={{ x: 5 }}>View Details<ChevronRight className="h-4 w-4" /></motion.span>
                </div>
              </motion.button>
            </TiltCard>
          </ScrollReveal>
        ))}
      </div>
      <AnimatePresence>{active && <ProjectModal project={active} onClose={() => setActive(null)} />}</AnimatePresence>
    </section>
  )
}

function ProjectModal({ project, onClose }) {
  return (
    <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div onClick={onClose} className="absolute inset-0 bg-black/80 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
      <motion.div layoutId={`card-${project.id}`} className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-slate-900 p-8 shadow-2xl ring-1 ring-white/10" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ type: "spring", stiffness: 400, damping: 30 }}>
        <motion.button onClick={onClose} whileHover={{ scale: 1.1, rotate: 90 }} whileTap={{ scale: 0.9 }} className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-white ring-1 ring-white/10 transition-all hover:bg-white/10"><X className="h-5 w-5" /></motion.button>
        <motion.span className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${project.gradient} ring-1 ring-white/20 shadow-lg`}><project.Icon className="h-8 w-8 text-white" /></motion.span>
        <motion.h3 layoutId={`title-${project.id}`} className="mb-2 font-display text-3xl font-bold text-white">{project.title}</motion.h3>
        <p className={`mb-8 text-base font-semibold bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent`}>{project.subtitle}</p>
        <motion.ul initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } } }} className="mb-8 space-y-4">
          {project.details.map((d, i) => <motion.li key={i} variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }} className="flex gap-3 text-base leading-relaxed text-slate-300"><ArrowUpRight className={`mt-1 h-5 w-5 shrink-0 bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent`} />{d}</motion.li>)}
        </motion.ul>
        <div className="flex flex-wrap gap-2 border-t border-white/10 pt-6">{project.tech.map((t, i) => <motion.span key={t} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.05 }} whileHover={{ scale: 1.1 }} className="rounded-lg bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 ring-1 ring-white/10">{t}</motion.span>)}</div>
      </motion.div>
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/*  CERTIFICATIONS - IMPROVED VISIBLE GLOW                             */
/* ------------------------------------------------------------------ */

function Certifications() {
  const getBrandIcon = (brand) => {
    if (brand === "google") return GoogleIcon
    if (brand === "ibm") return IBMIcon
    return CompanyIcon
  }

  const getBrandTheme = (brand) => {
    if (brand === "google") return {
      name: "Google",
      glowColor: "#4285F4",
      glowShadow: "0 0 25px rgba(66, 133, 244, 0.6), 0 0 50px rgba(66, 133, 244, 0.4), 0 0 80px rgba(66, 133, 244, 0.2)",
      borderColor: "rgba(66, 133, 244, 0.7)",
      gradientOverlay: "from-blue-500/20 via-red-500/15 to-yellow-500/20",
      badgeGradient: "linear-gradient(135deg, #4285F4, #EA4335, #FBBC05, #34A853)",
      progressGradient: "linear-gradient(to right, #4285F4, #EA4335, #FBBC05, #34A853)",
    }
    if (brand === "ibm") return {
      name: "IBM",
      glowColor: "#0F62FE",
      glowShadow: "0 0 25px rgba(15, 98, 254, 0.6), 0 0 50px rgba(15, 98, 254, 0.4), 0 0 80px rgba(15, 98, 254, 0.2)",
      borderColor: "rgba(15, 98, 254, 0.7)",
      gradientOverlay: "from-blue-600/20 to-blue-400/20",
      badgeGradient: "linear-gradient(135deg, #0F62FE, #4589FF)",
      progressGradient: "linear-gradient(to right, #0F62FE, #4589FF)",
    }
    return {
      name: "Industry",
      glowColor: "#06B6D4",
      glowShadow: "0 0 25px rgba(6, 182, 212, 0.6), 0 0 50px rgba(6, 182, 212, 0.4), 0 0 80px rgba(6, 182, 212, 0.2)",
      borderColor: "rgba(6, 182, 212, 0.7)",
      gradientOverlay: "from-cyan-500/20 to-purple-500/20",
      badgeGradient: "linear-gradient(135deg, #06B6D4, #A855F7)",
      progressGradient: "linear-gradient(to right, #06B6D4, #A855F7)",
    }
  }

  return (
    <section id="credentials" className="relative">
      <ScrollReveal><SectionHeading overline="Achievements">Certifications <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">&</span> Training</SectionHeading></ScrollReveal>
      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
        {certificationsData.map((cert, idx) => {
          const isLastOdd = idx === certificationsData.length - 1 && certificationsData.length % 2 === 1
          const BrandIcon = getBrandIcon(cert.brand)
          const theme = getBrandTheme(cert.brand)

          return (
            <ScrollReveal key={cert.title} delay={idx * 0.15} direction={idx % 2 === 0 ? "left" : "right"} className={isLastOdd ? "md:col-span-2 md:mx-auto md:w-1/2" : undefined}>
              <TiltCard intensity={6}>
                <motion.div
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="cursor-glow group relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800/80 to-slate-900/80 p-6 ring-1 ring-white/10 transition-all duration-500"
                  style={{
                    boxShadow: '0 0 0px transparent',
                    border: '1px solid transparent',
                    transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = theme.glowShadow
                    e.currentTarget.style.borderColor = theme.borderColor
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = '0 0 0px transparent'
                    e.currentTarget.style.borderColor = 'transparent'
                  }}
                >
                  <motion.div 
                    className={`absolute inset-0 bg-gradient-to-br ${theme.gradientOverlay} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                  />
                  
                  <div className="relative flex items-start gap-5">
                    <motion.div whileHover={{ scale: 1.1 }} className="relative">
                      <span className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10 transition-all duration-500 group-hover:ring-cyan-400/30">
                        <BrandIcon className="h-9 w-9" />
                      </span>
                    </motion.div>
                    
                    <div className="flex-1 pt-1">
                      <div className="mb-2 flex items-center gap-2">
                        <BadgeCheck className="h-5 w-5 text-cyan-400" />
                        <h3 className="font-display text-base font-semibold text-white leading-tight">{cert.title}</h3>
                      </div>
                      
                      <div className="mb-2 flex items-center gap-2">
                        <p className="text-sm font-medium text-cyan-400">{cert.issuer}</p>
                        <span className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white" style={{ background: theme.badgeGradient }}>{theme.name}</span>
                      </div>
                      
                      <p className="mb-3 text-xs leading-relaxed text-slate-500 group-hover:text-slate-400 transition-colors duration-500">{cert.description}</p>
                      
                      <div className="flex items-center gap-2 mb-4">
                        <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-slate-400 ring-1 ring-white/10">{cert.credential}</span>
                        <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-slate-400 ring-1 ring-white/10">{cert.date}</span>
                      </div>
                      
                      <div className="h-1 overflow-hidden rounded-full bg-white/5">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: "100%" }} viewport={{ once: true }} transition={{ duration: 1.5, delay: idx * 0.3 }} className="h-full rounded-full" style={{ background: theme.progressGradient }} />
                      </div>
                      
                      <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 + idx * 0.2 }} className="mt-3 flex items-center gap-2">
                        <Trophy className="h-4 w-4 text-yellow-400" />
                        <Sparkles className="h-4 w-4 text-yellow-400" />
                        <span className="text-xs font-semibold text-emerald-400">Verified Certificate</span>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </TiltCard>
            </ScrollReveal>
          )
        })}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  CONTACT - UPDATED WITH WEB3FORMS INTEGRATION                       */
/* ------------------------------------------------------------------ */

function Contact() {
  const [copied, setCopied] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [formStatus, setFormStatus] = useState("idle") // idle, sending, sent, error
  const [charCount, setCharCount] = useState(0)

  // IMPORTANT: Replace with your actual Web3Forms access key
  // Get your free access key at https://web3forms.com/
  const WEB3FORMS_ACCESS_KEY = "1c1e4594-402c-4a2b-a1c3-357dc69c10e8"

  const copyEmail = useCallback(() => { 
    navigator.clipboard.writeText(profile.email); 
    setCopied(true); 
    setTimeout(() => setCopied(false), 2000) 
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (name === "message") {
      setCharCount(value.length)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormStatus("sending")

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          subject: formData.subject || "Portfolio Contact Message",
          message: formData.message,
          from_name: "Portfolio Contact Form",
          botcheck: false,
        })
      })

      const data = await response.json()

      if (data.success) {
        setFormStatus("sent")
        setFormData({ name: "", email: "", subject: "", message: "" })
        setCharCount(0)
        setTimeout(() => setFormStatus("idle"), 5000)
      } else {
        throw new Error(data.message || "Failed to send message")
      }
    } catch (error) {
      console.error("Error sending message:", error)
      setFormStatus("error")
      setTimeout(() => setFormStatus("idle"), 5000)
    }
  }

  return (
    <section id="contact" className="relative">
      <ScrollReveal><SectionHeading overline="Get In Touch">Let's <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Connect</span></SectionHeading></ScrollReveal>
      
      <div className="mx-auto max-w-4xl">
        <ScrollReveal delay={0.15}>
          <motion.div whileHover={{ scale: 1.01 }} className="cursor-glow relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800/80 to-slate-900/80 p-8 md:p-12 ring-1 ring-white/10">
            <motion.div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10" animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} />
            
            <div className="relative">
              {/* Header */}
              <div className="text-center mb-12">
                <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }} className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-400 ring-1 ring-white/20 shadow-lg">
                  <Handshake className="h-10 w-10 text-white" />
                </motion.div>
                
                <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }} className="mb-6 inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-6 py-2.5 text-sm font-medium text-emerald-400 ring-1 ring-emerald-400/30">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </span>
                  Available for Opportunities
                </motion.div>
                
                <p className="mx-auto mb-8 max-w-xl text-lg leading-relaxed text-slate-400">
                  Have a project in mind or want to discuss an opportunity? Send me a message and I'll get back to you within 24 hours.
                </p>
              </div>

              {/* Contact Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Field */}
                  <motion.div whileHover={{ scale: 1.02 }} className="relative">
                    <label htmlFor="name" className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300">
                      <User className="h-4 w-4 text-cyan-400" />
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="John Doe"
                      className="w-full rounded-xl bg-white/5 px-4 py-3 text-white placeholder-slate-500 ring-1 ring-white/10 transition-all focus:ring-2 focus:ring-cyan-400/50 focus:outline-none hover:bg-white/10"
                    />
                  </motion.div>

                  {/* Email Field */}
                  <motion.div whileHover={{ scale: 1.02 }} className="relative">
                    <label htmlFor="email" className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300">
                      <Mail className="h-4 w-4 text-cyan-400" />
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="john@example.com"
                      className="w-full rounded-xl bg-white/5 px-4 py-3 text-white placeholder-slate-500 ring-1 ring-white/10 transition-all focus:ring-2 focus:ring-cyan-400/50 focus:outline-none hover:bg-white/10"
                    />
                  </motion.div>
                </div>

                {/* Subject Field */}
                <motion.div whileHover={{ scale: 1.02 }} className="relative">
                  <label htmlFor="subject" className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300">
                    <Briefcase className="h-4 w-4 text-cyan-400" />
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Project Inquiry, Job Opportunity, Collaboration..."
                    className="w-full rounded-xl bg-white/5 px-4 py-3 text-white placeholder-slate-500 ring-1 ring-white/10 transition-all focus:ring-2 focus:ring-cyan-400/50 focus:outline-none hover:bg-white/10"
                  />
                </motion.div>

                {/* Message Field */}
                <motion.div whileHover={{ scale: 1.02 }} className="relative">
                  <label htmlFor="message" className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300">
                    <MessageSquare className="h-4 w-4 text-cyan-400" />
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows="5"
                    maxLength="1000"
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full resize-none rounded-xl bg-white/5 px-4 py-3 text-white placeholder-slate-500 ring-1 ring-white/10 transition-all focus:ring-2 focus:ring-cyan-400/50 focus:outline-none hover:bg-white/10"
                  />
                  <div className="mt-2 flex justify-between items-center">
                    <span className="text-xs text-slate-500">
                      {charCount}/1000 characters
                    </span>
                    {formData.message.length > 0 && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-xs text-cyan-400"
                      >
                        Message ready to send
                      </motion.span>
                    )}
                  </div>
                </motion.div>

                {/* Submit Button */}
                <motion.div className="flex justify-center">
                  <MagneticButton 
                    type="submit"
                    disabled={formStatus === "sending"}
                    className="group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 px-8 py-4 font-semibold text-white shadow-lg shadow-cyan-500/25 transition-all hover:shadow-cyan-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {formStatus === "sending" ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : formStatus === "sent" ? (
                      <>
                        <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                        <span>Message Sent Successfully!</span>
                      </>
                    ) : formStatus === "error" ? (
                      <>
                        <AlertCircle className="h-5 w-5 text-red-400" />
                        <span>Failed to Send - Try Again</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5 transition-all group-hover:translate-x-1" />
                        <span>Send Message</span>
                      </>
                    )}
                  </MagneticButton>
                </motion.div>

                {/* Status Message */}
                <AnimatePresence>
                  {formStatus === "sent" && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="text-center"
                    >
                      <p className="text-emerald-400 font-medium">
                        Thank you for your message! I'll get back to you within 24 hours.
                      </p>
                    </motion.div>
                  )}
                  {formStatus === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="text-center"
                    >
                      <p className="text-red-400 font-medium">
                        Something went wrong. Please try again or email me directly.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>

              {/* Alternative Contact Options */}
              <div className="mt-12 pt-8 border-t border-white/10">
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <MagneticButton onClick={copyEmail} className="group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl bg-white/5 px-6 py-3 font-semibold text-white ring-1 ring-white/10 transition-all hover:bg-white/10 hover:ring-cyan-400/50">
                    {copied ? <><Check className="h-5 w-5 text-emerald-400" /><span className="text-sm">Email Copied!</span></> : <><Copy className="h-5 w-5" /><span className="text-sm">Copy Email Address</span></>}
                  </MagneticButton>
                  
                  <motion.div whileHover={{ scale: 1.05 }} className="inline-flex items-center gap-2 rounded-full bg-white/5 px-6 py-3 text-sm text-slate-400 ring-1 ring-white/10">
                    <Clock className="h-4 w-4 text-cyan-400" />
                    <span>Average response time: 24 hours</span>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  NAVIGATION                                                         */
/* ------------------------------------------------------------------ */

function Navigation() {
  const [activeSection, setActiveSection] = useState("hero")
  const [isScrolled, setIsScrolled] = useState(false)
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      const sections = ["hero", "capabilities", "buildlog", "education", "work", "credentials", "contact"]
      const scrollPos = window.scrollY + 200
      for (const section of sections) { 
        const element = document.getElementById(section); 
        if (element && element.offsetTop <= scrollPos && element.offsetTop + element.offsetHeight > scrollPos) { 
          setActiveSection(section); 
          break 
        } 
      }
    }
    window.addEventListener("scroll", handleScroll); 
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])
  
  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }) }
  
  const navItems = [
    { id: "capabilities", label: "Skills", icon: Zap }, 
    { id: "buildlog", label: "Experience", icon: Briefcase },
    { id: "education", label: "Education", icon: GraduationCap }, 
    { id: "work", label: "Projects", icon: Rocket },
    { id: "credentials", label: "Certs", icon: Award }, 
    { id: "contact", label: "Contact", icon: Mail },
  ]
  
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }} 
      animate={{ y: 0, opacity: 1 }} 
      transition={{ duration: 0.6, ease: "easeOut" }} 
      className={cn(
        "fixed left-1/2 top-6 z-40 -translate-x-1/2 transition-all duration-300", 
        isScrolled ? "rounded-2xl bg-slate-900/90 px-6 py-3 shadow-2xl ring-1 ring-cyan-400/20 backdrop-blur-xl" : "bg-transparent px-6 py-3"
      )}
    >
      <div className="flex items-center gap-1">
        {navItems.map((item) => (
          <button 
            key={item.id} 
            onClick={() => scrollTo(item.id)} 
            className={cn(
              "group relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-300", 
              activeSection === item.id ? "bg-gradient-to-r from-cyan-400/10 to-purple-400/10 text-cyan-400" : "text-slate-400 hover:text-white"
            )}
          >
            <item.icon className={cn(
              "h-4 w-4 transition-transform group-hover:scale-110", 
              activeSection === item.id ? "text-cyan-400" : "text-slate-500"
            )} />
            <span className="hidden md:inline">{item.label}</span>
            {activeSection === item.id && (
              <motion.div 
                layoutId="activeNav" 
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400/10 to-purple-400/10" 
                transition={{ type: "spring", stiffness: 500, damping: 35 }} 
              />
            )}
          </button>
        ))}
      </div>
    </motion.nav>
  )
}

/* ------------------------------------------------------------------ */
/*  FOOTER                                                             */
/* ------------------------------------------------------------------ */

function Footer() {
  const socials = [
    { href: `mailto:${profile.email}`, label: "Email", Icon: Mail, gradient: "from-cyan-400 to-blue-400" },
    { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedinIcon, gradient: "from-blue-400 to-cyan-400" },
    { href: profile.links.github, label: "GitHub", Icon: GithubIcon, gradient: "from-purple-400 to-pink-400" },
  ]
  
  return (
    <motion.footer 
      initial={{ opacity: 0 }} 
      whileInView={{ opacity: 1 }} 
      viewport={{ once: true }} 
      className="relative mt-32 border-t border-white/10 pt-12 text-center"
    >
      <motion.div 
        whileHover={{ rotate: 360 }} 
        transition={{ duration: 0.6 }} 
        className="mx-auto -mt-9 mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-400 text-lg font-bold text-white shadow-lg shadow-cyan-400/25"
      >
        AA
      </motion.div>
      
      <p className="mb-1 font-display text-xl font-bold text-white">{profile.name}</p>
      <p className="mb-6 text-sm text-slate-400">{profile.role}</p>
      
      <div className="flex items-center justify-center gap-4">
        {socials.map(({ href, label, Icon, gradient }) => (
          <motion.a 
            key={label} 
            href={href} 
            target="_blank" 
            rel="noreferrer" 
            whileHover={{ y: -6, scale: 1.1 }} 
            whileTap={{ scale: 0.9 }} 
            aria-label={label} 
            className={`group relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-white/5 text-slate-400 ring-1 ring-white/10 transition-all hover:bg-gradient-to-br ${gradient} hover:text-white hover:shadow-lg`}
          >
            <Icon className="h-6 w-6 transition-transform group-hover:scale-110" />
          </motion.a>
        ))}
      </div>
      
      <motion.p 
        initial={{ opacity: 0 }} 
        whileInView={{ opacity: 1 }} 
        transition={{ delay: 0.5 }} 
        className="mt-8 pb-8 text-sm text-slate-600"
      >
        Built with React · Tailwind CSS · Framer Motion
      </motion.p>
    </motion.footer>
  )
}

/* ------------------------------------------------------------------ */
/*  APP                                                                */
/* ------------------------------------------------------------------ */

export default function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, mass: 0.1 })
  
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-slate-950">
      <motion.div 
        style={{ scaleX }} 
        className="fixed left-0 top-0 z-50 h-1 w-full origin-left bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400" 
      />
      <AnimatedBackground />
      <CustomCursor />
      <HireMeButton />
      <Navigation />
      
      <div className="relative z-10 mx-auto max-w-6xl px-6 pb-16">
        <Hero />
        <div className="space-y-32 py-16">
          <StatsCounter />
          <Skills />
          <Experience />
          <Education />
          <Projects />
          <Certifications />
          <Contact />
        </div>
        <Footer />
      </div>
    </main>
  )
}