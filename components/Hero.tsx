"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Briefcase, Contact, FileText, Headset, MapPin, UserRound } from "lucide-react";

const serif = "font-[family-name:var(--font-source-serif)]";

const metrics = [
  { value: "6+", label: "Years" },
  { value: "250+", label: "Students" },
  { value: "100%", label: "Success" },
  { value: "75+", label: "Partners" },
];

const chips = [
  { label: "JLPT N5-N1", Icon: Contact, pos: "left-[12%] top-[44%]" },
  { label: "Native Teachers", Icon: UserRound, pos: "left-[36%] top-[36%]" },
  { label: "Job Placement", Icon: Briefcase, pos: "left-[20%] top-[76%]" },
  { label: "SSW Visa", Icon: FileText, pos: "left-[46%] top-[76%]" },
];

const pins = [
  { pos: "left-[29%] top-[24%]", size: 34, color: "text-[#ff6b57]" },
  { pos: "left-[41%] top-[33%]", size: 22, color: "text-[#ff6b57]" },
  { pos: "left-[45%] top-[44%]", size: 26, color: "text-[#c78a5a]" },
];

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function WaxSeal() {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-[0_6px_10px_rgba(0,0,0,0.45)]" aria-hidden>
      <defs>
        <radialGradient id="wax" cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#ef5a4a" />
          <stop offset="1" stopColor="#a8201a" />
        </radialGradient>
      </defs>
      <path
        d="M50 4 C58 4 62 10 70 10 C78 10 82 18 86 24 C92 30 98 34 96 42 C94 50 98 56 94 64 C90 72 84 76 78 82 C70 90 62 90 54 94 C46 98 38 92 30 90 C22 88 16 82 12 74 C8 66 4 60 6 52 C8 44 4 38 10 30 C16 22 20 16 28 12 C36 8 42 4 50 4 Z"
        fill="url(#wax)"
      />
      <circle cx="50" cy="50" r="34" fill="none" stroke="#ffb3a8" strokeOpacity="0.45" strokeWidth="1.5" />
      <text x="50" y="50" textAnchor="middle" fill="#ffe9e5" fontSize="19" fontWeight="800" fontFamily="inherit">100%</text>
      <text x="50" y="65" textAnchor="middle" fill="#ffd0c8" fontSize="9.5" fontWeight="700" letterSpacing="1" fontFamily="inherit">SUCCESS</text>
    </svg>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#101426] pt-24 pb-6 text-white"
    >
      {/* soft ambient glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-1/4 h-[28rem] w-[28rem] rounded-full bg-[#1a2a6c]/30 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-[26rem] w-[26rem] rounded-full bg-[#b5835a]/15 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-6">
        {/* ---------- Left column ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col"
        >
          <div className="flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#ff8a75]/40 bg-[#ff6b57]/10 px-4 py-1.5 text-xs font-medium text-[#ffd2c9]">
              <span className="h-2 w-2 rounded-full bg-[#ff6b57]" />
              2026 Intake Open
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#c78a5a]/40 bg-[#c78a5a]/10 px-4 py-1.5 text-xs font-medium text-[#f1d3b3]">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" />
              </svg>
              6 Years Excellence
            </span>
          </div>

          <h1 className={`${serif} mt-5 text-[clamp(2.5rem,7.2vh+1vw,4.75rem)] font-medium leading-[1.05] tracking-tight`}>
            <span className="block text-[#f3e6d8]">
              Your <em className="font-semibold not-italic text-[#ff7a66]">Gateway</em>
            </span>
            <span className="block text-[#d9a46f]">
              to <em className="italic">Japan</em>
            </span>
          </h1>

          <p className={`${serif} mt-4 text-[clamp(1.1rem,2.4vh+0.4vw,1.5rem)] text-[#d9b68a]`}>
            Hayabusa International Institute
          </p>

          <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-gray-300">
            Sri Lanka&apos;s <span className="text-[#ff8a75]">most trusted</span> Japanese language institute. Expert coaching for{" "}
            <span className="text-[#f1d3b3]">JLPT, JFT, SSW</span> exams with complete job placement support.
          </p>

          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="/register"
              className="group relative inline-flex items-center justify-between gap-4 overflow-hidden rounded-full bg-gradient-to-r from-[#e8503f] via-[#f2634f] to-[#ff8a6b] py-2 pl-7 pr-2 text-[15px] font-semibold text-white shadow-[0_10px_30px_-6px_rgba(255,107,87,0.65)] ring-1 ring-white/25 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_38px_-6px_rgba(255,107,87,0.85)]"
            >
              <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent" />
              <span className="relative">Start Your Journey</span>
              <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#e8503f] transition-transform duration-300 group-hover:translate-x-0.5">
                <Arrow />
              </span>
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full border border-[#c78a5a]/60 bg-white/[0.04] py-2 pl-2 pr-6 text-[15px] font-semibold text-[#f1d3b3] backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-[#e0a878] hover:bg-white/10"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c78a5a]/50 bg-[#c78a5a]/15 text-[#e0a878]">
                <Headset size={18} strokeWidth={1.8} />
              </span>
              Talk to Advisor
              <span className="text-[#e0a878] transition-transform duration-300 group-hover:translate-x-1"><Arrow /></span>
            </a>
          </div>

          {/* metrics bar */}
          <div className="mt-8 grid max-w-xl grid-cols-2 overflow-hidden rounded-2xl border border-[#c78a5a]/25 bg-gradient-to-br from-white/[0.06] to-white/[0.02] backdrop-blur sm:grid-cols-4">
            {metrics.map((m, i) => (
              <div
                key={m.label}
                className={`relative px-4 py-4 ${i > 0 ? "sm:border-l sm:border-[#c78a5a]/20" : ""} ${i >= 2 ? "border-t border-[#c78a5a]/20 sm:border-t-0" : ""} ${i % 2 === 1 ? "border-l border-[#c78a5a]/20 sm:border-l" : ""}`}
              >
                <span aria-hidden className="absolute left-4 top-0 h-0.5 w-6 bg-gradient-to-r from-[#ff7a66] to-[#d9a46f]" />
                <p className={`${serif} text-3xl font-medium leading-none text-[#f0c48f]`}>{m.value}</p>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-400">{m.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ---------- Right column ---------- */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="relative hidden aspect-video w-full max-h-[calc(100vh-8rem)] lg:-mr-8 lg:block"
        >
          <Image
            src="/backgrounds/hero-bg.png"
            alt="Road from Sri Lanka to Tokyo"
            fill
            priority
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_100%)]"
          />

          {/* map pins along the road */}
          {pins.map((pin, i) => (
            <MapPin
              key={i}
              size={pin.size}
              strokeWidth={1.5}
              className={`absolute ${pin.pos} ${pin.color} -translate-x-1/2 -translate-y-full fill-current drop-shadow-[0_4px_6px_rgba(0,0,0,0.5)]`}
              aria-hidden
            />
          ))}

          {/* feature chips: icon tile + pointer + label */}
          {chips.map(({ label, Icon, pos }) => (
            <div
              key={label}
              className={`absolute ${pos} flex -translate-x-1/2 flex-col items-center text-center`}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#f1d3b3]/70 xl:h-12 xl:w-12 bg-[#101426]/95 text-[#ffcf9e] shadow-[0_0_18px_rgba(255,160,100,0.45),0_8px_18px_rgba(0,0,0,0.5)]">
                <Icon size={24} strokeWidth={1.8} />
              </span>
              <span aria-hidden className="h-0 w-0 border-x-[6px] border-t-[7px] border-x-transparent border-t-[#ff6b57]" />
              <span className="mt-1.5 whitespace-nowrap rounded-full border border-white/20 bg-[#101426]/90 px-2 py-0.5 text-[11px] font-bold text-white shadow-lg xl:px-2.5 xl:py-1 xl:text-[13px]">
                {label}
              </span>
            </div>
          ))}

          {/* Certified Academy bronze card */}
          <div className="absolute right-[3%] top-[10%] w-[34%] rotate-[3deg] rounded-xl bg-gradient-to-br from-[#e2bb95] via-[#c08d62] to-[#8f5f3d] p-4 text-[#2a1a10] shadow-[0_18px_40px_rgba(0,0,0,0.5)] ring-1 ring-[#f1d3b3]/50">
            <div className="absolute inset-0 rounded-xl bg-[repeating-linear-gradient(115deg,rgba(255,255,255,0.07)_0_2px,transparent_2px_6px)]" />
            <div className="relative">
              <div className="flex items-start justify-between">
                <p className={`${serif} text-[13px] font-semibold leading-tight tracking-wide`}>
                  CERTIFIED<br />ACADEMY
                </p>
                <span className="h-5 w-5 rounded-full border-2 border-[#2a1a10]/50" />
              </div>
              <p className="mt-3 text-[11px] font-medium">JLPT N5-N1 Center</p>
              <p className="mt-2 text-[9px] uppercase tracking-wider opacity-70">License Number</p>
              <p className="text-[11px] font-bold">No. 3530</p>
              <p className="mt-2 text-[9px] uppercase tracking-wider opacity-70">Authorized for</p>
              <p className="text-[11px] font-semibold leading-snug">Native Faculty &amp; SSW Visa Programs</p>
              <div className="mt-3 h-4 bg-[repeating-linear-gradient(90deg,#2a1a10_0_1px,transparent_1px_4px)] opacity-60" />
            </div>
            <motion.div
              initial={{ scale: 0.6, opacity: 0, rotate: -20 }}
              animate={{ scale: 1, opacity: 1, rotate: -8 }}
              transition={{ delay: 0.7, type: "spring", stiffness: 140, damping: 12 }}
              className="absolute -bottom-7 -left-6 h-[72px] w-[72px]"
            >
              <WaxSeal />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
