
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { personalInfo, navLinks } from "../data/portfolioData";
import { FaGithub, FaLinkedinIn, FaHeart } from "react-icons/fa";

export default function Footer() {
  const { isDark } = useTheme();
  const year = new Date().getFullYear();

  return (
    <footer
      className={`relative pt-16 pb-8 px-6 ${
        isDark ? "bg-dark-800/50" : "bg-primary-50/50"
      }`}
    >
      {/* Gradient divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold gradient-text mb-3">
              &lt;SJ /&gt;
            </h3>
            <p
              className={`text-sm leading-relaxed ${
                isDark ? "text-gray-400" : "text-gray-600"
              }`}
            >
              Passionate full-stack developer building clean, responsive, and
              user-focused web applications.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`text-sm py-1 transition-colors ${
                    isDark
                      ? "text-gray-400 hover:text-primary-400"
                      : "text-gray-600 hover:text-primary-600"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex gap-3">
              {[
                { icon: FaGithub, href: personalInfo.github },
                { icon: FaLinkedinIn, href: personalInfo.linkedin },
              ].map(({ icon: Icon, href }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-xl transition-all ${
                    isDark
                      ? "bg-dark-700 text-gray-400 hover:text-primary-400 hover:bg-primary-500/10"
                      : "bg-white text-gray-600 hover:text-primary-600 hover:bg-primary-50 shadow-sm"
                  }`}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div
          className={`border-t pt-6 text-center text-sm ${
            isDark
              ? "border-dark-600 text-gray-500"
              : "border-primary-100 text-gray-400"
          }`}
        >
          <p className="flex items-center justify-center gap-1">
            © {year} {personalInfo.name}. Made with{" "}
            <FaHeart className="text-primary-500 text-xs" /> using React
          </p>
        </div>
      </div>
    </footer>
  );
}
