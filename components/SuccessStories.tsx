"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Sapuni Udani",
    achievement: "JFT/Caregiver Exam ",
    quote:
      "I’m thankful to Hayabusa International Institute for guiding me through my SSW Caregiving visa journey. Their support, training, and professionalism made everything smooth and successful. I highly recommend them to anyone planning to work in Japan. They truly care about their students’ success.",    image: "/testomonials/1.jpeg",  },
  {
    name: "Weligamage Malinga Dananjaya",
    achievement: "JLPT N3/ SSW Caregiver Visa",
    quote:
      "I am successfully granted SSW Agriculture visa with complete support from Hayabusa International Institute. They handled everything from A to Z—application, documentation, training, interview preparation, and visa processing. Their point-to-point guidance ensured a smooth journey. Trust Hayabusa for reliable, professional service to achieve your dream of working in Japan.",
    image: "/testomonials/2.jpeg",
  },
  {
    name: "Sadeera Madhushi Hansika",
    achievement: "Student visa/ JLPT N1",
    quote:
      "I received my student visa on the first attempt. With the support of Tomodachi Japanese Language Academy, I studied for two years and successfully achieved N1 level. Their guidance, structured lessons, and continuous support helped me improve my Japanese skills and reach my goal smoothly.",
    image: "/testomonials/3.jpeg",
  },
];

export default function SuccessStories() {
  return (
    <section
      className="relative overflow-hidden py-24 px-4"
      style={{ background: "linear-gradient(160deg, #06122f 0%, #0c1f52 52%, #08152f 100%)" }}
    >
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div
        className="absolute -top-16 left-1/4 w-72 h-72 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, #e63946, transparent 70%)" }}
      />
      <div
        className="absolute -bottom-16 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, #38bdf8, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-100 mb-5">
            <Star size={14} className="text-yellow-300" fill="currentColor" />
            Real Student Results
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4 text-white tracking-tight">
            Success Stories
          </h2>
          <p className="text-blue-100/75 text-lg max-w-2xl mx-auto">
            Hear from students who turned focused preparation into real opportunities in Japan.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -8, scale: 1.01 }}
              className="group relative overflow-hidden rounded-3xl border border-white/12 isolate bg-white/10 p-7 md:p-8 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
            >
              <div
                className="absolute inset-x-0 top-0 h-1.5"
                style={{
                  background:
                    idx % 3 === 0
                      ? "linear-gradient(90deg, #e63946, #fb7185)"
                      : idx % 3 === 1
                      ? "linear-gradient(90deg, #f97316, #fb923c)"
                      : "linear-gradient(90deg, #38bdf8, #60a5fa)",
                }}
              />

              <div className="mb-6 flex items-start justify-between gap-4">
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-white/20 shadow-lg overflow-hidden flex-shrink-0"
                >
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span
                  className="rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em]"
                  style={{
                    color: idx % 3 === 0 ? "#fecdd3" : idx % 3 === 1 ? "#fed7aa" : "#bfdbfe",
                    borderColor: idx % 3 === 0 ? "rgba(251,113,133,0.35)" : idx % 3 === 1 ? "rgba(251,146,60,0.35)" : "rgba(96,165,250,0.35)",
                    background: idx % 3 === 0 ? "rgba(251,113,133,0.12)" : idx % 3 === 1 ? "rgba(251,146,60,0.12)" : "rgba(96,165,250,0.12)",
                  }}
                >
                  {testimonial.achievement}
                </span>
              </div>

              <blockquote className="mb-8 text-sm md:text-base italic leading-relaxed text-blue-50/88">
                "{testimonial.quote}"
              </blockquote>

              <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div>
                  <p className="font-bold text-base text-white">{testimonial.name}</p>
                  <p className="text-sm text-blue-100/65">Successful Student</p>
                </div>
                <div className="flex items-center gap-1 text-yellow-300">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star key={starIdx} size={14} fill="currentColor" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
