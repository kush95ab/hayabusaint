"use client";

import { motion } from "framer-motion";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-gray-50 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Have questions? We're here to help you start your journey to Japan.
          </p>
        </motion.div>

        {/* Contact Info Grid */}
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Address */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center"
          >
            <div className="mb-6 flex justify-center">
              <svg
                className="w-12 h-12"
                fill="none"
                stroke="#e63946"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <h3 className="font-bold text-base mb-2">ADDRESS</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              No.104,Kandy Road, Yakkala, Sri Lanka
            </p>
          </motion.div>

          {/* Phone */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center"
          >
            <div className="mb-6 flex justify-center">
              <svg
                className="w-12 h-12"
                fill="none"
                stroke="#e63946"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
            </div>
            <h3 className="font-bold text-base mb-2">PHONE</h3>
            <div className="space-y-1 text-gray-600 text-sm leading-relaxed">
              <p>
                <a href="tel:+94332320332" className="transition hover:opacity-80" style={{ color: "#0d1d50" }}>
                  033 2320332
                </a>
              </p>
              <p>
                <a href="tel:+94741095696" className="transition hover:opacity-80" style={{ color: "#0d1d50" }}>
                  074 1095696
                </a>
              </p>
            </div>
          </motion.div>

          {/* Email */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center"
          >
            <div className="mb-6 flex justify-center">
              <svg
                className="w-12 h-12"
                fill="none"
                stroke="#e63946"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="font-bold text-xl mb-3">EMAIL</h3>
            <div className="space-y-1 text-gray-600 leading-relaxed break-all">
              <p>
                <a href="mailto:info@hayabusaint.com" className="transition hover:opacity-80" style={{ color: "#0d1d50" }}>
                  info@hayabusaint.com
                </a>
              </p>
              <p>
                <a href="mailto:hayabusaofficeworks@gmail.com" className="transition hover:opacity-80" style={{ color: "#0d1d50" }}>
                  hayabusaofficeworks@gmail.com
                </a>
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="bg-blue-50 rounded-lg p-10 text-center border-2" style={{ borderColor: "#0d1d50" }}
        >
          <h3 className="font-bold text-2xl mb-4 text-gray-900">Send us a Message</h3>
          <p className="text-gray-700 text-base mb-6 max-w-2xl mx-auto">
            Have any questions? Fill out our contact form and we'll get back to you as soon as possible.
          </p>
          <a
            href="/contact"
            className="inline-block px-10 py-3 text-white font-bold rounded text-base hover:opacity-90 transition"
            style={{ backgroundColor: "#0d1d50" }}
          >
            Go to Contact Form →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
