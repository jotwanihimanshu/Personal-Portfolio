import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";
import { Briefcase, Calendar, Layers, } from "lucide-react";

const Experience = () => {
  return (
    <section id="experience" className="py-16">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Title */}
        <SectionTitle title="Experience" />

        {/* Internship Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative border-l-4 border-[#420cc2] pl-6"
        >
          <div className="bg-white/80 backdrop-blur-md shadow-md rounded-xl p-6 transition-transform transform hover:scale-[1.01] hover:shadow-lg">
            {/* Company + Duration */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4">
              <h3 className="text-xl font-semibold flex items-center gap-2 text-gray-900">
                <Briefcase size={20} className="text-[#7C3AED]" />
                Full Stack Web Development Intern @ Pantech
              </h3>
              <p className="flex items-center gap-2 text-sm text-gray-600 mt-2 sm:mt-0">
                <Calendar size={16} />
                June – September 2025
              </p>
            </div>

            {/* Skills Learned */}
            <p className="text-gray-700 mb-4">
              During my internship at <span className="font-semibold">Pantech</span>, 
              I gained hands-on experience in 
              <span className="font-medium text-[#7C3AED]"> UI/UX design with React.js</span>, 
              as well as backend development and building RESTful APIs using 
              <span className="font-medium text-[#7C3AED]"> Express.js</span> and 
              <span className="font-medium text-[#7C3AED]"> Node.js</span>.
            </p>

            {/* Projects */}
            <div>
              <h4 className="font-semibold text-gray-900 flex items-center gap-2 mb-3">
                <Layers size={18} className="text-[#7C3AED]" />
                Projects I built:
              </h4>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>
                  <a href="https://github.com/jotwanihimanshu/Weather-app" className="font-medium text-[#7C3AED]">Weather App</a> – React.js, OpenWeather API
                </li>
                <li>
                  <a href="https://github.com/jotwanihimanshu/Todo-List" className="font-medium text-[#7C3AED]">Todo-List App</a> – React.js
                </li>
                <li>
                  <a href="https://github.com/jotwanihimanshu/Notes-App" className="font-medium text-[#7C3AED]">Notes App</a> – MERN, Tailwind, DaisyUI, Upstash Ratelimiter
                </li>
                <li>
                  <a href="https://github.com/jotwanihimanshu/Chat-App" className="font-medium text-[#7C3AED]">Chat App</a> – MERN, Socket.io, Cloudinary (image storage)
                </li>
              </ul>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-5">
              {[
                "React.js",
                "Node.js",
                "Express.js",
                "REST API",
                "Tailwind CSS",
                "DaisyUI",
                "MongoDB",
                "Socket.io",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-sm bg-purple-200 text-[#420cc2] rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
