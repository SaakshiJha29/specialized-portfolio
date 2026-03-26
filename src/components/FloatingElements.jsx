import { motion } from "framer-motion";

const blobs = [
  { size: 300, x: "10%", y: "20%", color: "rgba(99,102,241,0.08)", delay: 0 },
  { size: 250, x: "70%", y: "10%", color: "rgba(244,63,94,0.08)", delay: 1 },
  { size: 350, x: "80%", y: "60%", color: "rgba(99,102,241,0.06)", delay: 2 },
  { size: 200, x: "20%", y: "75%", color: "rgba(244,63,94,0.06)", delay: 0.5 },
  { size: 180, x: "50%", y: "40%", color: "rgba(99,102,241,0.05)", delay: 1.5 },
  { size: 280, x: "5%", y: "50%", color: "rgba(244,63,94,0.07)", delay: 3 },
];

export default function FloatingElements() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {blobs.map((blob, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: blob.size,
            height: blob.size,
            left: blob.x,
            top: blob.y,
            background: `radial-gradient(circle, ${blob.color}, transparent 70%)`,
            filter: "blur(40px)",
          }}
          animate={{
            y: [0, -40, 20, 0],
            x: [0, 20, -15, 0],
            scale: [1, 1.15, 0.95, 1],
          }}
          transition={{
            duration: 12 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: blob.delay,
          }}
        />
      ))}
    </div>
  );
}
