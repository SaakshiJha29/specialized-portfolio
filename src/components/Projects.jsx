import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { projects } from "../data/portfolioData";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { HiCode, HiLightningBolt, HiSparkles, HiCube } from "react-icons/hi";

const projectIcons = [HiCode, HiLightningBolt, HiCube, HiSparkles];
const projectColors = [
  { from: "#7c3aed", to: "#a855f7", text: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/20" },
  { from: "#0ea5e9", to: "#38bdf8", text: "text-sky-400", bg: "bg-sky-500/10", border: "border-sky-500/20" },
  { from: "#e11d48", to: "#fb7185", text: "text-rose-400", bg: "bg-rose-500/10", border: "border-rose-500/20" },
  { from: "#10b981", to: "#34d399", text: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
];

export default function Projects() {
  const { isDark } = useTheme();

  return (
    <section id="projects" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-heading"
        >
          My <span className="gradient-text">Projects</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-subheading"
        >
          Projects I&apos;ve completed
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => {
            const Icon = projectIcons[i % projectIcons.length];
            const color = projectColors[i % projectColors.length];

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="group relative"
              >
                {/* Gradient glow border on hover */}
                <div
                  className="absolute -inset-[1px] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"
                  style={{
                    background: `linear-gradient(135deg, ${color.from}, ${color.to})`,
                  }}
                />

                <div
                  className={`relative rounded-2xl p-6 h-full overflow-hidden transition-all duration-300 ${
                    isDark
                      ? "bg-dark-800 border border-dark-600 group-hover:border-transparent"
                      : "bg-white border border-primary-100 group-hover:border-transparent shadow-sm group-hover:shadow-xl"
                  }`}
                >
                  {/* Background accent gradient */}
                  <div
                    className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-[0.05] group-hover:opacity-[0.1] transition-opacity duration-500 -translate-y-1/2 translate-x-1/3"
                    style={{
                      background: `radial-gradient(circle, ${color.from}, transparent 70%)`,
                    }}
                  />

                  {/* Project number watermark */}
                  <div className="absolute top-4 right-4 text-7xl font-black opacity-[0.03] select-none group-hover:opacity-[0.06] transition-opacity">
                    {String(i + 1).padStart(2, "0")}
                  </div>

                  <div className="relative z-20 flex flex-col h-full">
                    {/* Project Image */}
                    {project.image && (
                      <div className="w-full h-56 mb-6 rounded-xl overflow-hidden shadow-sm relative group/image bg-gray-50 dark:bg-dark-800 px-2 pt-2">
                        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity z-10" />
                        <img 
                          src={project.image} 
                          alt={project.title} 
                          className="w-full h-full object-contain object-bottom transform group-hover/image:scale-105 transition-transform duration-700 rounded-t-lg shadow-sm"
                        />
                      </div>
                    )}

                    {/* Header Row: Icon + Title */}
                    <div className="flex items-start gap-4 mb-4">
                      <motion.div
                        className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm"
                        style={{
                          background: `linear-gradient(135deg, ${color.from}22, ${color.to}22)`,
                          border: `1px solid ${color.from}33`,
                        }}
                        whileHover={{ rotate: 10, scale: 1.1 }}
                      >
                        <Icon style={{ color: color.from }} size={24} />
                      </motion.div>
                      <div className="flex-1 min-w-0 pt-1">
                        <h3
                          className={`text-xl font-bold leading-tight transition-colors duration-300 ${
                            isDark ? "text-slate-100" : "text-slate-900"
                          }`}
                        >
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    {/* Description */}
                    <p
                      className={`text-sm leading-relaxed mb-6 flex-grow ${
                        isDark ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      {project.description}
                    </p>

                    {/* Tech tags (Neon highlighted) */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.techStack.map((tech, j) => (
                        <span
                          key={j}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-semibold tracking-wide border transition-colors ${
                            isDark
                              ? `${color.text} ${color.bg} ${color.border}`
                              : `text-gray-700 bg-gray-50 border-gray-200 group-hover:${color.text} group-hover:${color.bg} group-hover:${color.border}`
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links Footer */}
                    <div className="flex items-center gap-3 mt-auto">
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all w-full justify-center ${
                          isDark
                            ? "bg-dark-700 hover:bg-dark-600 text-gray-300 hover:text-white"
                            : "bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-gray-900"
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <FaGithub size={16} /> Code
                      </motion.a>
                      
                      {project.live && project.live !== "#" && (
                        <motion.a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold shadow-md text-white transition-all w-full justify-center"
                          style={{
                            background: `linear-gradient(135deg, ${color.from}, ${color.to})`,
                          }}
                          whileHover={{ scale: 1.02, filter: "brightness(1.1)" }}
                          whileTap={{ scale: 0.98 }}
                        >
                          Live Demo <FaExternalLinkAlt size={12} />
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
    </section>
  );
}
