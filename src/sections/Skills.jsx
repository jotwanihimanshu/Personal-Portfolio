import SectionTitle from "../components/SectionTitle";
import { motion } from "framer-motion";
import { Code2, Server, Wrench } from "lucide-react"; // ✅ Icons

const skills = {
  frontend: [
    { name: "HTML5", level: 95 },
    { name: "CSS3", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "React", level: 80 },
    { name: "Tailwind", level: 85 },
    { name: "UI/UX", level: 65 },
  ],
  backend: [
    { name: "Node.js", level: 75 },
    { name: "Express.js", level: 75 },
    { name: "MongoDB", level: 75 },
    { name: "RESTful API", level: 80 },
  ],
  others: [
    { name: "Git", level: 85 },
    { name: "GitHub", level: 90 },
    { name: "Render", level: 70 },
    { name: "Vercel", level: 80 },
    { name: "Postmen", level: 80 },
    { name: "Problem Solving", level: 85 },
    
  ],
};

const Skills = () => {
  return (
    <section id="skills" className="py-16 px-4 relative">
      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <SectionTitle title="Skills" />
      </motion.div>

      <div className="max-w-5xl mx-auto space-y-12">
        {/* Frontend */}
        <div>
          <h3 className="flex items-center gap-2 text-xl font-semibold text-gray-800 mb-6">
            <Code2 className="text-[#7C3AED]" size={22} />
            Frontend
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {skills.frontend.map((skill, idx) => (
              <motion.div
                key={skill.name}
                className="w-full"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                viewport={{ once: true }}
              >
                <div className="flex justify-between mb-1">
                  <span className="text-base font-medium text-gray-700">
                    {skill.name}
                  </span>
                  <span className="text-sm font-medium text-gray-500">
                    {skill.level}%
                  </span>
                </div>
                <div className="w-full bg-gray-200/60 rounded-full h-3">
                  <motion.div
                    className="bg-[#7C3AED] h-3 rounded-full"
                    initial={{ width: "0%" }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: idx * 0.08 }}
                    viewport={{ once: true }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Backend */}
        <div>
          <h3 className="flex items-center gap-2 text-xl font-semibold text-gray-800 mb-6">
            <Server className="text-green-500" size={22} />
            Backend
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {skills.backend.map((skill, idx) => (
              <motion.div
                key={skill.name}
                className="w-full"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                viewport={{ once: true }}
              >
                <div className="flex justify-between mb-1">
                  <span className="text-base font-medium text-gray-700">
                    {skill.name}
                  </span>
                  <span className="text-sm font-medium text-gray-500">
                    {skill.level}%
                  </span>
                </div>
                <div className="w-full bg-gray-200/60 rounded-full h-3">
                  <motion.div
                    className="bg-green-500 h-3 rounded-full"
                    initial={{ width: "0%" }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: idx * 0.08 }}
                    viewport={{ once: true }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Other Skills */}
        <div>
          <h3 className="flex items-center gap-2 text-xl font-semibold text-gray-800 mb-6">
            <Wrench className="text-blue-500" size={22} />
            Other Skills
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {skills.others.map((skill, idx) => (
              <motion.div
                key={skill.name}
                className="w-full"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                viewport={{ once: true }}
              >
                <div className="flex justify-between mb-1">
                  <span className="text-base font-medium text-gray-700">
                    {skill.name}
                  </span>
                  <span className="text-sm font-medium text-gray-500">
                    {skill.level}%
                  </span>
                </div>
                <div className="w-full bg-gray-200/60 rounded-full h-3">
                  <motion.div
                    className="bg-blue-500 h-3 rounded-full"
                    initial={{ width: "0%" }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: idx * 0.08 }}
                    viewport={{ once: true }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
