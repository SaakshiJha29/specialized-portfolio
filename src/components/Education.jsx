import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { education } from "../data/portfolioData";
import { FaGraduationCap } from "react-icons/fa";

// Map institutions to their logos
const logoMap = {
  "Lovely Professional University, Jalandhar": "/lpu_logo.png",
  "Lovely Professional University, Punjab": "/lpu_logo.png",
  "Kendriya Vidyalaya, AFS Thane": "/kvs_logo.png",
  "Kendriya Vidyalaya Air Force Station Thane": "/kvs_logo.png",
  "Kendriya Vidyalaya No. 1, Naval Base, Kochi": "/kvs_logo.png",
};

function getlogo(institution) {
  for (const key of Object.keys(logoMap)) {
    if (institution.includes(key) || key.includes(institution.split(",")[0])) {
      return logoMap[key];
    }
  }
  return null;
}

export default function Education() {
  const { isDark } = useTheme();

  return (
    <section id="education" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-heading"
        >
          <span className="gradient-text">Education</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-subheading"
        >
          My academic journey
        </motion.p>

        <div className="relative mt-12">
          {/* Timeline line */}
          <div
            className={`absolute left-8 md:left-1/2 top-4 bottom-4 w-1 ${
              isDark ? "bg-primary-500/20" : "bg-primary-200"
            } rounded-full -translate-x-1/2`}
          />

          {education.map((edu, i) => {
            const logo = getlogo(edu.institution);

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`relative flex items-center gap-8 mb-16 ${
                  i % 2 === 0
                    ? "md:flex-row"
                    : "md:flex-row-reverse md:text-right"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 z-10 hidden md:block">
                  <motion.div
                    className={`w-14 h-14 rounded-full flex items-center justify-center border-4 ${
                      isDark ? "border-dark-900" : "border-gray-50"
                    }`}
                    style={{
                      background: "linear-gradient(135deg, #ac4ffc, #f43f5e)",
                      boxShadow: "0 0 20px rgba(172, 79, 252, 0.4)",
                    }}
                    whileHover={{ scale: 1.1, rotate: 10 }}
                  >
                    <FaGraduationCap className="text-white" size={24} />
                  </motion.div>
                </div>

                {/* Content */}
                <div
                  className={`w-full md:w-[calc(50%-4rem)] ${
                    i % 2 === 0 ? "md:pr-8" : "md:pl-8"
                  }`}
                >
                  <div className="glass-card p-8 group hover:-translate-y-2 transition-transform duration-300">
                    {/* Logo + period row */}
                    <div
                      className={`flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6 ${
                        i % 2 !== 0 ? "md:flex-row-reverse md:justify-start" : ""
                      }`}
                    >
                      {logo && (
                        <motion.div
                          className={`w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 ${
                            isDark ? "bg-white/10" : "bg-white"
                          } p-2 shadow-lg border border-primary-500/20`}
                          whileHover={{ scale: 1.1, rotate: 5 }}
                        >
                          <img
                            src={logo}
                            alt={edu.institution}
                            className="w-full h-full object-contain drop-shadow-sm"
                          />
                        </motion.div>
                      )}
                      <div className="flex-1">
                        <span
                          className={`text-sm font-bold px-4 py-1.5 rounded-full inline-block tracking-wide ${
                            isDark
                              ? "bg-primary-500/15 text-primary-300 border border-primary-500/30"
                              : "bg-primary-50 text-primary-600 border border-primary-200"
                          }`}
                        >
                          {edu.period}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-2xl font-black mb-2 leading-tight">
                      {edu.degree}
                    </h3>
                    <p
                      className={`text-lg font-semibold mb-4 ${
                        isDark ? "text-primary-400" : "text-primary-600"
                      }`}
                    >
                      {edu.institution}
                    </p>
                    <p
                      className={`text-base leading-relaxed mb-6 ${
                        isDark ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      {edu.description}
                    </p>
                    
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10">
                      <span className="text-sm font-semibold uppercase tracking-wider opacity-70">Result:</span>
                      <span
                        className={`text-lg font-black ${
                          isDark ? "text-accent-400" : "text-accent-600"
                        }`}
                      >
                         {edu.grade}
                      </span>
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
