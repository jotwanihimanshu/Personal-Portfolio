import { motion, useScroll, useTransform } from "framer-motion";

const gridColors = {
  home: "rgba(59, 130, 246, 0.15)",      // blue
  about: "rgba(16, 185, 129, 0.15)",     // green
  skills: "rgba(245, 158, 11, 0.15)",    // amber
  experience: "rgba(139, 92, 246, 0.15)",// violet
  work: "rgba(236, 72, 153, 0.15)",      // pink
  contact: "rgba(34, 197, 94, 0.15)"     // emerald
};

const Background = ({ activeSection }) => {
  // Scroll-based parallax
  const { scrollYProgress } = useScroll();

  // Smooth parallax values
  const gradientY = useTransform(scrollYProgress, [0, 1], [0, 80]); // gradient moves slower
  const topBlobY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const bottomBlobY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <div className="fixed inset-0 h-screen w-screen -z-50 overflow-hidden">
      {/* Animated Gradient with Parallax */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 
                   bg-[length:200%_200%] animate-[gradient-x_15s_ease_infinite]"
        style={{ y: gradientY }}
      />

      {/* Smooth Animated Grid */}
      <motion.div
        key={activeSection}
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: [1, 1.02, 1] }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{
          opacity: { duration: 1.2, ease: "easeInOut" },
          scale: { duration: 6, ease: "easeInOut", repeat: Infinity }
        }}
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "url('/grid.svg')",
          backgroundSize: "cover",
          backgroundRepeat: "repeat",
          filter: `drop-shadow(0 0 1px ${
            gridColors[activeSection] || "rgba(0,0,0,0.1)"
          })`
        }}
      />

      {/* Floating Blobs with Smooth Parallax */}
      <motion.div
        className="absolute -top-20 -left-20 w-72 h-72 bg-blue-400/30 rounded-full blur-3xl"
        style={{ y: topBlobY }}
        animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
        transition={{ repeat: Infinity, duration: 14, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-purple-400/30 rounded-full blur-3xl"
        style={{ y: bottomBlobY }}
        animate={{ x: [0, -60, 0], y: [0, -40, 0] }}
        transition={{ repeat: Infinity, duration: 16, ease: "easeInOut" }}
      />
    </div>
  );
};

export default Background;
