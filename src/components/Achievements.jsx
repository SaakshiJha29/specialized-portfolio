import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { achievements } from "../data/portfolioData";
import { SiHackerrank, SiLeetcode, SiGithub } from "react-icons/si";
import { FaTrophy } from "react-icons/fa";

const iconMap = {
  SiHackerrank: SiHackerrank,
  SiLeetcode: SiLeetcode,
  SiGithub: SiGithub,
  FaTrophy: FaTrophy,
};

export default function Achievements() {
  const { isDark } = useTheme();

  return (
    <section id="achievements" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-accent-500">
              My Achievements
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, i) => {
            const Icon = iconMap[achievement.icon] || FaTrophy;
            return (
              <motion.a
                key={i}
                href={achievement.link}
                target={achievement.link !== "#" ? "_blank" : undefined}
                rel={achievement.link !== "#" ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`group cursor-pointer relative p-6 rounded-2xl aspect-square flex flex-col items-center justify-center text-center overflow-hidden transition-all duration-300 ${
                  isDark
                    ? "bg-dark-800/50 hover:bg-dark-700/80 border border-dark-600 hover:border-primary-500/50"
                    : "bg-white hover:bg-primary-50/50 border border-primary-100 hover:border-primary-300 shadow-xl shadow-primary-900/5"
                }`}
              >
                {/* Background Glow */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 bg-gradient-to-br from-primary-500 to-accent-500`}
                />

                <div className="relative z-10 flex flex-col items-center gap-4">
                  <div
                    className={`p-4 rounded-xl ${
                      isDark
                        ? "bg-dark-700 text-primary-400 group-hover:text-primary-300"
                        : "bg-primary-50 text-primary-600 group-hover:text-primary-700"
                    } transition-colors duration-300`}
                  >
                    <Icon size={32} />
                  </div>
                  
                  <div>
                    <h3
                      className={`font-bold mb-2 group-hover:text-primary-500 transition-colors duration-300 ${
                        isDark ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {achievement.title}
                    </h3>
                    <p
                      className={`text-sm tracking-wide font-medium mb-2 ${
                        isDark ? "text-primary-400/80" : "text-primary-600/80"
                      }`}
                    >
                      {achievement.platform}
                    </p>
                    <p
                      className={`text-xs leading-relaxed ${
                        isDark ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
