import { motion } from "framer-motion";

const SectionTitle = ({ title }) => {
  return (
    <motion.div
      className="text-center mb-12"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl font-bold mb-2">{title}</h2>
      <div className="w-16 h-1 bg-[#7C3AED] mx-auto"></div>
    </motion.div>
  );
};

export default SectionTitle;
