import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";
import aboutPic from "/images/about.png"; // <-- your about picture

const About = () => {
  return (
    <section id="about" className="py-20 px-6 md:px-12 sm:mt-10">
      <SectionTitle title="About Me" />

      <motion.div
        className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        {/* Image */}
        <div className="flex-1 flex justify-center">
          <img
            src={aboutPic}
            alt="About Himanshu"
            loading="lazy"   // ✅ Lazy loading added
            className="w-72 h-72 rounded-2xl object-cover shadow-lg"
          />
        </div>

        {/* Text */}
        <div className="flex-1 text-center md:text-left space-y-6">
          <p className="text-lg text-gray-600 ">
            I’m a <b>Full Stack MERN Developer</b> with experience building modern, scalable, and
            high-performance web applications. I specialize in <b>React, Node.js, MongoDB</b>,  
            and <b>Tailwind Css</b>. My goal is to craft intuitive, user-friendly interfaces and robust backends
            using <b>Genrative AI</b>.
          </p>
          <p className="text-lg text-gray-600 ">
            Apart from coding, I love solving puzzles, learning new tech, and working on exciting
            side projects.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
