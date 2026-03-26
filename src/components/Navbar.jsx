import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { BsSunFill, BsMoonStarsFill } from "react-icons/bs";
import { useTheme } from "../context/ThemeContext";
import { navLinks } from "../data/portfolioData";

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? isDark
            ? "bg-dark-900/80 backdrop-blur-xl shadow-lg shadow-primary-900/20"
            : "bg-white/80 backdrop-blur-xl shadow-lg shadow-primary-200/30"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.a
          href="#"
          className="text-2xl font-black tracking-tight flex items-center gap-1"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-accent-400">
            Saakshi
          </span>
          <span className={isDark ? "text-white" : "text-gray-900"}>Jha</span>
        </motion.a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <motion.button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                isDark
                  ? "text-gray-300 hover:text-white hover:bg-primary-500/10"
                  : "text-gray-600 hover:text-primary-700 hover:bg-primary-50"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {link.label}
            </motion.button>
          ))}

          {/* Theme Toggle */}
          <motion.button
            onClick={toggleTheme}
            className={`ml-3 p-2.5 rounded-full cursor-pointer ${
              isDark
                ? "bg-dark-700 text-yellow-400 hover:bg-dark-600"
                : "bg-primary-100 text-primary-600 hover:bg-primary-200"
            } transition-colors`}
            whileHover={{ scale: 1.1, rotate: 15 }}
            whileTap={{ scale: 0.9 }}
          >
            {isDark ? <BsSunFill size={16} /> : <BsMoonStarsFill size={16} />}
          </motion.button>
        </div>

        {/* Mobile Buttons */}
        <div className="flex md:hidden items-center gap-2">
          <motion.button
            onClick={toggleTheme}
            className={`p-2.5 rounded-full cursor-pointer ${
              isDark
                ? "bg-dark-700 text-yellow-400"
                : "bg-primary-100 text-primary-600"
            }`}
            whileTap={{ scale: 0.9 }}
          >
            {isDark ? <BsSunFill size={16} /> : <BsMoonStarsFill size={16} />}
          </motion.button>
          <motion.button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`p-2.5 rounded-full cursor-pointer ${
              isDark ? "text-white" : "text-gray-800"
            }`}
            whileTap={{ scale: 0.9 }}
          >
            {mobileOpen ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden overflow-hidden ${
              isDark
                ? "bg-dark-800/95 backdrop-blur-xl"
                : "bg-white/95 backdrop-blur-xl"
            }`}
          >
            <div className="flex flex-col px-6 py-4 gap-1">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleNavClick(link.href)}
                  className={`px-4 py-3 rounded-xl text-left font-medium transition-colors cursor-pointer ${
                    isDark
                      ? "text-gray-300 hover:text-white hover:bg-primary-500/10"
                      : "text-gray-600 hover:text-primary-700 hover:bg-primary-50"
                  }`}
                >
                  {link.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
