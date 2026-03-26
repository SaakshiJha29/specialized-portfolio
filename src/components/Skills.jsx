import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { skills } from "../data/portfolioData";
import * as SiIcons from "react-icons/si";
import { FaJava } from "react-icons/fa";

const iconMap = { ...SiIcons, FaJava };

function getIcon(iconName) {
  return iconMap[iconName] || SiIcons.SiCodepen;
}

export default function Skills() {
  const { isDark } = useTheme();

  return (
    <section id="skills" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-heading"
        >
          Tech <span className="gradient-text">Stack</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-subheading"
        >
          Technologies I work with
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((category, catIdx) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIdx * 0.1 }}
              className="glass-card p-6"
            >
              <h3
                className={`text-xl font-bold mb-5 flex items-center gap-2 ${
                  isDark ? "text-primary-300" : "text-primary-600"
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{
                    background: "linear-gradient(135deg, #ac4ffc, #f43f5e)",
                  }}
                />
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.items.map((item, i) => {
                  const Icon = getIcon(item.icon);
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: catIdx * 0.1 + i * 0.04 }}
                      whileHover={{
                        scale: 1.08,
                        boxShadow: `0 0 20px ${item.color}33`,
                      }}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all cursor-default ${
                        isDark
                          ? "bg-dark-700/80 hover:bg-dark-600"
                          : "bg-white hover:bg-primary-50 shadow-sm"
                      }`}
                    >
                      <Icon style={{ color: item.color }} size={18} />
                      <span>{item.name}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
