"use client";

import { motion } from "framer-motion";
import type { CSSProperties } from "react";

const features = [
  {
    icon: "🎓",
    title: "Expert Faculty",
    description: "Our lead instructors are highly qualified, having successfully cleared the JLPT N1 and N2 levels.",
  },
  {
    icon: "🇯🇵",
    title: "Native Supervision",
    description: "All our curriculum and teaching methodologies are conducted under the direct supervision of Japanese native educators to ensure linguistic accuracy.",
  },
  {
    icon: "📝",
    title: "Exam Excellence",
    description: "We provide specialized coaching for JLPT and JFT exams, ensuring our students are fully prepared for success.",
  },
  {
    icon: "💼",
    title: "Career Success",
    description: "Beyond just language, we specialize in preparing candidates for Japanese job interviews and offer direct job introductions.",
  },
];

const stats = [
  { number: "500+", label: "Students Placed", color: "#0d1d50" },
  { number: "95%", label: "Success Rate", color: "#e63946" },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 bg-white px-4 overflow-hidden">
      {/* Background decorative blobs */}
      <div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #0d1d50, transparent)" }}
      />
      <div
        className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #e63946, transparent)" }}
      />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* ── Section Label ── */}
        <div
          className="hb-reveal flex justify-center mb-4"
          style={{ "--hb-y": "-16px" } as CSSProperties}
        >
          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border"
            style={{ color: "#0d1d50", borderColor: "#0d1d5030", background: "#0d1d5008" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            Who We Are
          </span>
        </div>

        {/* ── Main Headline ── */}
        <h2
          className="hb-reveal text-4xl md:text-6xl font-black text-center mb-16 leading-tight"
          style={{ color: "#0d1d50", "--hb-y": "20px", animationDelay: "0.1s" } as CSSProperties}
        >
          About{" "}
          <span className="relative inline-block">
            Us
            <span
              className="hb-reveal-line absolute bottom-1 left-0 w-full h-1 rounded-full origin-left"
              style={{ background: "#e63946", animationDelay: "0.5s" }}
            />
          </span>
        </h2>

        {/* ── Top Grid ── */}
        <div className="grid lg:grid-cols-2 gap-10 mb-24">

          {/* Left – Brand Card */}
          <div
            className="hb-reveal"
            style={{ "--hb-x": "-50px", "--hb-y": "0px" } as CSSProperties}
          >
            <div
              className="relative h-full rounded-3xl p-8 overflow-hidden shadow-xl border"
              style={{
                background: "linear-gradient(135deg, #0d1d50 0%, #1a3580 60%, #0d1d50 100%)",
                borderColor: "#ffffff15",
              }}
            >
              {/* Decorative circles */}
              <div
                className="absolute -top-10 -right-10 w-48 h-48 rounded-full opacity-10"
                style={{ background: "radial-gradient(circle, #ffffff, transparent)" }}
              />
              <div
                className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full opacity-10"
                style={{ background: "radial-gradient(circle, #e63946, transparent)" }}
              />

              <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start gap-6 h-full">
                {/* Logo */}
                <div
                  className="hb-reveal flex-shrink-0"
                  style={{ "--hb-s": "0.7", "--hb-y": "0px", animationDelay: "0.2s" } as CSSProperties}
                >
                  <div className="w-24 h-24 rounded-2xl shadow-2xl overflow-hidden ring-4 ring-white/20 flex items-center justify-center bg-white">
                    <img
                      src="/favicon.ico"
                      alt="Hayabusa Logo"
                      className="w-16 h-16 object-contain"
                    />
                  </div>
                </div>

                {/* Text */}
                <div className="text-center sm:text-left">
                  <h3 className="text-xl md:text-2xl font-black text-white leading-tight mb-1">
                    HAYABUSA INTERNATIONAL INSTITUTE
                  </h3>
                  <p className="text-blue-200 font-semibold mb-4">Your Gateway to Japan</p>
                  <span
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold text-white/80 border border-white/20"
                    style={{ background: "#ffffff15" }}
                  >
                    ✓ Established in 2020
                  </span>
                  <p className="mt-4 text-white/70 text-sm leading-relaxed">
                    Leverage our years of experience in Japan to turn your career goals into reality with expert cultural and professional guidance.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right – Stats */}
          <div className="grid sm:grid-cols-2 gap-6 content-center">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="hb-reveal h-full"
                style={{ "--hb-y": "30px", animationDelay: `${index * 0.12}s` } as CSSProperties}
              >
              <motion.div
                whileHover={{ y: -6 }}
                className="h-full relative rounded-3xl p-8 shadow-lg border border-gray-100 overflow-hidden bg-white group cursor-default isolate"
              >
                {/* Corner accent */}
                <div
                  className="absolute -top-12 -right-12 w-40 h-40 rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-500"
                  style={{ background: `radial-gradient(circle, ${stat.color}, transparent)` }}
                />
                {/* Animated bottom bar */}
                <div
                  className="hb-reveal-line absolute bottom-0 left-0 h-1 w-full origin-left rounded-b-3xl"
                  style={{ background: stat.color, animationDelay: `${0.3 + index * 0.15}s` }}
                />
                <div className="relative z-10">
                  <div
                    className="text-5xl md:text-6xl font-black mb-2 leading-none"
                    style={{ color: stat.color }}
                  >
                    {stat.number}
                  </div>
                  <p className="text-gray-500 text-sm font-semibold uppercase tracking-wide">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
              </div>
            ))}

            {/* Extra tagline card */}
            <div
              className="hb-reveal sm:col-span-2 rounded-3xl p-6 border border-dashed border-gray-200 bg-gray-50 flex items-center gap-4"
              style={{ "--hb-y": "30px", animationDelay: `${stats.length * 0.12}s` } as CSSProperties}
            >
              <div
                className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-white font-black text-lg"
                style={{ background: "#0d1d50" }}
              >
                ✦
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Trusted by hundreds of students across Sri Lanka for Japanese language education and career placement since 2010.
              </p>
            </div>
          </div>
        </div>

        {/* ── Features Grid ── */}
        <div>
          <div
            className="hb-reveal flex justify-center mb-12"
            style={{ "--hb-y": "20px" } as CSSProperties}
          >
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border"
              style={{ color: "#0d1d50", borderColor: "#0d1d5030", background: "#0d1d5008" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              Our Strengths
            </span>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="hb-reveal h-full"
                style={{ "--hb-y": "30px", animationDelay: `${index * 0.12}s` } as CSSProperties}
              >
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="h-full group relative bg-white rounded-3xl p-7 shadow-md border border-gray-100 hover:shadow-xl hover:border-transparent transition-all duration-300 overflow-hidden text-center isolate"
              >
                {/* Hover bg fill */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-3xl"
                  style={{ background: "#0d1d50" }}
                />
                {/* Top accent line */}
                <div
                  className="hb-reveal-line absolute top-0 left-0 h-0.5 w-full origin-left rounded-t-3xl"
                  style={{ background: index % 2 === 0 ? "#0d1d50" : "#e63946", animationDelay: `${0.1 + index * 0.1}s` }}
                />

                <div className="relative z-10">
                  {/* Icon */}
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-5 shadow-md"
                    style={{
                      background:
                        index % 2 === 0
                          ? "linear-gradient(135deg, #0d1d500f, #0d1d5020)"
                          : "linear-gradient(135deg, #e639460f, #e6394620)",
                    }}
                  >
                    {feature.icon}
                  </div>

                  <h3
                    className="font-black text-base md:text-lg mb-3 leading-tight"
                    style={{ color: "#0d1d50" }}
                  >
                    {feature.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* ── See Our Team CTA ── */}
        <div
          className="hb-reveal flex justify-center mt-20"
          style={{ "--hb-y": "30px", animationDelay: "0.3s" } as CSSProperties}
        >
          <a
            href="/team"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-white text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            style={{ backgroundColor: "#0d1d50" }}
          >
            See Our Team
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}