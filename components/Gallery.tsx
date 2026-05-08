"use client";

import { motion } from "framer-motion";

const galleryImages = [
  {
    id: 1,
    src: "/gallery/1.jpeg",
    alt: "Class Activities",
  },
  {
    id: 2,
    src: "/gallery/2.jpeg",
    alt: "Student Learning",
  },
  {
    id: 3,
    src: "/gallery/3.jpeg",
    alt: "Cultural Events",
  },
  {
    id: 4,
    src: "/gallery/6.jpeg",
    alt: "Student Success",
  },
  {
    id: 5,
    src: "/gallery/7.jpeg",
    alt: "Team Gathering",
  },
  {
    id: 6,
    src: "/gallery/8.jpeg",
    alt: "Classroom Setup",
  },
  {
    id: 7,
    src: "/gallery/9.jpeg",
    alt: "Institute Interior",
  },
  {
    id: 8,
    src: "/gallery/11.jpeg",
    alt: "Institute Views",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 bg-white px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Photo Gallery</h2>
          <p className="text-gray-600 text-lg">Glimpses of Our Journey</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {galleryImages.map((image, idx) => (
            <motion.a
              key={image.id}
              href="/gallery"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="relative overflow-hidden rounded-lg shadow hover:shadow-lg transition-all duration-300 group h-56"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-semibold text-sm">
                  View Gallery
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="text-center">
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            href="/gallery"
            className="inline-block px-10 py-3 text-white font-bold rounded text-base hover:opacity-90 transition"
            style={{ backgroundColor: "#0d1d50" }}
          >
            View Full Gallery
          </motion.a>
        </div>
      </div>
    </section>
  );
}
