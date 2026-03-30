import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import {
  Scale,
  FileText,
  MessageSquare,
  Shield,
  Star,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Users,
  Zap,
  Lock,
  BadgeCheck,
  Upload,
  ListChecks,
  Bell,
  AlertTriangle,
  ClipboardList,
  Building2,
} from "lucide-react"

function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-60px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 0.68, 0, 1.1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-40px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function ScaleUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-60px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={
        isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }
      }
      transition={{
        duration: 0.7,
        delay,
        ease: [0.34, 1.56, 0.64, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function IPhoneMockup({
  children,
  className = "",
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={`relative flex-shrink-0 overflow-hidden rounded-[40px] bg-[#1a1a1e] shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.15),0_30px_80px_rgba(0,0,0,0.6),0_0_0_6px_#111] ${className}`}
    >
      <div className="absolute top-[8px] left-1/2 z-10 h-[20px] w-[72px] -translate-x-1/2 rounded-b-2xl bg-[#0c1018]" />
      <div className="absolute inset-0 overflow-hidden rounded-[40px]">
        {children}
      </div>
    </div>
  )
}

function ScreenImage({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      className="h-full w-full object-cover object-top"
    />
  )
}

function WaitlistForm() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  return submitted ? (
    <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.06] px-6 py-3.5">
      <CheckCircle2 className="h-5 w-5 text-emerald-400" />
      <span className="text-base font-medium text-emerald-400">
        You're on the list!
      </span>
    </div>
  ) : (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        if (email.trim()) setSubmitted(true)
      }}
      className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@lawfirm.com"
        className="flex-1 rounded-full border border-white/10 bg-white/5 px-5 py-3.5 text-base text-white placeholder-white/30 transition outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20"
      />
      <button
        type="submit"
        className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-blue-500 px-7 py-3.5 text-base font-bold text-white transition-all hover:bg-blue-400 hover:shadow-[0_0_40px_rgba(59,130,246,0.45)]"
      >
        Join Waitlist
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  )
}

const NOTIFICATIONS = [
  {
    icon: Building2,
    app: "Cleriko · Case Board",
    dotColor: "bg-blue-500",
    title: "WP 4798/2022 — Hall 5, Sl. 42",
    msg: "Your case is now listed. Bench 10 is in session. Be ready.",
    time: "Just now",
    borderColor: "border-l-blue-500",
  },
  {
    icon: AlertTriangle,
    app: "Cleriko · Urgent",
    dotColor: "bg-red-500",
    title: "RSA 728/2022 — called next",
    msg: "Your matter is 2nd on the list. Hall 13, Bench 1. Move now.",
    time: "2 min ago",
    borderColor: "border-l-red-500",
  },
  {
    icon: ClipboardList,
    app: "Cleriko · Watchlist",
    dotColor: "bg-amber-500",
    title: "CRL.P 3993/2026 — added to board",
    msg: "Dharwad bench. Sl. 58, List 2. Hearing expected after 11:30 AM.",
    time: "14 min ago",
    borderColor: "border-l-amber-500",
  },
  {
    icon: CheckCircle2,
    app: "Cleriko · Update",
    dotColor: "bg-emerald-500",
    title: "WP 8831/2026 — order passed",
    msg: "Case disposed. Check the board for the full order details.",
    time: "32 min ago",
    borderColor: "border-l-emerald-500",
  },
]

const STEPS = [
  {
    num: "01",
    tag: "Post & Get Matched",
    hookline: "A verified clerk is assigned to your task — instantly.",
    title: "Post a task. Clerk assigned in minutes.",
    desc: "Describe the work, set a deadline. Our system matches you with the best available verified clerk automatically — you just approve and pay after delivery.",
    icon: FileText,
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
  },
  {
    num: "02",
    tag: "Shared Workspace",
    hookline: "Everything. One place.",
    title: "Work together in a shared workspace.",
    desc: "Real-time chat, file sharing, checklists — everything in one place to get the job done. End-to-end encrypted.",
    icon: MessageSquare,
    color: "text-violet-400",
    bgColor: "bg-violet-500/10",
    borderColor: "border-violet-500/20",
  },
  {
    num: "03",
    tag: "Secure Payment",
    hookline: "Secure escrow. Always.",
    title: "Pay after. Protected by escrow.",
    desc: "Money held safely until you approve the work. No risk. No surprises. Full control. Funds released only on your approval.",
    icon: Shield,
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/20",
  },
]

