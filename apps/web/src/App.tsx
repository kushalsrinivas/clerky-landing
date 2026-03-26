import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import {
  Scale,
  FileText,
  MessageSquare,
  Shield,
  Clock,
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

function DashboardScreen() {
  return (
    <div className="flex h-full w-full flex-col gap-2.5 bg-gradient-to-b from-[#0d1117] to-[#161b26] px-3 pt-7 pb-3">
      <div className="flex items-center justify-between text-[10px] text-white/40">
        <span>9:41</span>
        <span>●●●</span>
      </div>
      <p className="text-[13px] font-medium text-white/70">
        Good morning, Ravi 👋
      </p>
      <div className="rounded-lg border border-blue-500/20 bg-blue-500/10 p-2.5">
        <p className="text-[9px] tracking-widest text-blue-400 uppercase">
          Active Task
        </p>
        <p className="mt-1 text-[12px] font-semibold text-white">
          Research HC judgment — Land Acquisition
        </p>
        <p className="mt-0.5 text-[10px] text-white/40">
          Due in 18 hrs · ₹2,400 escrowed
        </p>
      </div>
      <div className="flex gap-1.5">
        <div className="flex-1 rounded-lg bg-white/5 p-2">
          <p className="text-[15px] font-bold text-emerald-400">12</p>
          <p className="text-[8px] text-white/35">Tasks done</p>
        </div>
        <div className="flex-1 rounded-lg bg-white/5 p-2">
          <p className="text-[15px] font-bold text-blue-400">₹18k</p>
          <p className="text-[8px] text-white/35">Earned</p>
        </div>
        <div className="flex-1 rounded-lg bg-white/5 p-2">
          <p className="text-[15px] font-bold text-white">4.9★</p>
          <p className="text-[8px] text-white/35">Rating</p>
        </div>
      </div>
      <div className="rounded-lg border border-amber-500/15 bg-amber-500/5 p-2.5">
        <p className="text-[9px] tracking-widest text-amber-400 uppercase">
          New Bid Request
        </p>
        <p className="mt-1 text-[12px] font-semibold text-white">
          Draft vakalatnama for civil suit
        </p>
        <p className="mt-0.5 text-[10px] text-white/40">
          3 bids · Deadline tomorrow
        </p>
      </div>
    </div>
  )
}

function TaskPostScreen() {
  return (
    <div className="flex h-full w-full flex-col gap-2 bg-[#0d1117] px-3 pt-7 pb-3">
      <p className="text-[12px] font-semibold text-white">Post a Task</p>
      <div className="rounded-md border border-blue-500/40 bg-white/5 p-2">
        <p className="text-[8px] text-white/30">Task title</p>
        <p className="text-[10px] text-white/80">
          HC case research — Section 34 IPC
        </p>
      </div>
      <div className="rounded-md border border-white/10 bg-white/5 p-2">
        <p className="text-[8px] text-white/30">Category</p>
        <p className="text-[10px] text-white/50">Legal Research</p>
      </div>
      <div className="rounded-md border border-white/10 bg-white/5 p-2">
        <p className="text-[8px] text-white/30">Budget</p>
        <p className="text-[10px] text-white/50">₹1,500 – ₹3,000</p>
      </div>
      <div className="flex flex-wrap gap-1">
        <span className="rounded border border-blue-500/20 bg-blue-500/10 px-2 py-0.5 text-[8px] text-blue-400">
          Research
        </span>
        <span className="rounded border border-blue-500/20 bg-blue-500/10 px-2 py-0.5 text-[8px] text-blue-400">
          Drafting
        </span>
        <span className="rounded border border-blue-500/20 bg-blue-500/10 px-2 py-0.5 text-[8px] text-blue-400">
          Urgent
        </span>
      </div>
      <div className="mt-auto rounded-md bg-blue-500 py-2 text-center text-[11px] font-bold text-white">
        Post Task →
      </div>
    </div>
  )
}

function BidsScreen() {
  return (
    <div className="flex h-full w-full flex-col gap-2 bg-[#0d1117] px-3 pt-7 pb-3">
      <p className="text-[12px] font-semibold text-white">3 Bids Received</p>
      {[
        {
          initials: "AK",
          name: "Aarav Kumar",
          rating: "4.9 · 87 tasks",
          price: "₹2,200",
          color: "bg-gradient-to-br from-emerald-400 to-emerald-800",
          top: true,
        },
        {
          initials: "PR",
          name: "Priya Rao",
          rating: "4.7 · 54 tasks",
          price: "₹2,500",
          color: "bg-gradient-to-br from-blue-400 to-blue-700",
          top: false,
        },
        {
          initials: "MS",
          name: "Meera Singh",
          rating: "4.8 · 120 tasks",
          price: "₹1,900",
          color: "bg-gradient-to-br from-amber-400 to-amber-700",
          top: false,
        },
      ].map((bid) => (
        <div
          key={bid.initials}
          className={`flex items-center gap-2 rounded-lg border p-2 ${bid.top ? "border-emerald-500/30 bg-emerald-500/5" : "border-white/7 bg-white/[0.03]"}`}
        >
          <div
            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white ${bid.color}`}
          >
            {bid.initials}
          </div>
          <div className="flex-1">
            <p className="text-[10px] font-semibold text-white">{bid.name}</p>
            <p className="text-[8px] text-white/40">⭐ {bid.rating}</p>
          </div>
          <p className="text-[11px] font-bold text-amber-300">{bid.price}</p>
        </div>
      ))}
    </div>
  )
}

function WorkspaceScreen() {
  return (
    <div className="flex h-full w-full flex-col gap-2 bg-[#0d1117] px-3 pt-7 pb-3">
      <p className="text-[10px] font-medium text-white/50">Workspace</p>
      <p className="text-[12px] font-semibold text-white">
        HC Case Research — IPC §34
      </p>
      <div className="flex items-center gap-1.5 rounded-md bg-white/5 px-2 py-1.5">
        <Clock className="h-3 w-3 text-white/40" />
        <span className="text-[9px] text-white/50">
          18 hrs remaining · ₹2,400
        </span>
      </div>
      <div className="flex gap-1.5">
        <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-blue-700 text-[8px] font-bold text-white">
          AK
        </div>
        <div className="rounded-tl-sm rounded-tr-lg rounded-br-lg bg-white/7 px-2 py-1.5 text-[9px] leading-relaxed text-white/75">
          Found 3 relevant judgments from 2021. Uploading now.
        </div>
      </div>
      <div className="flex flex-row-reverse gap-1.5">
        <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-700 text-[8px] font-bold text-white">
          R
        </div>
        <div className="rounded-tl-lg rounded-tr-sm rounded-bl-lg bg-blue-500/15 px-2 py-1.5 text-[9px] leading-relaxed text-white/75">
          Great, check the 2019 Bombay HC ruling too.
        </div>
      </div>
      <div className="mt-auto flex flex-col gap-1">
        {[
          { done: true, text: "Research IPC §34 precedents" },
          { done: true, text: "Review HC 2021 judgments" },
          { done: false, text: "Draft case summary" },
          { done: false, text: "Final review & delivery" },
        ].map((item) => (
          <div key={item.text} className="flex items-center gap-1.5 text-[9px]">
            <div
              className={`flex h-3 w-3 shrink-0 items-center justify-center rounded-sm border text-[7px] ${item.done ? "border-emerald-400 bg-emerald-400 text-white" : "border-white/20"}`}
            >
              {item.done && "✓"}
            </div>
            <span className={item.done ? "text-white/70" : "text-white/40"}>
              {item.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function PaymentScreen() {
  return (
    <div className="flex h-full w-full flex-col gap-2 bg-[#f8f9fa] px-3 pt-7 pb-3">
      <p className="text-[12px] font-bold text-gray-800">Escrow Payment</p>
      <div className="py-3 text-center">
        <span className="text-[24px] font-extrabold text-gray-900">₹2,400</span>
        <span className="ml-1 text-[13px] text-gray-400">INR</span>
      </div>
      {[
        { label: "Task", value: "HC Research — IPC §34" },
        { label: "Clerk", value: "Aarav Kumar" },
        { label: "Status", value: "✓ Work Approved", green: true },
        { label: "Platform fee", value: "₹120" },
      ].map((row) => (
        <div
          key={row.label}
          className="flex items-center justify-between border-b border-gray-200 py-1 text-[9px]"
        >
          <span className="text-gray-400">{row.label}</span>
          <span
            className={`font-semibold ${row.green ? "text-emerald-600" : "text-gray-700"}`}
          >
            {row.value}
          </span>
        </div>
      ))}
      <div className="mt-auto rounded-lg border border-emerald-300 bg-emerald-50 py-2 text-center text-[10px] font-semibold text-emerald-600">
        🔓 Funds released to clerk
      </div>
    </div>
  )
}

const STEPS = [
  {
    num: "01",
    tag: "Post & Get Bids",
    title: "Post a task. Get bids in hours.",
    desc: "Describe the work, set a deadline and budget. Verified clerks bid — you pick the best fit.",
    icon: FileText,
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
  },
  {
    num: "02",
    tag: "Collaborate",
    title: "Work together in a shared workspace.",
    desc: "Real-time chat, file sharing, checklists — everything in one place to get the job done.",
    icon: MessageSquare,
    color: "text-violet-400",
    bgColor: "bg-violet-500/10",
    borderColor: "border-violet-500/20",
  },
  {
    num: "03",
    tag: "Secure Payment",
    title: "Pay after. Protected by escrow.",
    desc: "Money is held safely until you approve the work. No risk. No surprises. Just results.",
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
    icon: Clock,
    title: "Deadline Tracking",
    desc: "Always-visible timers so nothing slips through.",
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
    title: "Verified Clerks",
    desc: "Every clerk is identity-verified and rated by peers.",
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
            <Scale className="h-6 w-6 text-blue-400" />
            <span className="font-['Syne',sans-serif] text-xl font-extrabold tracking-tight">
              Clerky<span className="text-blue-400">.</span>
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
              href="#security"
              className="text-sm text-white/50 transition hover:text-white"
            >
              Security
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="hidden text-sm text-white/60 transition hover:text-white sm:block"
            >
              Sign in
            </a>
            <a
              href="#cta"
              className="rounded-full bg-blue-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-400 hover:shadow-[0_0_24px_rgba(59,130,246,0.4)]"
            >
              Get Started
            </a>
          </div>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-16">
        {/* Background effects */}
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
                Legal Clerk Marketplace
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="font-['Syne',sans-serif] text-5xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl lg:text-7xl"
            >
              Professional
              <br />
              legal support,{" "}
              <span className="relative">
                <span className="bg-gradient-to-r from-blue-400 to-blue-500 bg-clip-text text-transparent">
                  on demand.
                </span>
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
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-6 text-lg leading-relaxed text-white/45 sm:text-xl"
            >
              Post tasks, get bids from verified clerks, collaborate in a secure
              workspace, and pay only when satisfied.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-8 flex flex-col gap-4 sm:flex-row"
            >
              <a
                href="#cta"
                className="group inline-flex items-center gap-2 rounded-full bg-blue-500 px-7 py-3.5 text-base font-bold text-white transition-all hover:bg-blue-400 hover:shadow-[0_0_40px_rgba(59,130,246,0.45)]"
              >
                Get Started Free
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
              <DashboardScreen />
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
              <p className="font-['Syne',sans-serif] text-3xl font-extrabold text-white sm:text-4xl">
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
                How it works
              </p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="mt-4 font-['Syne',sans-serif] text-3xl font-extrabold sm:text-4xl lg:text-5xl">
                Three steps to{" "}
                <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                  done.
                </span>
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
                      <TaskPostScreen />
                    </IPhoneMockup>
                  </div>
                  <div className="relative -translate-x-2 -rotate-3">
                    <IPhoneMockup className="h-[320px] w-[160px]">
                      <BidsScreen />
                    </IPhoneMockup>
                  </div>
                </div>,
                <div key="step1" className="flex items-center justify-center">
                  <IPhoneMockup className="h-[380px] w-[190px]">
                    <WorkspaceScreen />
                  </IPhoneMockup>
                </div>,
                <div key="step2" className="flex items-center justify-center">
                  <IPhoneMockup className="h-[380px] w-[190px]">
                    <PaymentScreen />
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
                      <span className="font-['Syne',sans-serif] text-7xl font-extrabold text-white/[0.04]">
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
                    <FadeUp delay={0.2}>
                      <h3 className="mt-4 font-['Syne',sans-serif] text-2xl leading-tight font-extrabold sm:text-3xl lg:text-4xl">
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
          <div className="mb-16 text-center">
            <FadeUp>
              <p className="text-xs font-medium tracking-[4px] text-blue-400 uppercase">
                Features
              </p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="mt-4 font-['Syne',sans-serif] text-3xl font-extrabold sm:text-4xl lg:text-5xl">
                Everything you need,{" "}
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  nothing you don't.
                </span>
              </h2>
            </FadeUp>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
                    Escrow
                  </span>
                </div>
              </FadeUp>
              <FadeUp delay={0.1}>
                <h2 className="mt-5 font-['Syne',sans-serif] text-3xl leading-tight font-extrabold sm:text-4xl lg:text-5xl">
                  Pay{" "}
                  <span className="bg-gradient-to-r from-emerald-400 to-emerald-500 bg-clip-text text-transparent">
                    after.
                  </span>
                  <br />
                  Always protected.
                </h2>
              </FadeUp>
              <FadeUp delay={0.2}>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-white/40">
                  Money is held safely in escrow until you approve the work. No
                  risk. No surprises. Funds are released only on your approval.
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
                  <PaymentScreen />
                </IPhoneMockup>
              </div>
            </ScaleUp>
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
              <h2 className="mt-4 font-['Syne',sans-serif] text-3xl font-extrabold sm:text-4xl">
                What our users say
              </h2>
            </FadeUp>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: "Adv. Raghav Mehta",
                role: "Corporate Lawyer, Mumbai",
                text: "Clerky has completely changed how I handle overflow work. I post a task, get bids within hours, and the quality has been outstanding.",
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
              <h2 className="font-['Syne',sans-serif] text-3xl font-extrabold sm:text-4xl lg:text-5xl">
                Built for{" "}
                <span className="bg-gradient-to-r from-blue-400 to-blue-500 bg-clip-text text-transparent">
                  lawyers
                </span>{" "}
                and{" "}
                <span className="bg-gradient-to-r from-amber-400 to-amber-500 bg-clip-text text-transparent">
                  clerks
                </span>
              </h2>
            </FadeUp>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <FadeUp>
              <div className="rounded-2xl border border-blue-500/10 bg-gradient-to-b from-blue-500/[0.04] to-transparent p-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10">
                  <Users className="h-6 w-6 text-blue-400" />
                </div>
                <h3 className="font-['Syne',sans-serif] text-xl font-bold">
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
                <h3 className="font-['Syne',sans-serif] text-xl font-bold">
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
            <Scale className="mx-auto h-14 w-14 text-blue-400/60" />
          </ScaleUp>

          <FadeUp delay={0.15}>
            <h2 className="mt-6 font-['Syne',sans-serif] text-4xl leading-tight font-extrabold sm:text-5xl lg:text-6xl">
              Legal work.
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-blue-500 bg-clip-text text-transparent">
                Done right.
              </span>
            </h2>
          </FadeUp>

          <FadeUp delay={0.25}>
            <p className="mt-4 text-lg text-white/40">
              For lawyers who value their time. For clerks who value their
              craft.
            </p>
          </FadeUp>

          <FadeUp delay={0.35}>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href="#"
                className="group inline-flex items-center gap-2.5 rounded-full bg-blue-500 px-8 py-4 text-lg font-bold text-white shadow-[0_0_40px_rgba(59,130,246,0.3)] transition-all hover:bg-blue-400 hover:shadow-[0_0_60px_rgba(59,130,246,0.5)]"
              >
                Get Started Free
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </FadeUp>

          <FadeIn delay={0.6}>
            <p className="mt-8 text-xs tracking-[3px] text-white/15 uppercase">
              clerky · legal clerk marketplace
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-white/[0.06] px-6 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-blue-400" />
            <span className="font-['Syne',sans-serif] text-base font-extrabold">
              Clerky<span className="text-blue-400">.</span>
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
            &copy; {new Date().getFullYear()} Clerky. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
