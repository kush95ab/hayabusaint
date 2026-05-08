"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const teamMembers = [
  {
    name: "Nuwan Madusanka Maha Ranawaka",
    role: "General Manager",
    specialty: "Hayabusa International Institute • Tomodachi Japanese Language Academy",
    image: "/team/General Manager-Nuwan.jpeg",
    description: "MSc. (Reading) - Chulalongkorn University, Thailand; B.Pharm (Hons) - KDU; Dip in HRM (IMBS); Dip in Psy. (ENC); Registered Pharmacist - SLMC.",
  },
  {
    name: "Rajapaksha Mudalige Heshan Nidarshana Kumarasiri",
    role: "Director",
    specialty: "Hayabusa International Institute • Tomodachi Japanese Language Academy",
    image: "/team/Directer-Heshan .jpeg",
    description: "Dip in Civil Draughtsmanship (CGTTI); Dip in Auto CAD 2D & 3D Modeling (CGTTI); Graduated from Tokyo Waseda Foreign Language School; Graduated from Uno Law and Business College; Graduated from Tokyo Automobile University; Passed JLPT Level 2; Non-Life Insurance Agent General Examination Basic Units (Certificate of Pass); Special education related to maintenance work for electric vehicles; Lives in Japan.",
  },
  {
    name: "Sato Keiko",
    role: "Career Guidance Counselor",
    specialty: "Job Placement",
    image: "/team/3.jpeg",
    description: "Expert in connecting students with Japanese employers",
  },
  {
    name: "Nakamura Takeshi",
    role: "Lead Instructor",
    specialty: "Conversational Japanese",
    image: "/team/4.jpeg",
    description: "Focused on practical communication skills",
  },
  {
    name: "Suzuki Emi",
    role: "Cultural Coordinator",
    specialty: "Japanese Culture & Customs",
    image: "/team/5.jpeg",
    description: "Teaches cultural nuances and business etiquette",
  },
  {
    name: "Kobayashi Riku",
    role: "Program Manager",
    specialty: "Student Support",
    image: "/team/6.jpeg",
    description: "Ensures smooth coordination of all student programs",
  },
];

export default function TeamPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-b from-[#f0f4ff] to-white pt-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 px-4"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Team</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Meet the dedicated professionals who are committed to your success on your journey to mastering Japanese
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 mb-24">
          {/* Team Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {teamMembers.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col"
              >
                {/* Image Container */}
                <div className="relative h-80 overflow-hidden bg-gradient-to-br from-slate-900 to-[#0d1d50]">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "https://via.placeholder.com/400x400?text=" + member.name;
                    }}
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content Container */}
                <div className="p-6 flex flex-col flex-1">
                  {/* Role Badge */}
                  <div className="inline-flex items-center gap-2 mb-3">
                    <span
                      className="text-xs font-bold uppercase tracking-widest text-white px-3 py-1 rounded-full"
                      style={{ backgroundColor: "#0d1d50" }}
                    >
                      {member.role}
                    </span>
                  </div>

                  {/* Name */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-1 min-h-[64px]">{member.name}</h3>

                  {/* Specialty */}
                  <p
                    className="text-sm font-semibold mb-3 min-h-[40px]"
                    style={{ color: "#0d1d50" }}
                  >
                    {member.specialty}
                  </p>

                  {/* Description */}
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-6" title={member.description}>
                    {member.description}
                  </p>

                  {/* Bottom Accent Line */}
                  <div
                    className="mt-auto pt-4 border-t"
                    style={{ borderColor: "#0d1d5020" }}
                  >
                    <div className="flex gap-2">
                      <div
                        className="flex-1 h-1 rounded-full"
                        style={{ backgroundColor: "#0d1d50" }}
                      />
                      <div
                        className="flex-1 h-1 rounded-full"
                        style={{ backgroundColor: "#e63946" }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      
      </main>
      <Footer />
    </>
  );
}

