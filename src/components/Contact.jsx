import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { personalInfo } from "../data/portfolioData";
import {
  FaLinkedinIn,
  FaGithub,
  FaPaperPlane,
} from "react-icons/fa";
import { HiMail } from "react-icons/hi";
import BorderGlow from "./BorderGlow";
import emailjs from "@emailjs/browser";

const contactInfo = [
  {
    icon: HiMail,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    icon: FaLinkedinIn,
    label: "LinkedIn",
    value: "Saakshi Jha",
    href: personalInfo.linkedin,
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "SaakshiJha29",
    href: personalInfo.github,
  },
];

export default function Contact() {
  const { isDark } = useTheme();
  const formRef = useRef();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await emailjs.sendForm(
        "service_kgadidc",
        "template_k0zx90g",
        formRef.current,
        "uXEf_ak46XmHX4dqu"
      );
      setSubmitted(true);
      formRef.current.reset();
      setTimeout(() => setSubmitted(false), 4000);
    } catch (err) {
      setError("Failed to send. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-heading"
        >
          Get In <span className="gradient-text">Touch</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-subheading"
        >
          Let&apos;s build something amazing together
        </motion.p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6">
              Let&apos;s <span className="gradient-text">connect</span>
            </h3>
            <p
              className={`mb-8 leading-relaxed ${
                isDark ? "text-gray-400" : "text-gray-600"
              }`}
            >
              I&apos;m always open to discussing new projects, creative ideas,
              or opportunities to be part of something great. Feel free to reach
              out!
            </p>

            <div className="space-y-4">
              {contactInfo.map(({ icon: Icon, label, value, href }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="glass-card p-4 flex items-center gap-4 block"
                  whileHover={{ x: 5 }}
                >
                  <div
                    className="p-3 rounded-xl"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(172,79,252,0.2), rgba(244,63,94,0.2))",
                    }}
                  >
                    <Icon className="text-primary-400" size={20} />
                  </div>
                  <div>
                    <p
                      className={`text-xs ${
                        isDark ? "text-gray-500" : "text-gray-400"
                      }`}
                    >
                      {label}
                    </p>
                    <p className="font-medium text-sm">{value}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="h-full"
          >
            <BorderGlow
              glowColor={isDark ? "280 80 65" : "280 80 45"}
              backgroundColor={isDark ? "#1a1025" : "#ffffff"}
              borderRadius={24}
              glowRadius={3}
              glowIntensity={2}
              coneSpread={45}
              animated={true}
              colors={
                isDark 
                ? ['#c47aff', '#fb7185', '#dba8ff'] 
                : ['#9735e0', '#f43f5e', '#ac4ffc']
              }
              className="h-full w-full"
            >
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="p-8 space-y-5 h-full relative"
              >
            {/* Name field */}
            <div>
              <label
                className={`block text-sm font-medium mb-2 ${
                  isDark ? "text-gray-300" : "text-gray-700"
                }`}
              >
                Name
              </label>
              <input
                type="text"
                name="from_name"
                required
                className={`w-full px-4 py-3 rounded-xl outline-none transition-all border ${
                  isDark
                    ? "bg-dark-700/50 border-primary-500/20 text-white focus:border-primary-500 focus:bg-dark-700"
                    : "bg-white border-primary-200 text-gray-800 focus:border-primary-500"
                }`}
                placeholder="Your name"
              />
            </div>

            {/* Message field */}
            <div>
              <label
                className={`block text-sm font-medium mb-2 ${
                  isDark ? "text-gray-300" : "text-gray-700"
                }`}
              >
                Message
              </label>
              <textarea
                name="message"
                required
                rows={5}
                className={`w-full px-4 py-3 rounded-xl outline-none transition-all border resize-none ${
                  isDark
                    ? "bg-dark-700/50 border-primary-500/20 text-white focus:border-primary-500 focus:bg-dark-700"
                    : "bg-white border-primary-200 text-gray-800 focus:border-primary-500"
                }`}
                placeholder="Your message"
              />
            </div>

            {error && (
              <p className="text-red-400 text-sm text-center">{error}</p>
            )}

            <motion.button
              type="submit"
              className="gradient-btn w-full !py-3.5 cursor-pointer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={loading}
            >
              <span className="flex items-center justify-center gap-2">
                {loading ? (
                  "Sending..."
                ) : submitted ? (
                  "Message Sent! ✨"
                ) : (
                  <>
                    <FaPaperPlane /> Send Message
                  </>
                )}
              </span>
            </motion.button>
              </form>
            </BorderGlow>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
