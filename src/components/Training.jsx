import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { training } from "../data/portfolioData";
import { FiExternalLink } from "react-icons/fi";
import { FaGraduationCap } from "react-icons/fa";

export default function Training() {
  const { isDark } = useTheme();

  return (
    <section id="training" className="py-20 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-accent-500">
              Training
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full" />
        </motion.div>

        <div className="flex justify-center">
          {training.map((item, i) => (
            <motion.a
              key={i}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className={`group relative w-full sm:w-3/4 md:w-2/3 p-8 rounded-3xl overflow-hidden transition-all duration-300 ${
                isDark
                  ? "bg-dark-800/80 hover:bg-dark-700 border border-dark-600 hover:border-primary-500/50"
                  : "bg-white hover:bg-primary-50 border border-primary-100 hover:border-primary-300 shadow-xl shadow-primary-900/5"
              }`}
            >
              {/* Decorative accent */}
              <div className="absolute top-0 right-0 p-32 bg-primary-500/10 rounded-full blur-3xl -mr-16 -mt-16 transition-opacity group-hover:opacity-75 opacity-0" />
              
              <div className="relative z-10 flex flex-col items-center text-center gap-6">
                <div className={`p-5 rounded-2xl ${
                  isDark ? "bg-dark-700 text-primary-400" : "bg-primary-100 text-primary-600"
                } group-hover:scale-110 transition-transform duration-300`}>
                  <FaGraduationCap size={48} />
                </div>
                
                <div className="w-full">
                  <h3 className={`text-2xl font-bold mb-2 group-hover:text-primary-500 transition-colors ${
                    isDark ? "text-white" : "text-gray-900"
                  }`}>
                    {item.title}
                  </h3>
                  
                  <div className={`flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-sm font-medium mb-4 ${
                    isDark ? "text-primary-400" : "text-primary-600"
                  }`}>
                    <span className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                      {item.organization}
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                      {item.date}
                    </span>
                  </div>
                  
                  <p className={`text-base leading-relaxed ${
                    isDark ? "text-gray-400" : "text-gray-600"
                  }`}>
                    {item.description}
                  </p>
                </div>

                <div className={`mt-4 inline-flex items-center gap-2 font-semibold text-sm ${
                  isDark ? "text-white group-hover:text-primary-400" : "text-gray-900 group-hover:text-primary-600"
                } transition-colors`}>
                  View Certificate <FiExternalLink className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
