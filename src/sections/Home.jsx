import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Download} from "lucide-react"; 
import profilePic from "../assets/profile.png"; 

const Home = () => {
  const texts = ["HIMANSHU", "WEB DESIGNER", "MERN DEVELOPER"];
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (subIndex === texts[index].length + 1 && !deleting) {
      setTimeout(() => setDeleting(true), 1500);
      return;
    }
    if (subIndex === 0 && deleting) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % texts.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (deleting ? -1 : 1));
      setText(texts[index].substring(0, subIndex));
    }, deleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [subIndex, index, deleting]);

  // Smooth scroll handler
  const smoothScrollTo = (elementId) => {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    setOpen(false);
  };

   const handleResumeDownload = () => {
    const resumeUrl = "/Himanshu_Resume.pdf";
    const link = document.createElement("a");
    link.href = resumeUrl;
    link.download = "Himanshu_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setOpen(false);
  };

  return (
    <section
      id="home"
      className="flex flex-col-reverse md:flex-row items-center justify-between max-w-6xl mx-auto px-6 py-20 sm:mt-14 relative"
    >
      <motion.div
        className="text-center md:text-left md:w-1/2 "
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">
          Hi, I&apos;m
        </h1>
        <h1 className="text-[#7C3AED] text-4xl sm:text-5xl font-bold mb-4">
          {text} {"\u00A0"} 
          <span className="inline-block w-[5px] h-7 sm:h-10 bg-[#7C3AED] animate-[blink_2s_step-start_infinite]"></span>
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          A passionate Full-Stack Developer crafting modern, responsive, and
          user-friendly web applications using genrative AI.
        </p>
        <p className="text-lg text-gray-600 mb-6 font-semibold">“Turning ideas into interactive, full-stack web experiences.”</p>
        <div className="flex gap-3 justify-center sm:justify-normal ">
        <a
          
          onClick={() => smoothScrollTo("work")}
          className="px-6 py-3 bg-[#7C3AED] text-white rounded-lg shadow hover:bg-[#420cc2] transition-colors duration-300"
        >
          View My Work
        </a>
        <a
          onClick={handleResumeDownload}
          className="flex items-center justify-center gap-1 px-6 py-3 bg-[#7C3AED] text-white rounded-lg shadow hover:bg-[#420cc2] transition-colors duration-300 cursor-pointer"
        >
          <Download size={16} />
          <span>Resume</span>
        </a>
        </div>
      </motion.div>

      {/* Profile Image */}
      <motion.div
        className="mb-8 md:mb-0 md:w-1/2 flex justify-center"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        viewport={{ once: true }}
      >
        <img
          src={profilePic}
          alt="Profile"
          className="w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 object-cover rounded-full shadow-lg border-4 border-[#7C3AED]"
        />
      </motion.div>

      {/* 🔽 Arrow Down */}
      <a
        
        onClick={() => smoothScrollTo("about")}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 cursor-pointer "
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown size={40} className="text-[#7C3AED] hidden sm:flex" />
        </motion.div>
      </a>
    </section>
  );
};

export default Home;
