import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { FaCode, FaServer, FaLightbulb } from "react-icons/fa";

const highlights = [
  { icon: FaCode, label: "Frontend", desc: "React, Tailwind, Modern UI" },
  { icon: FaServer, label: "Backend", desc: "Node.js, Express, MongoDB" },
  { icon: FaLightbulb, label: "Problem Solver", desc: "DSA, System Design" },
];

export default function About() {
  const { isDark } = useTheme();

  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-heading text-center uppercase"
        >
          About <span className="gradient-text">Me</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-subheading text-center"
        >
          My core expertise and skills
        </motion.p>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {highlights.map(({ icon: Icon, label, desc }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="glass-card p-8 flex flex-col items-center text-center gap-6 hover:-translate-y-2 transition-transform duration-300"
            >
              <div
                className="p-5 rounded-2xl"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(172,79,252,0.2), rgba(244,63,94,0.2))",
                }}
              >
                <Icon className="text-primary-400" size={36} />
              </div>
              <div>
                <h4 className="font-bold text-xl mb-3">{label}</h4>
                <p
                  className={`text-base leading-relaxed max-w-xs mx-auto ${
                    isDark ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  {desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
