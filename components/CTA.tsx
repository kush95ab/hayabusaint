"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Fragment } from "react";

const steps = [
  { num: 1, title: "Introductory Seminar", desc: "Attend our free seminar to learn about opportunities in Japan" },
  { num: 2, title: "Targeted Training", desc: "JLPT/JFT exam preparation courses tailored to your level" },
  { num: 3, title: "Exam Registration", desc: "We assist you with exam registration and preparation" },
  { num: 4, title: "Job Matching", desc: "We match you with suitable job opportunities in Japan" },
  { num: 5, title: "Interview Coaching", desc: "Mock interviews and preparation for Japanese job interviews" },
  { num: 6, title: "Financial Support", desc: "Guidance on bank loans and financial planning" },
  { num: 7, title: "Post-Arrival Support", desc: "Ongoing support after you arrive in Japan" },
];

export default function CTA() {
  return (
    <section
      id="process"
      className="relative py-24 px-4 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #f4f7ff 0%, #ffffff 40%, #f5f8ff 100%)" }}
    >
      <div
        className="absolute -top-16 -left-10 w-72 h-72 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, #93c5fd, transparent 70%)" }}
      />
      <div
        className="absolute -bottom-20 -right-10 w-80 h-80 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, #fca5a5, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5 border border-[#dbe3ff] bg-white text-[#0d1d50] text-xs font-bold tracking-[0.18em] uppercase">
            7 Steps To Success
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-5 text-gray-900 tracking-tight">Your Journey to Japan</h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Follow our proven step-by-step process to achieve your dream of working in Japan
          </p>
        </motion.div>

        {/* Centered Step Cards */}
        <div className="mx-auto max-w-[1320px] flex flex-wrap justify-center items-stretch gap-4 lg:gap-5 mb-14">
          {steps.map((step, idx) => (
            <Fragment key={step.num}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group relative w-full sm:w-[300px] lg:w-[210px] text-center rounded-2xl isolate border border-[#dbe3ff] bg-white/90 backdrop-blur-sm p-5 shadow-[0_8px_24px_rgba(13,29,80,0.08)] hover:bg-[#0d1d50] hover:border-[#0d1d50] hover:shadow-[0_18px_44px_rgba(13,29,80,0.28)] transition-all duration-300"
              >
                {/* Step Number */}
                <div className="mb-4 flex items-center justify-center">
                  <div
                    className="relative z-10 w-12 h-12 rounded-full flex items-center justify-center font-extrabold text-lg bg-gradient-to-br from-[#0d1d50] to-[#1b2e73] text-white shadow-lg transition-all duration-300 group-hover:bg-white group-hover:from-white group-hover:to-white"
                  >
                    <span className="transition-colors duration-300 group-hover:text-[#0d1d50]">{step.num}</span>
                  </div>
                </div>

                {/* Step Title */}
                <h3 className="font-bold text-base mb-2 leading-snug text-gray-900 transition-colors duration-300 group-hover:text-white">{step.title}</h3>

                {/* Step Description */}
                <p className="text-gray-600 text-sm leading-relaxed transition-colors duration-300 group-hover:text-blue-100">{step.desc}</p>
              </motion.div>

              {idx < steps.length - 1 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.4, delay: idx * 0.05 + 0.15 }}
                  className="flex items-center justify-center"
                >
                  <div className="w-8 h-8 rounded-full border border-[#dbe3ff] bg-white shadow-md flex items-center justify-center sm:hidden">
                    <ArrowDown size={16} className="text-[#0d1d50]" />
                  </div>
                  <div className="hidden lg:flex w-8 h-8 rounded-full border border-[#dbe3ff] bg-white shadow-md items-center justify-center">
                    <ArrowRight size={16} className="text-[#0d1d50]" />
                  </div>
                </motion.div>
              )}
            </Fragment>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <a
            href="/register"
            className="inline-block px-12 py-4 text-white font-bold rounded-xl transition text-lg hover:opacity-90 mb-6 shadow-xl"
            style={{ background: "linear-gradient(145deg, #0d1d50, #1b2e73)" }}
          >
            Start Your Journey Today
          </a>
          <p className="text-gray-700 text-lg font-semibold">
            Join 500+ students who achieved their dream
          </p>
        </motion.div>
      </div>
    </section>
  );
}