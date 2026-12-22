"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { sendWeb3FormsEmail } from "@/lib/web3forms";

const initialFormData = {
  fullName: "",
  email: "",
  phone: "",
  course: "jlpt-n5",
  experience: "beginner",
  message: "",
};

export default function RegisterPage() {
  const [formData, setFormData] = useState(initialFormData);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setSubmitError("");
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setSubmitError("");

      await sendWeb3FormsEmail({
        subject: `New registration: ${formData.fullName}`,
        ...formData,
      });

      setSubmitted(true);
      setFormData(initialFormData);

      setTimeout(() => {
        setSubmitted(false);
      }, 3000);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Failed to send registration.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-b from-[#f0f4ff] to-white pt-24">
        <div className="max-w-2xl mx-auto px-4 py-16">
          <div
            className="hb-enter hb-enter-fade-up text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-[#0d1d50]">Start Your Journey</h1>
            <p className="text-gray-600 text-lg">
              Join hundreds of successful students and begin your path to Japan
            </p>
          </div>

          <div
            className="hb-enter hb-enter-fade-up bg-white rounded-lg shadow-xl p-8 md:p-12"
            style={{ animationDelay: "0.2s" }}
          >
            {submitted ? (
              <div className="text-center py-12">
                <div
                  className="hb-enter hb-enter-zoom w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <svg
                    className="w-8 h-8 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h2>
                <p className="text-gray-600 mb-4">
                  We've received your registration. Our team will contact you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Full Name */}
                <div
                  className="hb-enter hb-enter-fade-left"
                  style={{ animationDelay: "0.3s" }}
                >
                  <label htmlFor="fullName" className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none transition focus:ring-2 focus:border-transparent bg-white text-gray-900 placeholder:text-gray-500"
                    placeholder="John Doe"
                    style={{ '--tw-ring-color': '#0d1d50' } as any}
                  />
                </div>

                {/* Email */}
                <div
                  className="hb-enter hb-enter-fade-left"
                  style={{ animationDelay: "0.4s" }}
                >
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none transition focus:ring-2 focus:border-transparent bg-white text-gray-900 placeholder:text-gray-500"
                    placeholder="john@example.com"
                    style={{ '--tw-ring-color': '#0d1d50' } as any}
                  />
                </div>

                {/* Phone */}
                <div
                  className="hb-enter hb-enter-fade-left"
                  style={{ animationDelay: "0.5s" }}
                >
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none transition focus:ring-2 focus:border-transparent bg-white text-gray-900 placeholder:text-gray-500"
                    placeholder="+1 (555) 123-4567"
                    style={{ '--tw-ring-color': '#0d1d50' } as any}
                  />
                </div>

                {/* Course Selection */}
                <div
                  className="hb-enter hb-enter-fade-left"
                  style={{ animationDelay: "0.6s" }}
                >
                  <label htmlFor="course" className="block text-sm font-semibold text-gray-700 mb-2">
                    Select Course *
                  </label>
                  <select
                    id="course"
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none transition focus:ring-2 focus:border-transparent bg-white text-gray-900"
                    style={{ '--tw-ring-color': '#0d1d50' } as any}
                  >
                    <option value="jlpt-n5">JLPT N5 (Beginner)</option>
                    <option value="jlpt-n4">JLPT N4</option>
                    <option value="jlpt-n3">JLPT N3</option>
                    <option value="jlpt-n2">JLPT N2</option>
                    <option value="jlpt-n1">JLPT N1</option>
                    <option value="jft-basic">JFT-Basic (Skilled Worker Visa)</option>
                    <option value="interview">Interview Training</option>
                    <option value="not-sure">Not Sure - Advise Me</option>
                  </select>
                </div>

                {/* Experience Level */}
                <div
                  className="hb-enter hb-enter-fade-left"
                  style={{ animationDelay: "0.7s" }}
                >
                  <label htmlFor="experience" className="block text-sm font-semibold text-gray-700 mb-2">
                    Japanese Language Experience
                  </label>
                  <select
                    id="experience"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none transition focus:ring-2 focus:border-transparent bg-white text-gray-900"
                    style={{ '--tw-ring-color': '#0d1d50' } as any}
                  >
                    <option value="beginner">Beginner - No Experience</option>
                    <option value="beginner-some">Beginner - Some Basic Knowledge</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>

                {/* Message */}
                <div
                  className="hb-enter hb-enter-fade-left"
                  style={{ animationDelay: "0.8s" }}
                >
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Additional Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none transition resize-none focus:ring-2 focus:border-transparent bg-white text-gray-900 placeholder:text-gray-500"
                    placeholder="Tell us about your goals and why you want to learn Japanese..."
                    style={{ '--tw-ring-color': '#0d1d50' } as any}
                  ></textarea>
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={submitting}
                  className="hb-enter hb-enter-fade-up w-full px-6 py-3 text-white font-bold rounded-lg transition duration-300 hover:opacity-90"
                  style={{ backgroundColor: "#0d1d50", opacity: submitting ? 0.7 : 1, cursor: submitting ? "not-allowed" : "pointer", animationDelay: "0.9s" }}
                >
                  {submitting ? "Sending..." : "Complete Registration"}
                </motion.button>

                {submitError ? (
                  <p className="text-sm text-red-600 text-center font-medium">
                    {submitError}
                  </p>
                ) : null}

                <p className="text-sm text-gray-500 text-center">
                  We'll get back to you within 24 hours
                </p>
              </form>
            )}
          </div>

          {/* Info Box */}
          <div
            className="hb-enter hb-enter-fade-up mt-12 grid md:grid-cols-3 gap-8"
            style={{ animationDelay: "0.4s" }}
          >
            <div className="text-center">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white" style={{ backgroundColor: "#0d1d50" }}>
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2 text-[#0d1d50]">Quick Response</h3>
              <p className="text-gray-700 text-sm">
                We respond within 24 hours with a customized learning plan
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white" style={{ backgroundColor: "#0d1d50" }}>
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2 text-[#0d1d50]">Free Consultation</h3>
              <p className="text-gray-700 text-sm">
                Get a free assessment of your learning goals
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white" style={{ backgroundColor: "#0d1d50" }}>
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2 text-[#0d1d50]">Start Anytime</h3>
              <p className="text-gray-700 text-sm">
                Flexible schedules to fit your lifestyle
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
