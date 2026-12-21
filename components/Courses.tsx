"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { BookOpen, Lightbulb, Users, ArrowRight } from "lucide-react";

const courses = [
  {
    title: "JLPT Track",
    desc: "Complete N5 to N1 preparation with native speaker supervision and structured study plans.",
    icon: BookOpen,
    accent: "#e63946",
    tag: "Most Popular",
  },
  {
    title: "JFT Prep",
    desc: "Focused preparation for the JFT-Basic exam required for the skilled worker visa to Japan.",
    icon: Lightbulb,
    accent: "#f97316",
    tag: "High Demand",
  },
  {
    title: "Interview Training",
    desc: "Specialized coaching for Japanese job interviews, corporate culture, and direct job introductions.",
    icon: Users,
    accent: "#e63946",
    tag: "Career Focused",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const hoverColors = [
  { bg: "rgba(230,57,70,0.06)", border: "rgba(230,57,70,0.3)" },
  { bg: "rgba(249,115,22,0.06)", border: "rgba(249,115,22,0.3)" },
  { bg: "rgba(230,57,70,0.06)", border: "rgba(230,57,70,0.3)" },
];

export default function Courses() {
  const router = useRouter();

  return (
    <section
      id="courses"
      className="relative py-28 overflow-hidden px-4 sm:px-6 lg:px-8"
      style={{ background: "linear-gradient(160deg, #05102e 0%, #0d1d50 50%, #0a1540 100%)" }}
    >
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glowing blobs */}
      <div
        className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, #e63946, transparent)" }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, #f97316, transparent)" }}
      />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0 }}
            className="inline-flex items-center gap-2 mb-6 px-5 py-2 rounded-full border border-red-500/30 bg-red-500/10"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-red-400">
              Master Japanese
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
          </motion.div>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight"
          >
            Our{" "}
            <span className="relative inline-block">
              Courses
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0, ease: "easeOut" }}
                className="absolute bottom-1 left-0 w-full h-1.5 rounded-full origin-left"
                style={{ background: "#e63946" }}
              />
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0 }}
            className="text-blue-200/70 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Comprehensive Japanese language programs designed to accelerate your journey to Japan.
          </motion.p>

          {/* Decorative line */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "120px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0 }}
            className="mx-auto mt-8 h-0.5 rounded-full"
            style={{ background: "linear-gradient(90deg, transparent, #e63946, transparent)" }}
          />
        </motion.div>

        {/* ── Cards Grid ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {courses.map((course, idx) => {
            const Icon = course.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 250 }}
                className="group relative rounded-3xl overflow-hidden cursor-default shadow-xl transition-all duration-500 isolate"
                style={{
                  background: "#ffffff",
                  border: "1.5px solid #f0f0f0",
                }}
              >
                {/* Hover colour wash */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none rounded-3xl"
                  style={{
                    background:
                      idx === 1
                        ? "linear-gradient(160deg, rgba(249,115,22,0.07) 0%, rgba(249,115,22,0.03) 100%)"
                        : "linear-gradient(160deg, rgba(230,57,70,0.07) 0%, rgba(230,57,70,0.03) 100%)",
                  }}
                />

                {/* Top accent bar */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0 }}
                  className="absolute top-0 left-0 h-1.5 w-full origin-left"
                  style={{
                    background:
                      idx === 1
                        ? "linear-gradient(90deg, #f97316, #fb923c)"
                        : "linear-gradient(90deg, #e63946, #ff6b6b)",
                  }}
                />

                {/* Hover border glow */}
                <div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    boxShadow:
                      idx === 1
                        ? "inset 0 0 0 1.5px rgba(249,115,22,0.4), 0 20px 60px rgba(249,115,22,0.15)"
                        : "inset 0 0 0 1.5px rgba(230,57,70,0.4), 0 20px 60px rgba(230,57,70,0.15)",
                  }}
                />

                {/* Card number */}
                <div
                  className="absolute top-5 right-5 w-9 h-9 rounded-xl flex items-center justify-center text-sm font-black border"
                  style={{
                    background: idx === 1 ? "rgba(249,115,22,0.08)" : "rgba(230,57,70,0.08)",
                    borderColor: idx === 1 ? "rgba(249,115,22,0.2)" : "rgba(230,57,70,0.2)",
                    color: course.accent,
                  }}
                >
                  {String(idx + 1).padStart(2, "0")}
                </div>

                {/* Tag */}
                <div className="absolute top-5 left-5">
                  <span
                    className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border"
                    style={{
                      color: course.accent,
                      borderColor: `${course.accent}30`,
                      background: `${course.accent}10`,
                    }}
                  >
                    {course.tag}
                  </span>
                </div>

                {/* Content */}
                <div className="p-8 pt-16 relative z-10">
                  {/* Icon */}
                  <motion.div
                    initial={{ scale: 0.7, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0, type: "spring" }}
                    className="mb-6"
                  >
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-md group-hover:scale-110 group-hover:shadow-lg transition-all duration-300"
                      style={{
                        background:
                          idx === 1
                            ? "linear-gradient(135deg, rgba(249,115,22,0.15), rgba(249,115,22,0.05))"
                            : "linear-gradient(135deg, rgba(230,57,70,0.15), rgba(230,57,70,0.05))",
                        border: `1px solid ${course.accent}25`,
                      }}
                    >
                      <Icon size={28} style={{ color: course.accent }} strokeWidth={2} />
                    </div>
                  </motion.div>

                  <h3
                    className="text-xl font-black mb-3 group-hover:translate-x-1 transition-transform duration-300"
                    style={{ color: "#0d1d50" }}
                  >
                    {course.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-8">
                    {course.desc}
                  </p>

                  {/* Learn More button */}
                  <a
                    href="/register"
                    onClick={(e) => {
                      e.preventDefault();
                      router.push("/register");
                    }}
                    className="group inline-flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-xl border transition-all duration-300 hover:-translate-y-0.5"
                    style={{ color: course.accent, borderColor: `${course.accent}30`, background: `${course.accent}08` }}
                  >
                    <span>Learn More</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </a>
                </div>

                {/* Bottom accent fade */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${course.accent}60, transparent)`,
                  }}
                />
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0 }}
          className="text-center mt-20"
        >
          <p className="text-blue-200/50 text-sm mb-6 uppercase tracking-widest font-semibold">
            Start your Japanese journey today
          </p>

          <motion.a
            href="/register"
            onClick={(e) => {
              e.preventDefault();
              router.push("/register");
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 px-10 py-4 text-white font-black text-base rounded-2xl shadow-2xl group relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #e63946, #c1121f)" }}
          >
            {/* Shine sweep */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
              style={{ background: "linear-gradient(90deg, transparent, #ffffff, transparent)" }}
            />
            <span className="relative z-10">Enroll Today</span>
            <ArrowRight
              size={20}
              className="relative z-10 group-hover:translate-x-1 transition-transform duration-200"
            />
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
}