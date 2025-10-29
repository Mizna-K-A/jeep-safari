"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-green-100 to-amber-50 dark:from-zinc-900 dark:to-black text-gray-900 dark:text-zinc-50 scroll-smooth">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border-b border-gray-200 dark:border-zinc-800 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Image src="/icon.png" alt="Jeep Safari Logo" width={40} height={40} />
            <span className="text-lg sm:text-xl font-bold text-green-700 dark:text-green-400">
              Joe Challenger
            </span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex gap-8 text-sm font-medium">
            {["Home", "About", "Packages", "Gallery", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-green-700 dark:hover:text-green-400 transition"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Book Now Button */}
          <a
            href="/plans"
            className="hidden md:inline-block bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-full font-semibold transition transform hover:scale-105"
          >
            Book Now
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative w-full h-[85vh] sm:h-[90vh] flex items-center justify-center overflow-hidden mt-[70px] sm:mt-[80px]"
      >
        <Image
          src="/jeep-safari.jpg"
          alt="Jeep Safari Adventure"
          fill
          className="object-cover opacity-90"
          priority
        />
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white mb-4 leading-snug"
          >
            Explore the Wild with Our Jeep Safari
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-base sm:text-lg md:text-2xl text-gray-200 max-w-2xl mb-6"
          >
            Discover hidden trails, stunning landscapes, and the thrill of adventure.
          </motion.p>
          <motion.a
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            href="/plans"
            className="bg-green-600 hover:bg-green-700 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full text-base sm:text-lg font-semibold transition transform hover:scale-105"
          >
            Book Your Ride
          </motion.a>
        </div>
      </section>

      {/* About Section */}
      <motion.section
        id="about"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto py-12 sm:py-16 px-4 sm:px-6 text-center"
      >
        <h2 className="text-2xl sm:text-3xl font-bold mb-6">Why Choose Our Safari?</h2>
        <p className="text-base sm:text-lg text-gray-700 dark:text-zinc-300 max-w-3xl mx-auto">
          Our Jeep Safaris offer a one-of-a-kind experience through the heart of nature.
          From breathtaking mountain views to deep forest adventures, our expert guides
          ensure a safe and unforgettable journey filled with stories and memories to cherish.
        </p>
      </motion.section>

      {/* Packages Section */}
      <motion.section
        id="packages"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-green-50 dark:bg-zinc-800 py-12 sm:py-16"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">Our Packages</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[
              {
                title: "Morning Safari",
                desc: "Start your day with fresh air and golden sunlight through the forest.",
                price: "₹2,000 / person",
              },
              {
                title: "Evening Safari",
                desc: "Catch mesmerizing sunsets and spot wildlife at dusk.",
                price: "₹2,500 / person",
              },
              {
                title: "Full-Day Adventure",
                desc: "Experience the complete thrill with meals and guided exploration.",
                price: "₹4,000 / person",
              },
            ].map((pkg, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                className="bg-white dark:bg-zinc-900 shadow-lg rounded-2xl p-6 flex flex-col items-center text-center hover:shadow-2xl transition"
              >
                <h3 className="text-xl sm:text-2xl font-semibold mb-3">{pkg.title}</h3>
                <p className="text-gray-600 dark:text-zinc-400 mb-4 text-sm sm:text-base">
                  {pkg.desc}
                </p>
                <p className="text-lg font-bold mb-6">{pkg.price}</p>
                <a
                  href="/plans"
                  className="bg-green-600 hover:bg-green-700 text-white px-5 sm:px-6 py-2 rounded-full transition transform hover:scale-105 text-sm sm:text-base"
                >
                  Book Now
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Gallery Section */}
      <motion.section
        id="gallery"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="py-12 sm:py-16 bg-white dark:bg-zinc-900"
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">Gallery</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4 sm:px-6">
          {["jeep1.jpeg", "jeep2.jpg", "jeep3.jpg", "jeep4.jpg", "jeep5.jpeg", "jeep6.jpg"].map(
            (img, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="relative w-full h-56 sm:h-64 overflow-hidden rounded-xl shadow-md"
              >
                <Image src={`/${img}`} alt="Safari Image" fill className="object-cover" />
              </motion.div>
            )
          )}
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section
        id="testimonials"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="py-12 sm:py-16 px-4 sm:px-6 bg-green-100 dark:bg-zinc-800 text-center"
      >
        <h2 className="text-2xl sm:text-3xl font-bold mb-10">What Our Guests Say</h2>
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {[
            {
              name: "Aarav Mehta",
              feedback:
                "An incredible adventure! The guides were friendly and knowledgeable. Highly recommended for nature lovers!",
            },
            {
              name: "Sofia Nair",
              feedback:
                "Loved every moment — from the jeep ride to the stunning views. A perfect blend of thrill and beauty.",
            },
            {
              name: "Rahul Kumar",
              feedback:
                "A must-do experience! The team ensured safety and fun throughout. Definitely coming back!",
            },
          ].map((t, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              className="bg-white dark:bg-zinc-900 rounded-2xl shadow-md p-6"
            >
              <p className="text-gray-600 dark:text-zinc-300 italic mb-4 text-sm sm:text-base">
                “{t.feedback}”
              </p>
              <h4 className="font-semibold text-green-700 dark:text-green-400 text-sm sm:text-base">
                — {t.name}
              </h4>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Contact Section */}
      <section id="contact" className="py-12 sm:py-16 px-4 sm:px-6 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6">Book Your Jeep Safari</h2>
        <p className="text-gray-700 dark:text-zinc-300 mb-8 text-sm sm:text-base">
          Call us at <strong>+91 98765 43210</strong> or email{" "}
          <a href="mailto:info@jeepsafari.com" className="text-green-600 hover:underline">
            info@jeepsafari.com
          </a>
        </p>
        <a
          href="https://wa.me/917902355627"
          className="bg-green-600 hover:bg-green-700 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full text-base sm:text-lg font-semibold transition transform hover:scale-105"
        >
          WhatsApp Us
        </a>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-300 py-6 text-center text-sm sm:text-base">
        © {new Date().getFullYear()} Joe Challenger Safari Adventures. All rights reserved.
      </footer>
    </div>
  );
}
