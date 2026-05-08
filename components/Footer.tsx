"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  const isRegisterPage = pathname === "/register";

  return (
    <footer className="bg-gray-900 text-white">
      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-white py-16 px-4"
        style={{ backgroundImage: 'linear-gradient(to right, #0d1d50, #0a1540)' }}
      >
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Start Your Journey to Japan Today</h2>
          <p className="text-lg mb-8 opacity-90">
            Join hundreds of successful students who have achieved their dreams with HAYABUSA INTERNATIONAL INSTITIUTE.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {!isRegisterPage && (
              <motion.a
                href="/register"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 text-white font-bold rounded-lg transition"
                style={{ backgroundColor: "#e63946" }}
              >
                Register Now
              </motion.a>
            )}
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-white text-[#0d1d50] font-bold rounded-lg transition"
            >
              Talk to an Advisor
            </motion.a>
          </div>
        </div>
      </motion.div>

      {/* Main Footer */}
      <div className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Footer Grid - 4 Columns */}
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Branding Section */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="font-bold text-xl mb-2">Hayabusa International Institute</h3>
              <p className="text-sm mb-4 font-semibold" style={{ color: "#e63946" }}>HAYABUSA INTERNATIONAL INSTITIUTE</p>
              <p className="text-sm font-medium mb-4">Your Pathway to Japan</p>
              <p className="text-gray-400 text-sm leading-relaxed">
                Leverage our 6 years of experience in Japan to turn your career goals into reality with expert cultural and professional guidance.
              </p>
            <div className="mt-8 flex gap-4">
                <motion.a
                  href="https://www.facebook.com/profile.php?id=61566932854765"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.12 }}
                    className="rounded-lg overflow-hidden transition block w-12 h-12"
                >
                  <Image
                      src="/facebook_icon.svg"
                    alt="Facebook"
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </motion.a>
                <motion.a
                  href="https://www.tiktok.com/@hayabusa.institut"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.12 }}
                    className="rounded-lg overflow-hidden transition block w-12 h-12"
                >
                  <Image
                      src="/tiktok_icon.svg"
                    alt="TikTok"
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </motion.a>
              </div>
              </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="font-bold text-lg mb-6">Quick Links</h3>
              <ul className="space-y-3">
                {["Home", "About", "Gallery", "Contact", "Apply Now!"].map((link, idx) => (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + idx * 0.05 }}
                  >
                    <motion.a
                      href={
                        link === "Home"
                          ? "/"
                          : link === "About"
                          ? "#about"
                          : link === "Gallery"
                          ? "#gallery"
                          : link === "Contact"
                          ? "#contact"
                          : "/register"
                      }
                      className="text-gray-400 font-medium transition relative inline-block"
                      whileHover={{ color: "#ffffff", x: 5 }}
                    >
                      {link}
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="font-bold text-lg mb-6">Contact Information</h3>
              <div className="space-y-5">
                {/* Address */}
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex gap-3 group"
                >
                  <div className="flex-shrink-0 mt-1">
                    <svg
                      className="w-5 h-5 text-[#e63946] group-hover:text-white transition"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-white mb-1">Address</p>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      No.104,Kandy Road, Yakkala, Sri Lanka
                    </p>
                  </div>
                </motion.div>

                {/* Phone */}
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex gap-3 group"
                >
                  <div className="flex-shrink-0 mt-1">
                    <svg
                      className="w-5 h-5 text-[#e63946] group-hover:text-white transition"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773c.346.73.934 1.694 1.82 2.58.886.886 1.85 1.474 2.58 1.82l.773-1.548a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.716 18 3.475 13.76 3.475 8.5V3z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-white mb-1">Phone</p>
                    <div className="space-y-1 text-sm text-gray-400">
                      <p>
                        <a href="tel:+94332320332" className="transition hover:text-white">
                          033 2320332
                        </a>
                      </p>
                      <p>
                        <a href="tel:+94741095696" className="transition hover:text-white">
                          074 1095696
                        </a>
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Email */}
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex gap-3 group"
                >
                  <div className="flex-shrink-0 mt-1">
                    <svg
                      className="w-5 h-5 text-[#e63946] group-hover:text-white transition"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-white mb-1">Email</p>
                    <div className="space-y-1 text-sm text-gray-400 break-all">
                      <p>
                        <a href="mailto:info@hayabusaint.com" className="transition hover:text-white">
                          info@hayabusaint.com
                        </a>
                      </p>
                      <p>
                        <a href="mailto:hayabusaofficeworks@gmail.com" className="transition hover:text-white">
                          hayabusaofficeworks@gmail.com
                        </a>
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Register Now Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3 className="font-bold text-lg mb-4">Register Now</h3>
              <p className="text-gray-400 mb-6 text-sm">
                Start your journey to Japan today.
              </p>
              <motion.a
                href="/register"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block px-6 py-3 text-white font-bold rounded-lg hover:opacity-90 transition"
                style={{ backgroundColor: "#0d1d50" }}
              >
                Get Started
              </motion.a>
            </motion.div>
          </div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="border-t border-gray-700 origin-left"
          ></motion.div>

          {/* Copyright Section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="py-8 text-center text-gray-400 text-sm"
          >
            <p>© 2026 HAYABUSA INTERNATIONAL INSTITIUTE. All rights reserved.</p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}