"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type TeamCategory = "Leadership" | "Principal";

type TeamMember = {
  name: string;
  role: string;
  category: TeamCategory;
  image: string;
  institutions: string[];
  qualifications: string[];
  location?: string;
};

const teamMembers: TeamMember[] = [
  {
    name: "Rajapaksha Mudalige Heshan Nidarshana Kumarasiri",
    role: "Director",
    category: "Leadership",
    image: "/team/Directer-Heshan.jpeg",
    institutions: [
      "Hayabusa International Institute",
      "Tomodachi Academy",
    ],
    qualifications: [
      "Diploma in Civil Draughtsmanship (CGTTI)",
      "Diploma in AutoCAD 2D & 3D Modeling (CGTTI)",
      "Graduate of Tokyo Waseda Foreign Language School",
      "Graduate of Tokyo Automobile University",
      "JLPT N2 Qualified",
      "Certified in Electric Vehicle Maintenance Training",
      "Experienced in Japanese Education and International Human Resource Development",
    ],
    location: "Lived and Studied in Japan",
  },
  {
    name: "Ms. Pahala Henak Gedara Nilanthi Pushpa Kumari",
    role: "Director",
    category: "Leadership",
    image: "/team/Directer-Nilanthi.jpeg",
    institutions: [
      "Hayabusa International Institute",
    ],
    qualifications: [
      "Main License Holder of Hayabusa International Institute",
      "Former Director at Nippon Ceylon Tours with 15 Years of Experience",
      "Diploma in Business Administration – The Open University of Sri Lanka",
      "Experienced in Administration, International Coordination & Human Resource Management",
      "Contributing to Overseas Education and Employment Development Programs",
      "Professional Certificate in General Management and Labour Migrations - National Institute of Labour Studies",
    ],
  },
  {
    name: "Chamika Weerasinghe",
    role: "Director",
    category: "Leadership",
    image: "/team/Directer-Chamika.jpeg",
    institutions: [
      "Hayabusa International Institute",
    ],
    qualifications: [
      "Chairman – Purewin Group & Sri Lanka Citizens Co-operative Bank (SLCCB)",
      "MBA – Manipal University, India",
      "Bachelor of Commerce – University of Sri Jayewardenepura",
      "Diploma in Banking & Finance (IBSL)",
      "Over 20 Years of Experience in Banking & Finance",
      "Experienced in International Business, Microfinance & Human Resource Development",
      "Investor in Tourism & Hospitality Ventures",
      "Lyricist and Creative Professional",
    ],
  },
  {
    name: "Nuwan Madusanka Maha Ranawaka",
    role: "General Manager",
    category: "Leadership",
    image: "/team/General Manager-Nuwan.jpeg",
    institutions: [
      "Hayabusa International Institute",
      "Tomodachi Academy",
    ],
    qualifications: [
      "MSc in Pharmaceutical Sciences and Technology – Chulalongkorn University, Thailand",
      "Bachelor of Pharmacy (Hons) – General Sir John Kotelawala Defence University",
      "Diploma in Human Resources Management (IMBS)",
      "Diploma in Psychology (European National Campus)",
      "Registered Pharmacist – Sri Lanka Medical Council (SLMC)",
    ],
  },
  {
    name: "Shimuzu Yuto",
    role: "Principal",
    category: "Principal",
    image: "/team/Principal-Shimuzu-Yuto.jpegg",
    institutions: ["Tomodachi Academy"],
    qualifications: [
      "Conversational Japanese training",
      "Focused on practical communication skills",
    ],
  },
];

export default function TeamPage() {
  const directors = teamMembers.filter((member) => member.role === "Director");
  const principalMembers = teamMembers.filter((member) => member.role === "Principal");
  const managementMembers = teamMembers.filter((member) => member.role === "General Manager");
  const roleSections = [
    { title: "Directors", members: directors, gridClass: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" },
    { title: "Principal", members: principalMembers, gridClass: "grid grid-cols-1 lg:grid-cols-3 gap-8" },
    { title: "General Manager", members: managementMembers, gridClass: "grid grid-cols-1 lg:grid-cols-3 gap-8" },
  ];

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
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-[#0d1d50]">Our Team</h1>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto">
            Meet the professionals guiding your Japanese learning, career growth, and transition journey with structured expertise.
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 mb-24 space-y-12">
          {roleSections.map((section, sectionIndex) => (
            <motion.section
              key={section.title}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 + sectionIndex * 0.1 }}
              className="space-y-6"
            >
              <div className="space-y-3">
                <h2 className="text-2xl md:text-3xl font-bold" style={{ color: "#0d1d50" }}>
                  {section.title}
                </h2>
                <div className="h-px w-full" style={{ backgroundColor: "#0d1d5030" }} />
              </div>

              <div className={section.gridClass}>
                {section.members.map((member, idx) => (
                  <motion.article
                    key={member.name}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                    whileHover={{ y: -8, scale: 1.01 }}
                    className={`group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col border border-gray-100 ${
                      section.title === "Principal" || section.title === "General Manager" ? "lg:col-start-2" : ""
                    }`}
                  >
                      <div className="relative h-96 overflow-hidden bg-gradient-to-br from-slate-900 to-[#0d1d50]">
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-full h-full object-cover object-[center_18%] group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = "https://via.placeholder.com/400x400?text=" + member.name;
                          }}
                        />
                      </div>

                      <div className="p-6 flex flex-col flex-1">

                        <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 min-h-[64px] leading-tight">
                          {member.name}
                        </h3>

                        <p className="text-sm font-semibold mb-4 min-h-[44px]" style={{ color: "#0d1d50" }}>
                          {member.institutions.join(" • ")}
                        </p>

                        <ul className="space-y-2 mb-4 text-sm text-gray-600 leading-relaxed">
                          {member.qualifications.slice(0, 4).map((qualification) => (
                            <li key={qualification} className="flex items-start gap-2">
                              <span className="mt-1 h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: "#e63946" }} />
                              <span>{qualification}</span>
                            </li>
                          ))}
                        </ul>

                        {member.location && (
                          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-4">
                            {member.location}
                          </p>
                        )}

                        <div className="mt-auto pt-4 border-t" style={{ borderColor: "#0d1d5020" }}>
                          <div className="flex gap-2">
                            <div className="flex-1 h-1 rounded-full" style={{ backgroundColor: "#0d1d50" }} />
                            <div className="flex-1 h-1 rounded-full" style={{ backgroundColor: "#e63946" }} />
                          </div>
                        </div>
                      </div>
                  </motion.article>
                ))}
              </div>
            </motion.section>
          ))}
        </div>
      
      </main>
      <Footer />
    </>
  );
}

