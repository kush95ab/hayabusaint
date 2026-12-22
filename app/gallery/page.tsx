"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const galleryImages = [
  {
    id: 1,
    src: "/gallery/1.jpeg",
    alt: "Class Activities",
    category: "Events",
  },
  {
    id: 2,
    src: "/gallery/2.jpeg",
    alt: "Student Learning",
    category: "Events",
  },
  {
    id: 3,
    src: "/gallery/3.jpeg",
    alt: "Cultural Events",
    category: "Events",
  },
  {
    id: 4,
    src: "/gallery/6.jpeg",
    alt: "Student Success",
    category: "Classes",
  },
  {
    id: 5,
    src: "/gallery/7.jpeg",
    alt: "Team Gathering",
    category: "Team",
  },
  {
    id: 6,
    src: "/gallery/8.jpeg",
    alt: "Classroom Setup",
    category: "Facilities",
  },
  {
    id: 7,
    src: "/gallery/9.jpeg",
    alt: "Institute Interior",
    category: "Classes",
  },
  {
    id: 8,
    src: "/gallery/11.jpeg",
    alt: "Institute Views",
    category: "Events",
  },
];

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...Array.from(new Set(galleryImages.map((img) => img.category)))];

  const filteredImages =
    selectedCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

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
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-[#0d1d50]">Our Gallery</h1>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto">
            Glimpses of our journey, our students, and the vibrant learning community at Hayabusa International
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-12 px-4"
        >
          {categories.map((category, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? "text-gray-900 shadow-lg scale-105"
                  : "bg-white text-gray-700 border-2 border-gray-300 hover:border-[#0d1d50]"
              }">
              <span
                style={{
                  backgroundColor: selectedCategory === category ? "#0d1d50" : "transparent"
                }}
                className="px-6 py-2 rounded-full font-semibold transition-all duration-300">
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 mb-16">
          {/* Gallery Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredImages.map((image, idx) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: idx * 0.05 }}
                className="relative group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 h-80"
                onClick={() => setSelectedImage(image.id)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://via.placeholder.com/400x300?text=" + image.alt;
                  }}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <h3 className="text-white font-bold text-lg mb-2">{image.alt}</h3>
                  <span style={{ color: "#f0f4ff" }} className="text-sm">{image.category}</span>
                </div>

                {/* Zoom Icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 bg-white/30 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7"
                      />
                    </svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filteredImages.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-gray-700 text-lg">No images found in this category.</p>
            </motion.div>
          )}
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full"
            >
              {/* Image */}
              <img
                src={galleryImages.find((img) => img.id === selectedImage)?.src}
                alt="Gallery"
                className="w-full h-auto rounded-lg shadow-2xl"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://via.placeholder.com/800x600?text=Image+Not+Found";
                }}
              />

              {/* Image Info */}
              <div className="mt-4 text-center">
                <p className="text-white text-lg font-semibold">
                  {galleryImages.find((img) => img.id === selectedImage)?.alt}
                </p>
                <p className="text-gray-400 text-sm">
                  {galleryImages.find((img) => img.id === selectedImage)?.category}
                </p>
              </div>

              {/* Navigation Buttons */}
              <button
                onClick={() => {
                  const currentIndex = filteredImages.findIndex((img) => img.id === selectedImage);
                  const prevIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
                  setSelectedImage(filteredImages[prevIndex].id);
                }}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 text-white hover:opacity-70 transition"
              >
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>

              <button
                onClick={() => {
                  const currentIndex = filteredImages.findIndex((img) => img.id === selectedImage);
                  const nextIndex = (currentIndex + 1) % filteredImages.length;
                  setSelectedImage(filteredImages[nextIndex].id);
                }}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 text-white hover:opacity-70 transition"
              >
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>

              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 text-white hover:text-gray-300 transition"
              >
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        )}

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r text-white py-16 px-4 mx-4 rounded-lg text-center mb-16" style={{ backgroundImage: 'linear-gradient(to right, #0d1d50, #0a1540)' }}
        >
          <h2 className="text-3xl font-bold mb-4">Become Part of Our Community</h2>
          <p className="mb-8 max-w-2xl mx-auto text-white opacity-90">
            Join hundreds of successful students who have achieved their dreams with HAYABUSA INTERNATIONAL INSTITIUTE
          </p>
          <a
            href="/register"
            className="inline-block px-10 py-4 font-bold rounded-lg hover:opacity-90 transition duration-300 text-white"
            style={{ backgroundColor: "#0d1d50" }}
          >
            Start Your Journey Today
          </a>
        </motion.div>
      </main>
      <Footer />
    </>
  );
}
