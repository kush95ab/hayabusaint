"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const faqs = [
  {
    question: "What is JLPT?",
    answer:
      "The Japanese Language Proficiency Test (JLPT) is an international standardized test to assess the proficiency of non-native Japanese speakers. We prepare students from N5 (beginner) to N1 (advanced) levels.",
  },
  {
    question: "What is JFT-Basic?",
    answer:
      "JFT-Basic (Japan Foundation Test) is a test for Japanese language learners who wish to work in Japan. It assesses practical Japanese language skills required for work and daily life in Japan.",
  },
  {
    question: "How long does it take to learn Japanese?",
    answer:
      "The duration depends on your starting level and learning intensity. Typically, reaching JLPT N2 (pre-advanced level) takes 1-2 years with regular study. N1 might take 2-3 years.",
  },
  {
    question: "Do you help with job placement?",
    answer:
      "Yes! We have partnerships with 200+ Japanese companies and provide direct job matching, interview preparation, and ongoing support even after you're placed in Japan.",
  },
  {
    question: "What are the class schedules?",
    answer:
      "We offer flexible class schedules including weekday evening classes, weekend classes, and customized programs. We can discuss your specific needs with our advisors.",
  },
  {
    question: "Do you offer online classes?",
    answer:
      "Yes, we offer both in-person and online classes. Our online programs maintain the same quality and interaction as our physical classes with live instructors.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-slate-900 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Frequently Asked Questions</h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="border border-slate-700 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex justify-between items-center p-5 text-left hover:bg-slate-800 transition duration-200"
              >
                <span className="font-bold text-base text-white">{faq.question}</span>
                <span className="text-xl font-light text-blue-400">
                  {openIndex === idx ? "−" : "+"}
                </span>
              </button>
              {openIndex === idx && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="px-5 pb-5 text-gray-300 border-t border-slate-700 text-sm leading-relaxed"
                >
                  {faq.answer}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
