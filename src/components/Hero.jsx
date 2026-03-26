import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedinIn, FaDownload } from "react-icons/fa";
import { HiArrowDown } from "react-icons/hi";
import { personalInfo } from "../data/portfolioData";
import { useTheme } from "../context/ThemeContext";
import RotatingText from "./RotatingText";

export default function Hero() {
  const { isDark } = useTheme();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden"
    >
      {/* Radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-30 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(172,79,252,0.15) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left side - Text */}
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.6 }}
           className="text-left mt-10 md:mt-0"
        >
          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={`text-lg mb-4 font-medium ${
              isDark ? "text-primary-300" : "text-primary-600"
            }`}
          >
            ✨ Hello, I&apos;m
          </motion.p>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-4 leading-tight"
          >
            {personalInfo.name}
          </motion.h1>

          {/* Roles Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-2xl sm:text-3xl font-bold mb-6 h-10 flex flex-wrap justify-start items-center gap-2"
          >
            <span className="text-gray-600 dark:text-gray-400">I AM A</span>
            <RotatingText
              texts={["REACT DEVELOPER", "WEB DEVELOPER", "PROBLEM SOLVER"]}
              mainClassName="overflow-hidden justify-start text-primary-600 dark:text-primary-400 ml-1"
              staggerFrom="last"
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-120%", opacity: 0 }}
              staggerDuration={0.025}
              splitLevelClassName="overflow-hidden pb-1"
              transition={{ type: "spring", damping: 30, stiffness: 400 }}
              rotationInterval={2500}
            />
          </motion.div>

          {/* Intro */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className={`text-lg max-w-xl mb-10 leading-relaxed ${
              isDark ? "text-gray-400" : "text-gray-600"
            }`}
          >
            {personalInfo.intro}
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap items-center justify-start gap-4 mb-10"
          >
            <a href={personalInfo.resumeLink} className="gradient-btn" download>
              <span className="flex items-center gap-2">
                <FaDownload /> Download CV
              </span>
            </a>
            <button
              onClick={() =>
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className={`px-8 py-3 rounded-full font-semibold border-2 transition-all cursor-pointer ${
                isDark
                  ? "border-primary-500 text-primary-400 hover:bg-primary-500/10"
                  : "border-primary-500 text-primary-600 hover:bg-primary-50"
              }`}
            >
              Contact Me
            </button>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="flex justify-start gap-4"
          >
            {[
              { icon: FaGithub, href: personalInfo.github },
              { icon: FaLinkedinIn, href: personalInfo.linkedin },
            ].map(({ icon: Icon, href }, i) => (
              <motion.a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3 rounded-full transition-all ${
                  isDark
                    ? "bg-dark-700 text-gray-300 hover:bg-primary-500/20 hover:text-primary-400"
                    : "bg-primary-50 text-gray-600 hover:bg-primary-100 hover:text-primary-600"
                }`}
                whileHover={{ scale: 1.15, y: -3 }}
                whileTap={{ scale: 0.9 }}
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right side - Photo */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative flex justify-center mt-12 md:mt-0"
        >
          <div className="relative">
            {/* Decorative rotating ring */}
            <motion.div
              className="absolute -inset-4 rounded-3xl"
              style={{
                background: "linear-gradient(135deg, #ac4ffc, #f43f5e, #ac4ffc)",
                padding: "3px",
                borderRadius: "1.5rem",
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <div
                className={`w-full h-full rounded-3xl ${
                  isDark ? "bg-dark-900" : "bg-white"
                }`}
              />
            </motion.div>

            {/* Profile image with ratio and distant look */}
            <div className={`relative w-64 h-80 sm:w-72 sm:h-96 rounded-3xl overflow-hidden z-10 flex items-center justify-center ${isDark ? "bg-dark-900" : "bg-white"}`}>
              <img
                src="/profile.png"
                alt="Saakshi Jha"
                className="w-full h-full object-cover object-top origin-top"
                style={{ transform: "scale(0.85)" }} 
              />
              {/* Gradient overlay at bottom */}
              <div
                className="absolute bottom-0 left-0 right-0 h-1/3 pointer-events-none"
                style={{
                  background: "linear-gradient(to top, rgba(124,58,237,0.3), transparent)",
                }}
              />
            </div>

            {/* Floating decorative dots */}
            <motion.div
              className="absolute -top-6 -right-6 w-12 h-12 rounded-full z-20"
              style={{
                background: "linear-gradient(135deg, #ac4ffc, #f43f5e)",
              }}
              animate={{ y: [0, -10, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.div
              className="absolute -bottom-4 -left-4 w-8 h-8 rounded-full z-20"
              style={{
                background: "linear-gradient(135deg, #f43f5e, #ac4ffc)",
              }}
              animate={{ y: [0, 10, 0], scale: [1, 1.15, 1] }}
              transition={{ duration: 4, repeat: Infinity, delay: 1 }}
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className={`${isDark ? "text-primary-400" : "text-primary-500"}`}
        >
          <HiArrowDown size={24} />
        </motion.div>
      </motion.div>
    </section>
  );
}
