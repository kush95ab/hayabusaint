"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["about", "courses", "process", "gallery", "contact"];
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            return;
          }
        }
      }
      
      if (window.scrollY < 100) {
        setActiveSection("home");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (section: string) => activeSection === section;

  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <a href="/" className="flex items-center gap-8">
          <img
            src="/LOGO_hayabusa-rbg.png"
            alt=" Logo"
            className="h-15
           max-w object-contain"
          />
        </a>

        {/* Desktop Menu */}
        <div className="space-x-8 hidden md:flex items-center">
          <a
            href="/#home"
            className={`px-4 py-2 rounded-lg transition font-medium ${
              isActive("home")
                ? "bg-[#0d1d50] text-white"
                : "text-gray-700 hover:text-[#0d1d50]"
            }`}
          >
            Home
          </a>
          <a
            href="/#about-us"
            className={`px-4 py-2 rounded-lg transition font-medium ${
              isActive("about-us")
                ? "bg-[#0d1d50] text-white"
                : "text-gray-700 hover:text-[#0d1d50]"
            }`}
          >
            About us
          </a>
          <a
            href="/#courses"
            className={`px-4 py-2 rounded-lg transition font-medium ${
              isActive("courses")
                ? "bg-[#0d1d50] text-white"
                : "text-gray-700 hover:text-[#0d1d50]"
            }`}
          >
            Courses
          </a>
          <a
            href="/#process"
            className={`px-4 py-2 rounded-lg transition font-medium ${
              isActive("process")
                ? "bg-[#0d1d50] text-white"
                : "text-gray-700 hover:text-[#0d1d50]"
            }`}
          >
            Process
          </a>
          <a
            href="/#gallery"
            className={`px-4 py-2 rounded-lg transition font-medium ${
              isActive("gallery")
                ? "bg-[#0d1d50] text-white"
                : "text-gray-700 hover:text-[#0d1d50]"
            }`}
          >
            Gallery
          </a>
          <a
            href="/#contact"
            className={`px-4 py-2 rounded-lg transition font-medium ${
              isActive("contact")
                ? "bg-[#0d1d50] text-white"
                : "text-gray-700 hover:text-[#0d1d50]"
            }`}
          >
            Contact
          </a>
          <a
            href="/register"
            className="px-6 py-2 text-white rounded-lg hover:opacity-90 transition font-semibold"
            style={{ backgroundColor: "#e63946" }}
          >
            Apply Now!
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col gap-1"
        >
          <div
            className={`w-6 h-0.5 bg-gray-700 transition-all duration-300 ${
              isOpen ? "rotate-45 translate-y-2" : ""
            }`}
          ></div>
          <div
            className={`w-6 h-0.5 bg-gray-700 transition-all duration-300 ${
              isOpen ? "opacity-0" : ""
            }`}
          ></div>
          <div
            className={`w-6 h-0.5 bg-gray-700 transition-all duration-300 ${
              isOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          ></div>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden bg-white border-b border-gray-200"
        >
          <div className="max-w-6xl mx-auto px-4 py-4 space-y-3">
            <a
              href="/#home"
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-2 rounded-lg transition font-medium ${
                isActive("home")
                  ? "bg-[#0d1d50] text-white"
                  : "text-gray-700 hover:text-[#0d1d50]"
              }`}
            >
              Home
            </a>
            <a
              href="/#about-us"
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-2 rounded-lg transition font-medium ${
                isActive("about-us")
                  ? "bg-[#0d1d50] text-white"
                  : "text-gray-700 hover:text-[#0d1d50]"
              }`}
            >
              About us
            </a>
            <a
              href="/#courses"
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-2 rounded-lg transition font-medium ${
                isActive("courses")
                  ? "bg-[#0d1d50] text-white"
                  : "text-gray-700 hover:text-[#0d1d50]"
              }`}
            >
              Courses
            </a>
            <a
              href="/#process"
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-2 rounded-lg transition font-medium ${
                isActive("process")
                  ? "bg-[#0d1d50] text-white"
                  : "text-gray-700 hover:text-[#0d1d50]"
              }`}
            >
              Process
            </a>
            <a
              href="/#gallery"
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-2 rounded-lg transition font-medium ${
                isActive("gallery")
                  ? "bg-[#0d1d50] text-white"
                  : "text-gray-700 hover:text-[#0d1d50]"
              }`}
            >
              Gallery
            </a>
            <a
              href="/#contact"
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-2 rounded-lg transition font-medium ${
                isActive("contact")
                  ? "bg-[#0d1d50] text-white"
                  : "text-gray-700 hover:text-[#0d1d50]"
              }`}
            >
              Contact
            </a>
            <a
              href="/register"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center px-6 py-2 text-white rounded-lg hover:opacity-90 transition font-semibold"
              style={{ backgroundColor: "#e63946" }}
            >
              Apply Now!
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
}