const FEATURES = [
  {
    icon: MessageSquare,
    title: "Real-time Chat",
    desc: "End-to-end encrypted messaging with your assigned clerk.",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    icon: ListChecks,
    title: "Task Checklists",
    desc: "Track every step of the work with live progress.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    icon: Upload,
    title: "Secure File Sharing",
    desc: "Upload and share legal documents safely.",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  {
    icon: Bell,
    title: "Instant Alerts",
    desc: "Zero delay push notifications. Free, forever.",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
  },
  {
    icon: Lock,
    title: "Escrow Protection",
    desc: "Funds released only when you approve the work.",
    color: "text-rose-400",
    bg: "bg-rose-500/10",
  },
  {
    icon: BadgeCheck,
    title: "Rate & Review",
    desc: "Build real trust through verified ratings and reviews.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
]

const STATS = [
  { value: "500+", label: "Verified Clerks" },
  { value: "12,000+", label: "Tasks Completed" },
  { value: "4.8★", label: "Avg. Rating" },
  { value: "₹2Cr+", label: "Paid Securely" },
]

export function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070A12] font-['DM_Sans',sans-serif] text-white antialiased">
      {/* ===== NAVBAR ===== */}
      <nav className="fixed top-0 right-0 left-0 z-50 border-b border-white/[0.06] bg-[#070A12]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#" className="flex items-center gap-2.5">
            <img
              src="/logo.png"
              alt="Cleriko"
              className="h-7 w-auto opacity-80 brightness-0 invert"
            />
            <span className="font-['Playfair_Display',serif] text-xl font-bold tracking-tight">
              Cleriko<span className="text-blue-400">.</span>
            </span>
          </a>
          <div className="hidden items-center gap-8 md:flex">
            <a
              href="#how"
              className="text-sm text-white/50 transition hover:text-white"
            >
              How it works
            </a>
            <a
              href="#features"
              className="text-sm text-white/50 transition hover:text-white"
            >
              Features
            </a>
            <a
              href="#court"
              className="text-sm text-white/50 transition hover:text-white"
            >
              Court Alerts
            </a>
            <a
              href="#security"
              className="text-sm text-white/50 transition hover:text-white"
            >
              Security
            </a>
          </div>
          <a
            href="#cta"
            className="rounded-full bg-blue-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-400 hover:shadow-[0_0_24px_rgba(59,130,246,0.4)]"
          >
            Join Waitlist
          </a>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-16">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-[-20%] left-[-15%] h-[600px] w-[600px] rounded-full bg-blue-500/[0.08] blur-[120px]" />
          <div className="absolute right-[-10%] bottom-[-10%] h-[500px] w-[500px] rounded-full bg-violet-600/[0.06] blur-[100px]" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(59,130,246,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.3) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-16 lg:flex-row lg:items-center lg:gap-20">
          <div className="flex max-w-xl flex-1 flex-col items-center text-center lg:items-start lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/[0.06] px-4 py-1.5"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400" />
              <span className="text-xs font-medium tracking-[3px] text-blue-400 uppercase">
                Legal Infrastructure
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="font-['Playfair_Display',serif] text-5xl leading-[1.1] font-bold tracking-tight sm:text-6xl lg:text-7xl"
            >
              Meet the platform
              <br />
              lawyers{" "}
              <span className="relative">
                <em className="bg-gradient-to-r from-blue-400 to-blue-500 bg-clip-text text-transparent">
                  didn't know
                </em>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: 1.2,
                    ease: [0.22, 0.68, 0, 1.2],
                  }}
                  className="absolute -bottom-1 left-0 h-1 w-full origin-left rounded-full bg-blue-500"
                />
              </span>
              <br />
              they needed.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-6 text-lg leading-relaxed text-white/45 sm:text-xl"
            >
              Legal work, delegated instantly. Post tasks, get matched with
              verified clerks, and pay only when satisfied.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.06] px-4 py-1.5"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              <span className="text-xs font-medium text-emerald-400">
                Never miss a case update
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="mt-8 flex flex-col gap-4 sm:flex-row"
            >
              <a
                href="#cta"
                className="group inline-flex items-center gap-2 rounded-full bg-blue-500 px-7 py-3.5 text-base font-bold text-white transition-all hover:bg-blue-400 hover:shadow-[0_0_40px_rgba(59,130,246,0.45)]"
              >
                Join Waitlist
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#how"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-7 py-3.5 text-base font-medium text-white/70 transition hover:border-white/20 hover:text-white"
              >
                See How it Works
                <ChevronDown className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.9,
              delay: 0.3,
              ease: [0.22, 0.68, 0, 1.1],
            }}
            className="relative flex-shrink-0"
          >
            <div className="absolute -bottom-4 left-1/2 h-16 w-48 -translate-x-1/2 rounded-[50%] bg-blue-500/20 blur-[30px]" />
            <IPhoneMockup className="h-[420px] w-[210px]">
              <ScreenImage
                src="/ss-dashboard-watchlist.png"
                alt="Cleriko dashboard"
              />
            </IPhoneMockup>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="h-6 w-6 animate-bounce text-white/20" />
        </motion.div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section className="relative border-y border-white/[0.06] bg-white/[0.02]">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 px-6 py-12 sm:py-16 md:grid-cols-4">
          {STATS.map((stat, i) => (
            <FadeUp key={stat.label} delay={i * 0.1} className="text-center">
              <p className="font-['Playfair_Display',serif] text-3xl font-bold text-white sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-white/40">{stat.label}</p>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section id="how" className="relative px-6 py-24 sm:py-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-blue-500/[0.04] blur-[100px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="mb-16 text-center sm:mb-20">
            <FadeUp>
              <p className="text-xs font-medium tracking-[4px] text-blue-400 uppercase">
                Most people don't know this
              </p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="mt-4 font-['Playfair_Display',serif] text-3xl font-bold sm:text-4xl lg:text-5xl">
                Three steps to{" "}
                <em className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                  done.
                </em>
              </h2>
            </FadeUp>
          </div>

          <div className="flex flex-col gap-24 lg:gap-32">
            {STEPS.map((step, i) => {
              const phones = [
                <div
                  key="step0"
                  className="relative flex items-center justify-center"
                >
                  <div className="absolute translate-x-10 rotate-6 opacity-60">
                    <IPhoneMockup className="h-[320px] w-[160px]">
                      <ScreenImage
                        src="/ss-select-service.png"
                        alt="Select service"
                      />
                    </IPhoneMockup>
                  </div>
                  <div className="relative -translate-x-2 -rotate-3">
                    <IPhoneMockup className="h-[320px] w-[160px]">
                      <ScreenImage
                        src="/ss-onboarding-clerky.png"
                        alt="Cleriko onboarding"
                      />
                    </IPhoneMockup>
                  </div>
                </div>,
                <div key="step1" className="flex items-center justify-center">
                  <IPhoneMockup className="h-[380px] w-[190px]">
                    <ScreenImage
                      src="/ss-clerk-dashboard.png"
                      alt="Clerk workspace"
                    />
                  </IPhoneMockup>
                </div>,
                <div key="step2" className="flex items-center justify-center">
                  <IPhoneMockup className="h-[380px] w-[190px]">
                    <ScreenImage src="/ss-payment.png" alt="Escrow payment" />
                  </IPhoneMockup>
                </div>,
              ]

              const isReversed = i % 2 === 1

              return (
                <div
                  key={step.num}
                  className={`flex flex-col items-center gap-12 lg:gap-20 ${isReversed ? "lg:flex-row-reverse" : "lg:flex-row"}`}
                >
                  <div className="max-w-md flex-1">
                    <FadeUp>
                      <span className="font-['Playfair_Display',serif] text-7xl font-bold text-white/[0.04]">
                        {step.num}
                      </span>
                    </FadeUp>
                    <FadeUp delay={0.1}>
                      <div
                        className={`mt-2 inline-flex items-center gap-2 rounded-full border ${step.borderColor} ${step.bgColor} px-3 py-1`}
                      >
                        <step.icon className={`h-3.5 w-3.5 ${step.color}`} />
                        <span
                          className={`text-xs font-medium tracking-[3px] uppercase ${step.color}`}
                        >
                          {step.tag}
                        </span>
                      </div>
                    </FadeUp>
                    <FadeUp delay={0.15}>
                      <p className="mt-3 text-sm font-medium text-blue-400/80">
                        {step.hookline}
                      </p>
                    </FadeUp>
                    <FadeUp delay={0.2}>
                      <h3 className="mt-3 font-['Playfair_Display',serif] text-2xl leading-tight font-bold sm:text-3xl lg:text-4xl">
                        {step.title}
                      </h3>
                    </FadeUp>
                    <FadeUp delay={0.3}>
                      <p className="mt-4 text-base leading-relaxed text-white/40 sm:text-lg">
                        {step.desc}
                      </p>
                    </FadeUp>
                  </div>
                  <div className="flex-1">
                    <ScaleUp delay={0.2}>{phones[i]}</ScaleUp>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ===== FEATURES GRID ===== */}
      <section id="features" className="relative px-6 py-24 sm:py-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute right-0 bottom-0 h-[500px] w-[500px] rounded-full bg-violet-500/[0.04] blur-[100px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl">
          <div className="mb-6 text-center">
            <FadeUp>
              <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full bg-white/[0.05] px-4 py-1.5">
                <Zap className="h-3.5 w-3.5 text-amber-400" />
                <span className="text-xs font-semibold tracking-[2px] text-white/60 uppercase">
                  The real game changer
                </span>
              </div>
            </FadeUp>
            <FadeUp>
              <p className="text-xs font-medium tracking-[4px] text-blue-400 uppercase">
                Shared Workspace
              </p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="mt-4 font-['Playfair_Display',serif] text-3xl font-bold sm:text-4xl lg:text-5xl">
                Everything you need.{" "}
                <em className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  One place.
                </em>
              </h2>
            </FadeUp>
          </div>

          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f, i) => (
              <FadeUp key={f.title} delay={i * 0.08}>
                <div className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-all hover:border-white/[0.12] hover:bg-white/[0.04]">
                  <div
                    className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${f.bg}`}
                  >
                    <f.icon className={`h-5 w-5 ${f.color}`} />
                  </div>
                  <h3 className="text-base font-semibold text-white">
                    {f.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/40">
                    {f.desc}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ESCROW SECURITY ===== */}
      <section
        id="security"
        className="relative overflow-hidden px-6 py-24 sm:py-32"
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/[0.04] blur-[120px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl">
          <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-20">
            <div className="flex-1">
              <FadeUp>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.06] px-3 py-1">
                  <Shield className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-xs font-medium tracking-[3px] text-emerald-400 uppercase">
                    Wait till you see this
                  </span>
                </div>
              </FadeUp>
              <FadeUp delay={0.1}>
                <h2 className="mt-5 font-['Playfair_Display',serif] text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl">
                  Pay{" "}
                  <em className="bg-gradient-to-r from-emerald-400 to-emerald-500 bg-clip-text text-transparent">
                    after.
                  </em>
                  <br />
                  Secure escrow. Always.
                </h2>
              </FadeUp>
              <FadeUp delay={0.2}>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-white/40">
                  Money held safely until you approve the work. No risk. No
                  surprises. Full control. Funds released only on your approval.
                </p>
              </FadeUp>
              <FadeUp delay={0.3}>
                <div className="mt-8 flex flex-col gap-3">
                  {[
                    "Funds held securely until work is approved",
                    "Automatic refund if deadline is missed",
                    "Transparent platform fee, no hidden charges",
                    "Razorpay-powered payment processing",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span className="text-sm text-white/60">{item}</span>
                    </div>
                  ))}
                </div>
              </FadeUp>
            </div>

            <ScaleUp delay={0.2} className="flex-shrink-0">
              <div className="relative">
                <div className="absolute -inset-8 rounded-full bg-emerald-500/[0.08] blur-[50px]" />
                <IPhoneMockup className="relative h-[400px] w-[200px]">
                  <ScreenImage src="/ss-payment1.png" alt="Escrow payment" />
                </IPhoneMockup>
              </div>
            </ScaleUp>
          </div>
        </div>
      </section>

      {/* ===== COURT DISPLAY BOARD ALERTS ===== */}
      <section
        id="court"
        className="relative overflow-hidden px-6 py-24 sm:py-32"
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-blue-500/[0.04] blur-[100px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-20">
            <div className="flex-1">
              <FadeUp>
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/[0.06] px-3 py-1">
                  <Bell className="h-3.5 w-3.5 text-blue-400" />
                  <span className="text-xs font-medium tracking-[3px] text-blue-400 uppercase">
                    Never miss a hearing
                  </span>
                </div>
              </FadeUp>
              <FadeUp delay={0.1}>
                <h2 className="mt-5 font-['Playfair_Display',serif] text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl">
                  Your court.
                  <br />
                  <em className="bg-gradient-to-r from-blue-400 to-blue-500 bg-clip-text text-transparent">
                    Live on your phone.
                  </em>
                </h2>
              </FadeUp>
              <FadeUp delay={0.2}>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-white/40">
                  Add any case to your watchlist. The moment it appears on a
                  court display board — across Bengaluru, Dharwad, or Kalaburagi
                  — you get an instant alert. Free, forever.
                </p>
              </FadeUp>
              <FadeUp delay={0.3}>
                <div className="mt-8 flex flex-col gap-4">
                  {[
                    {
                      icon: Building2,
                      title: "Live court display board",
                      desc: "Scraped in real-time, multiple benches",
                    },
                    {
                      icon: Bell,
                      title: "Instant case alerts",
                      desc: "Push · Email · SMS — your choice",
                    },
                    {
                      icon: ClipboardList,
                      title: "Personal watchlist",
                      desc: "Track hall, stage, bench — all in one place",
                    },
                  ].map((feat) => (
                    <div key={feat.title} className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.05]">
                        <feat.icon className="h-4 w-4 text-blue-400" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {feat.title}
                        </p>
                        <p className="text-sm text-white/40">{feat.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </FadeUp>
            </div>

            <div className="flex-1">
              <div className="flex flex-col gap-3">
                {NOTIFICATIONS.map((notif, i) => (
                  <FadeUp key={notif.title} delay={i * 0.15}>
                    <div
                      className={`rounded-xl border border-l-[3px] border-white/[0.06] ${notif.borderColor} bg-white/[0.02] p-4 transition-all hover:bg-white/[0.04]`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.05]">
                          <notif.icon className="h-4 w-4 text-white/50" />
                        </div>
                        <div className="flex-1">
                          <div className="mb-1 flex items-center gap-1.5">
                            <span
                              className={`h-[5px] w-[5px] animate-pulse rounded-full ${notif.dotColor}`}
                            />
                            <span className="text-[10px] tracking-wider text-white/30 uppercase">
                              {notif.app}
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-white">
                            {notif.title}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-white/40">
                            {notif.msg}
                          </p>
                          <p className="mt-1 text-[10px] text-white/20">
                            {notif.time}
                          </p>
                        </div>
                      </div>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SOCIAL PROOF ===== */}
      <section className="relative border-y border-white/[0.06] bg-white/[0.02] px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-5xl">
          <div className="mb-16 text-center">
            <FadeUp>
              <p className="text-xs font-medium tracking-[4px] text-blue-400 uppercase">
                Trusted by lawyers
              </p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="mt-4 font-['Playfair_Display',serif] text-3xl font-bold sm:text-4xl">
                What our users say
              </h2>
            </FadeUp>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: "Adv. Raghav Mehta",
                role: "Corporate Lawyer, Mumbai",
                text: "Cleriko has completely changed how I handle overflow work. I post a task, get bids within hours, and the quality has been outstanding.",
              },
              {
                name: "Priya Subramanian",
                role: "Legal Clerk, Bangalore",
                text: "As a clerk, the escrow system gives me confidence that I'll always be paid for my work. The workspace makes collaboration seamless.",
              },
              {
                name: "Adv. Karan Singh",
                role: "Litigation Lawyer, Delhi",
                text: "The verified clerk profiles and rating system mean I can trust who I'm working with. Game-changer for court deadline rushes.",
              },
            ].map((t, i) => (
              <FadeUp key={t.name} delay={i * 0.1}>
                <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6">
                  <div className="mb-4 flex gap-1">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star
                        key={j}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-white/50">
                    "{t.text}"
                  </p>
                  <div className="mt-5 flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-blue-700 text-xs font-bold text-white">
                      {t.name.split(" ").slice(-1)[0]?.[0]}
                      {t.name.split(" ").slice(-2)[0]?.[0]}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {t.name}
                      </p>
                      <p className="text-xs text-white/35">{t.role}</p>
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FOR LAWYERS & CLERKS ===== */}
      <section className="relative px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-5xl">
          <div className="mb-16 text-center">
            <FadeUp>
              <h2 className="font-['Playfair_Display',serif] text-3xl font-bold sm:text-4xl lg:text-5xl">
                Built for{" "}
                <em className="bg-gradient-to-r from-blue-400 to-blue-500 bg-clip-text text-transparent">
                  lawyers
                </em>{" "}
                and{" "}
                <em className="bg-gradient-to-r from-amber-400 to-amber-500 bg-clip-text text-transparent">
                  clerks
                </em>
              </h2>
            </FadeUp>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <FadeUp>
              <div className="rounded-2xl border border-blue-500/10 bg-gradient-to-b from-blue-500/[0.04] to-transparent p-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10">
                  <Users className="h-6 w-6 text-blue-400" />
                </div>
                <h3 className="font-['Playfair_Display',serif] text-xl font-bold">
                  For Lawyers
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {[
                    "Post tasks with detailed requirements",
                    "Review bids from verified clerks",
                    "Collaborate in a shared workspace",
                    "Pay only when work is approved",
                    "Rate and build trusted relationships",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-white/50"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>
            <FadeUp delay={0.15}>
              <div className="rounded-2xl border border-amber-500/10 bg-gradient-to-b from-amber-500/[0.04] to-transparent p-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10">
                  <Zap className="h-6 w-6 text-amber-400" />
                </div>
                <h3 className="font-['Playfair_Display',serif] text-xl font-bold">
                  For Clerks
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {[
                    "Browse and bid on available tasks",
                    "Showcase your skills with a verified profile",
                    "Earn reliably with escrow-backed payments",
                    "Build reputation through ratings",
                    "Work flexibly from anywhere in India",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-white/50"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section
        id="cta"
        className="relative overflow-hidden px-6 py-24 sm:py-32"
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070A12] via-[#0d1525] to-[#070A12]" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.05'/%3E%3C/svg%3E\")",
          }}
        />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <ScaleUp>
            <div className="mx-auto flex items-center justify-center gap-3">
              <img
                src="/logo.png"
                alt="Cleriko"
                className="h-14 w-auto opacity-60 brightness-0 invert"
              />
              <span className="font-['Playfair_Display',serif] text-4xl font-bold text-white">
                Cleriko<span className="text-blue-400">.</span>
              </span>
            </div>
          </ScaleUp>

          <FadeUp delay={0.1}>
            <p className="mt-6 text-xs font-medium tracking-[4px] text-blue-400 uppercase">
              Legal work, reimagined
            </p>
          </FadeUp>

          <FadeUp delay={0.15}>
            <h2 className="mt-4 font-['Playfair_Display',serif] text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
              Delegate instantly.
              <br />
              <em className="bg-gradient-to-r from-blue-400 to-blue-500 bg-clip-text text-transparent">
                Get it done.
              </em>
            </h2>
          </FadeUp>

          <FadeUp delay={0.25}>
            <p className="mt-4 text-lg text-white/40">
              India's first verified clerk marketplace for lawyers.
            </p>
          </FadeUp>

          <FadeUp delay={0.3}>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {[
                { label: "Verified clerks", color: "bg-emerald-500" },
                { label: "Escrow protected", color: "bg-blue-500" },
                { label: "Case board alerts", color: "bg-amber-500" },
              ].map((chip) => (
                <div
                  key={chip.label}
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] px-4 py-1.5"
                >
                  <span
                    className={`h-[5px] w-[5px] rounded-full ${chip.color}`}
                  />
                  <span className="text-xs text-white/50">{chip.label}</span>
                </div>
              ))}
            </div>
          </FadeUp>

          <FadeUp delay={0.4}>
            <div className="mt-10 flex justify-center">
              <WaitlistForm />
            </div>
          </FadeUp>

          <FadeIn delay={0.6}>
            <p className="mt-8 text-xs tracking-[3px] text-white/15 uppercase">
              cleriko · legal clerk marketplace
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-white/[0.06] px-6 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="Cleriko"
              className="h-5 w-auto opacity-60 brightness-0 invert"
            />
            <span className="font-['Playfair_Display',serif] text-base font-bold">
              Cleriko<span className="text-blue-400">.</span>
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-xs text-white/35 transition hover:text-white/60"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-xs text-white/35 transition hover:text-white/60"
            >
              Terms
            </a>
            <a
              href="#"
              className="text-xs text-white/35 transition hover:text-white/60"
            >
              Contact
            </a>
          </div>
          <p className="text-xs text-white/20">
            &copy; {new Date().getFullYear()} Cleriko. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
