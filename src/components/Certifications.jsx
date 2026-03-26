import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { certifications } from "../data/portfolioData";
import { FaExternalLinkAlt, FaAward, FaTimes, FaSearchPlus } from "react-icons/fa";
import {
  HiAcademicCap,
  HiSparkles,
  HiLightningBolt,
  HiChip,
} from "react-icons/hi";

const certIcons = [HiLightningBolt, HiAcademicCap, HiChip, HiSparkles];
const certColors = [
  { from: "#7c3aed", to: "#a855f7" },
  { from: "#0ea5e9", to: "#38bdf8" },
  { from: "#f59e0b", to: "#fbbf24" },
  { from: "#10b981", to: "#34d399" },
];

export default function Certifications() {
  const { isDark } = useTheme();
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certifications" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-heading"
        >
          <span className="gradient-text">Certifications</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-subheading"
        >
          Achievements & credentials
        </motion.p>

        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {certifications.map((cert, i) => {
            const Icon = certIcons[i % certIcons.length];
            const color = certColors[i % certColors.length];

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="group relative"
              >
                {/* Gradient border glow on hover */}
                <div
                  className="absolute -inset-[1px] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"
                  style={{
                    background: `linear-gradient(135deg, ${color.from}, ${color.to})`,
                  }}
                />

                <div
                  className={`relative rounded-2xl p-8 h-full overflow-hidden transition-all duration-300 ${
                    isDark
                      ? "bg-dark-800 border border-dark-600 group-hover:border-transparent"
                      : "bg-white border border-primary-100 group-hover:border-transparent shadow-sm group-hover:shadow-xl"
                  }`}
                >
                  {/* Background accent gradient */}
                  <div
                    className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-[0.07] group-hover:opacity-[0.12] transition-opacity duration-500 -translate-y-1/2 translate-x-1/2"
                    style={{
                      background: `radial-gradient(circle, ${color.from}, transparent 70%)`,
                    }}
                  />

                  {/* Number badge */}
                  <div className="absolute top-4 right-4 text-5xl font-black opacity-[0.04] select-none">
                    {String(i + 1).padStart(2, "0")}
                  </div>

                    <div className="relative z-10">
                    {/* Header row */}
                    <div className="flex items-start gap-5 mb-5">
                      <motion.div
                        className="w-16 h-16 rounded-xl flex items-center justify-center shrink-0"
                        style={{
                          background: `linear-gradient(135deg, ${color.from}22, ${color.to}22)`,
                          border: `1px solid ${color.from}33`,
                        }}
                        whileHover={{ rotate: 10, scale: 1.1 }}
                      >
                        <Icon
                          style={{ color: color.from }}
                          size={32}
                        />
                      </motion.div>
                      <div className="flex-1 min-w-0 pt-1">
                        <h3 className="text-xl font-bold mb-2 leading-tight">
                          {cert.title}
                        </h3>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className="text-sm font-semibold"
                            style={{ color: color.from }}
                          >
                            {cert.organization}
                          </span>
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full ${
                              isDark
                                ? "bg-dark-700 text-gray-400"
                                : "bg-gray-100 text-gray-500"
                            }`}
                          >
                            {cert.date}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Certificate Image Preview */}
                    {cert.image && (
                      <motion.div
                        className="relative mb-6 rounded-xl overflow-hidden cursor-pointer group/img"
                        onClick={() => setSelectedCert(cert)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        style={{
                          border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
                        }}
                      >
                        <img
                          src={cert.image}
                          alt={`${cert.title} certificate`}
                          className="w-full h-44 object-cover object-top transition-transform duration-500 group-hover/img:scale-105"
                          loading="lazy"
                          style={{
                            backgroundColor: isDark ? '#1e293b' : '#f1f5f9',
                          }}
                        />
                        {/* Hover overlay */}
                        <div
                          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-all duration-300"
                          style={{
                            background: `linear-gradient(135deg, ${color.from}88, ${color.to}88)`,
                          }}
                        >
                          <div className="flex items-center gap-2 text-white font-semibold text-sm bg-black/30 px-4 py-2 rounded-full backdrop-blur-sm">
                            <FaSearchPlus size={14} />
                            View Certificate
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Description */}
                    <p
                      className={`text-sm leading-relaxed mb-6 ${
                        isDark ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      {cert.description}
                    </p>

                    {/* Footer */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <FaAward
                          style={{ color: color.from }}
                          size={14}
                          className="opacity-60"
                        />
                        <span
                          className={`text-xs font-medium ${
                            isDark ? "text-gray-500" : "text-gray-400"
                          }`}
                        >
                          Verified Credential
                        </span>
                      </div>
                      {cert.link && (
                        <motion.a
                          href={cert.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg transition-all"
                          style={{
                            color: color.from,
                            background: `${color.from}15`,
                          }}
                          whileHover={{ scale: 1.05, x: 2 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          View Link <FaExternalLinkAlt size={12} />
                        </motion.a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Full-screen lightbox modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
            onClick={() => setSelectedCert(null)}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

            {/* Modal content */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-4xl w-full max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <motion.button
                onClick={() => setSelectedCert(null)}
                className="absolute -top-12 right-0 text-white/70 hover:text-white transition-colors p-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm cursor-pointer"
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaTimes size={20} />
              </motion.button>

              {/* Certificate image */}
              <div
                className={`rounded-2xl overflow-hidden shadow-2xl ${
                  isDark ? "bg-dark-800" : "bg-white"
                }`}
              >
                <img
                  src={selectedCert.image}
                  alt={`${selectedCert.title} certificate`}
                  className="w-full h-auto max-h-[70vh] object-contain"
                  style={{
                    backgroundColor: isDark ? '#1e293b' : '#f8fafc',
                  }}
                />
                {/* Info bar */}
                <div
                  className={`p-5 flex items-center justify-between border-t ${
                    isDark ? "border-dark-600" : "border-gray-100"
                  }`}
                >
                  <div>
                    <h3 className="text-lg font-bold">{selectedCert.title}</h3>
                    <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                      {selectedCert.organization} · {selectedCert.date}
                    </p>
                  </div>
                  {selectedCert.link && (
                    <a
                      href={selectedCert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-xl text-white transition-all hover:scale-105"
                      style={{
                        background: "linear-gradient(135deg, #ac4ffc, #f43f5e)",
                      }}
                    >
                      Open Original <FaExternalLinkAlt size={12} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
