"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const backgroundImages = [
  "/backgrounds/japan-bg-1.jpg",
  "/backgrounds/Gemini_Generated_Image_jl01jwjl01jwjl01.png",
  "/backgrounds/japan-bg-3.jpg",
];

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleDotClick = (index: number) => {
    setCurrentImageIndex(index);
  };

  useEffect(() => {
    if (!mounted) return;
    
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [mounted]);

  return (
    <section id="home" className="relative min-h-screen bg-gradient-to-br from-slate-900 via-[#0D1D50] to-slate-900 overflow-hidden">
      {/* Background Images - Always Cover Full Section */}
      {mounted && (
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            key={`current-${currentImageIndex}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3, scale: 1.05 }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${backgroundImages[currentImageIndex]})`,
              backgroundPosition: "center",
            }}
          />
          {/* Dark Overlay - Always Matches Section Size */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/35" />
        </div>
      )}

      {/* Content Container */}
      <div className="relative z-10 w-full min-h-screen flex items-center">
        <div className="w-full max-w-7xl mx-auto px-3.5 max-[360px]:px-3 sm:px-6 lg:px-8 pt-24 sm:pt-32 lg:pt-40 pb-12 sm:pb-20 lg:pb-24">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-center max-[725px]:text-center lg:text-left order-1 lg:order-1 max-w-3xl mx-auto lg:max-w-none"
          >
            {/* Top Badges */}
            <div className="flex flex-wrap gap-2 max-[360px]:gap-1.5 sm:gap-3 justify-center max-[725px]:justify-center lg:justify-start mb-5 sm:mb-6 md:mb-8 max-w-[17rem] max-[360px]:max-w-[15.5rem] min-[375px]:max-w-[19rem] min-[425px]:max-w-sm mx-auto lg:max-w-none lg:mx-0">
              <div className="inline-flex items-center gap-2 px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 bg-blue-500/20 backdrop-blur-sm border border-blue-500/30 rounded-full">
                <span className="relative flex h-1.5 sm:h-2 w-1.5 sm:w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
                </span>
                <span className="text-[10px] sm:text-xs md:text-sm font-medium text-white">2026 Intake Open</span>
              </div>

              <div className="inline-flex items-center gap-2 px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 bg-red-500/20 backdrop-blur-sm border border-red-500/30 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-400">
                  <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                  <circle cx="12" cy="8" r="6" />
                </svg>
                <span className="text-[10px] sm:text-xs md:text-sm font-medium text-white">6 Years Excellence</span>
              </div>
            </div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1 }}
              className="text-[clamp(1.25rem,6.6vw,2.85rem)] md:text-6xl lg:text-7xl font-black leading-[1.08] mb-5 sm:mb-6 max-w-[14ch] min-[375px]:max-w-[16ch] min-[425px]:max-w-[18ch] min-[520px]:max-w-[20ch] min-[725px]:max-w-[22ch] mx-auto lg:max-w-none lg:mx-0"
            >
              <span className="block text-white text-[clamp(1.2rem,6.1vw,2.55rem)]">HAYABUSA INTERNATIONAL INSTITIUTE</span>
              <span className="relative inline-block">
                <span className="block text-yellow-400 text-[clamp(1rem,4.8vw,2rem)]">Your Gateway to Japan</span>
                <div className="absolute -bottom-1 sm:-bottom-2 left-0 right-0 h-0.5 sm:h-1 bg-yellow-400" />
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-[13px] max-[360px]:text-[12px] min-[375px]:text-sm min-[425px]:text-[15px] sm:text-base md:text-lg lg:text-xl text-gray-300 mb-6 sm:mb-8 md:mb-10 max-w-[30ch] max-[360px]:max-w-[28ch] min-[375px]:max-w-[33ch] min-[425px]:max-w-[40ch] sm:max-w-2xl mx-auto lg:mx-0 leading-relaxed text-center max-[725px]:text-center"
            >
              Sri Lanka's <span className="text-blue-400 font-semibold">most trusted</span> Japanese language institute. Expert coaching for <span className="text-red-400 font-semibold">JLPT, JFT, SSW</span> exams with<span className="text-white font-semibold"> complete job placement support</span>.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="flex flex-col max-[725px]:flex-col min-[640px]:max-[725px]:items-center sm:flex-row gap-3 max-[360px]:gap-2.5 sm:gap-4 justify-center max-[725px]:justify-center lg:justify-start mb-6 sm:mb-8 md:mb-12 w-full max-w-[18rem] max-[360px]:max-w-[16rem] min-[375px]:max-w-[20rem] min-[425px]:max-w-sm mx-auto lg:max-w-none lg:mx-0"
            >
              <a
                href="/register"
                className="group relative inline-flex w-full max-[725px]:w-full sm:w-auto items-center justify-center gap-2 sm:gap-3 px-4 max-[360px]:px-3.5 min-[425px]:px-5 sm:px-6 md:px-8 py-2.5 max-[360px]:py-2 min-[425px]:py-3 sm:py-3 md:py-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold rounded-xl sm:rounded-2xl shadow-2xl hover:shadow-red-500/50 hover:scale-105 transition-all duration-300 text-[13px] max-[360px]:text-[12px] min-[425px]:text-sm sm:text-sm md:text-base"
              >
                <span className="relative z-10">Start Your Journey</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="relative z-10 group-hover:translate-x-2 transition-transform">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>

              <a
                href="/#contact"
                className="inline-flex w-full max-[725px]:w-full sm:w-auto items-center justify-center gap-2 sm:gap-3 px-4 max-[360px]:px-3.5 min-[425px]:px-5 sm:px-6 md:px-8 py-2.5 max-[360px]:py-2 min-[425px]:py-3 sm:py-3 md:py-4 bg-white/10 backdrop-blur-sm text-white font-bold rounded-xl sm:rounded-2xl border-2 border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-300 text-[13px] max-[360px]:text-[12px] min-[425px]:text-sm sm:text-sm md:text-base"
              >
                Talk to Advisor
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="grid grid-cols-2 gap-3 max-[360px]:gap-2.5 min-[375px]:gap-3.5 min-[425px]:gap-4 sm:flex sm:flex-wrap sm:gap-4 md:gap-6 lg:gap-8 justify-center lg:justify-start max-w-[280px] max-[360px]:max-w-[250px] min-[375px]:max-w-[320px] min-[425px]:max-w-[380px] sm:max-w-none mx-auto lg:mx-0"
            >
              <div className="text-center group">
                <div className="relative inline-block mb-1">
                  <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white">6+</p>
                  <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-white/50 scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                </div>
                <p className="text-[10px] sm:text-xs md:text-sm text-gray-400 font-medium">Years</p>
              </div>

              <div className="text-center group">
                <div className="relative inline-block mb-1">
                  <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white">250+</p>
                  <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-white/50 scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                </div>
                <p className="text-[10px] sm:text-xs md:text-sm text-gray-400 font-medium">Students</p>
              </div>

              <div className="text-center group">
                <div className="relative inline-block mb-1">
                  <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white">100%</p>
                  <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-white/50 scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                </div>
                <p className="text-[10px] sm:text-xs md:text-sm text-gray-400 font-medium">Success</p>
              </div>

              <div className="text-center group">
                <div className="relative inline-block mb-1">
                  <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white">75+</p>
                  <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-white/50 scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                </div>
                <p className="text-[10px] sm:text-xs md:text-sm text-gray-400 font-medium">Japanese Native Partners</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Journey Card (Hidden on mobile, visible on lg+) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative order-2 lg:order-2 hidden lg:block"
          >
            <div className="relative bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/20 overflow-hidden shadow-2xl">
              {/* Top Gradient Line */}
              <div className="h-2 bg-gradient-to-r from-blue-500 via-red-500 to-blue-500" />

              <div className="p-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-red-500 rounded-xl blur opacity-50" />
                      <div className="relative w-16 h-16 bg-white rounded-xl flex items-center justify-center shadow-xl overflow-hidden">
                        <img src="/favicon.ico" alt="HAYABSA Logo" className="w-full h-full object-contain" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">Your Journey</h3>
                      <p className="text-sm text-gray-300">From Sri Lanka to Japan</p>
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-red-500 to-red-600 px-4 py-2 rounded-xl shadow-lg">
                    <p className="text-sm font-bold text-white">100% Success</p>
                  </div>
                </div>

                {/* Timeline */}
                <div className="relative mb-8">
                  <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-red-500 to-blue-500 opacity-50 -translate-y-1/2 rounded-full" />
                  
                  <div className="flex items-center justify-between relative">
                    {/* Sri Lanka */}
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl blur opacity-30 group-hover:opacity-50 transition-opacity" />
                        <div className="relative w-24 h-14 bg-white rounded-xl flex items-center justify-center shadow-xl overflow-hidden">
                          <img src="/Flag_of_Sri_Lanka.svg" alt="Sri Lanka" className="w-full h-full object-cover" />
                        </div>
                      </div>
                      <p className="text-sm font-bold text-white mt-2">Sri Lanka</p>
                    </div>

                    {/* Arrow 1 */}
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-red-500 flex items-center justify-center shadow-lg relative z-10">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </div>

                    {/* Learn */}
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-br from-red-500 to-red-600 rounded-xl blur opacity-30 group-hover:opacity-50 transition-opacity" />
                        <div className="relative w-16 h-16 bg-white rounded-xl flex items-center justify-center shadow-xl">
                          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-600">
                            <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
                            <path d="M22 10v6" />
                            <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
                          </svg>
                        </div>
                      </div>
                      <p className="text-sm font-bold text-white mt-2">Learn</p>
                    </div>

                    {/* Arrow 2 */}
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-red-500 flex items-center justify-center shadow-lg relative z-10">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </div>

                    {/* Japan */}
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl blur opacity-30 group-hover:opacity-50 transition-opacity" />
                        <div className="relative w-24 h-14 bg-white rounded-xl flex items-center justify-center shadow-xl overflow-hidden">
                          <img src="/Flag_of_Japan.svg" alt="Japan" className="w-full h-full object-cover" />
                        </div>
                      </div>
                      <p className="text-sm font-bold text-white mt-2">Japan</p>
                    </div>
                  </div>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-2 gap-4 mt-8">
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="group relative bg-white/10 rounded-xl p-4 border border-white/20 hover:border-white/40 hover:bg-white/90 transition-all duration-300"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg flex-shrink-0 group-hover:from-blue-400 group-hover:to-blue-500 transition-all duration-300">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                          <path d="M12 7v14" />
                          <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
                        </svg>
                      </div>
                      <span className="text-sm font-bold text-white group-hover:text-blue-600 transition-colors duration-300">JLPT N5-N1</span>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -4 }}
                    className="group relative bg-white/10 rounded-xl p-4 border border-white/20 hover:border-white/40 hover:bg-white/90 transition-all duration-300"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center shadow-lg flex-shrink-0 group-hover:from-red-400 group-hover:to-red-500 transition-all duration-300">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                          <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                          <circle cx="9" cy="7" r="4" />
                        </svg>
                      </div>
                      <span className="text-sm font-bold text-white group-hover:text-red-600 transition-colors duration-300">Native Teachers</span>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -4 }}
                    className="group relative bg-white/10 rounded-xl p-4 border border-white/20 hover:border-white/40 hover:bg-white/90 transition-all duration-300"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg flex-shrink-0 group-hover:from-blue-400 group-hover:to-blue-500 transition-all duration-300">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                          <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                          <rect width="20" height="14" x="2" y="6" rx="2" />
                        </svg>
                      </div>
                      <span className="text-sm font-bold text-white group-hover:text-blue-600 transition-colors duration-300">Job Placement</span>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -4 }}
                    className="group relative bg-white/10 rounded-xl p-4 border border-white/20 hover:border-white/40 hover:bg-white/90 transition-all duration-300"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center shadow-lg flex-shrink-0 group-hover:from-red-400 group-hover:to-red-500 transition-all duration-300">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                          <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
                        </svg>
                      </div>
                      <span className="text-sm font-bold text-white group-hover:text-red-600 transition-colors duration-300">SSW Visa</span>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Bottom Gradient Line */}
              <div className="h-2 bg-gradient-to-r from-blue-500 via-red-500 to-blue-500" />
            </div>
          </motion.div>
        </div>
        </div>
      </div>

      {/* Carousel Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {backgroundImages.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => handleDotClick(index)}
            className={`relative h-2 rounded-full transition-all duration-300 ${
              currentImageIndex === index ? "w-12" : "w-2"
            }`}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <div
              className={`absolute inset-0 rounded-full ${
                currentImageIndex === index
                  ? "bg-gradient-to-r from-blue-500 to-red-500"
                  : "bg-white/30 hover:bg-white/50"
              }`}
              style={{
                opacity: 0.5,
                transition: "opacity 200ms ease-in-out",
              }}
            />
          </motion.button>
        ))}
      </div>
    </section>
  );
}