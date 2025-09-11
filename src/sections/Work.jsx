import { useState, useEffect } from "react";
import SectionTitle from "../components/SectionTitle";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Chat App",
    images: ["/images/chat.png", "/images/chat1.png", "/images/chat2.png", "/images/chat3.png", "/images/chat4.png"],
    info: "A real-time chat application with socket.io and authentication. it provides User authentication (signup/login),One-to-one real-time messaging,Online/offline status,Unseen messages counter,Profile updates with image upload",
    technologies: ["React", "Socket.io", "Node.js", "Express.js", "MongoDB", "Cloudinary"],
    date: "August 2025",
    url: "https://github.com/jotwanihimanshu/Chat-App",
    about: "A real-time chat application with socket.io and authentication. it provides User authentication (signup/login)...",
    LiveDemo: "https://chat-app-olive-iota.vercel.app",
  },
  {
    title: "Todo-List",
    images: ["/images/todo.png", "/images/todo1.png"],
    info: "A simple To-Do List App built with React 19.1 and Tailwind CSS 4.1. Features include adding tasks, marking them as completed, deleting tasks, and saving them in localStorage for persistence.",
    technologies: ["React", "TailwindCSS"],
    date: "June 2025",
    url: "https://github.com/jotwanihimanshu/Todo-List",
    about: "A simple To-Do List App built with React 19.1 and Tailwind CSS 4.1. Features include adding tasks, marking them as completed...",
    LiveDemo: "https://todo-list-gold-tau.vercel.app",
  },
  {
    title: "Weather App",
    images: ["/images/weather.png", "/images/weather1.png", "/images/weather2.png"],
    info: "A simple and responsive weather application built with React v19.1 and Tailwind CSS v4.1. It fetches real-time weather data using the OpenWeatherMap API, allowing users to search for any city and view details.",
    technologies: ["React", "OpenWeather API", "TailwindCSS"],
    date: "May 2025",
    url: "https://github.com/jotwanihimanshu/Weather-app",
    about: "A simple and responsive weather application built with React v19.1 and Tailwind CSS v4.1. It fetches real-time weather...",
    LiveDemo: "https://weather-app-tau-nine-43.vercel.app",
  },
  {
    title: "Notes App",
    images: ["/images/notes.png", "/images/notes1.png", "/images/notes2.png", "/images/notes3.png"],
    info: "A full-stack note-taking application built with MongoDB, Express.js, React, and Node.js. Includes rate limit handling and responsive design.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "TailwindCSS", "Upstash"],
    date: "July 2025",
    url: "https://github.com/jotwanihimanshu/Notes-App",
    about: "A full-stack note-taking application built with MongoDB, Express.js, React, and Node.js. Users can create, edit, and delete...",
    LiveDemo: "https://notes-app-pr3h.onrender.com"
  },
];

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImage, setCurrentImage] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!selectedProject || isHovered) return;
    const interval = setInterval(() => {
      setCurrentImage((prev) =>
        prev === selectedProject.images.length - 1 ? 0 : prev + 1
      );
    }, 2000);
    return () => clearInterval(interval);
  }, [selectedProject, isHovered]);

  return (
    <section id="work" className="py-16 px-4 relative">
      <SectionTitle title="Projects" />
      <div className="max-w-5xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            className="bg-gray-50/80 shadow rounded-lg overflow-hidden hover:shadow-xl transition"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            viewport={{ once: true }}
          >
            {/* Thumbnail with fade-in + lazy load */}
            <motion.img
              src={project.images[0]}
              alt={project.title}
              loading="lazy"
              className="w-full h-48 object-cover"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            />
            <div className="p-4 text-center">
              <h3 className="font-bold text-lg my-2">{project.title}</h3>
              <p className="text-sm text-gray-600">{project.about}</p>
              <button
                onClick={() => setSelectedProject(project)}
                className="mt-3 bg-[#7C3AED] hover:bg-[#420cc2] py-2 px-3 rounded text-white transition cursor-pointer"
              >
                Know more
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Popup Modal */}
      {selectedProject && (
        <motion.div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="relative bg-white rounded-xl shadow-lg w-[90%] h-[90%] grid md:grid-cols-2 overflow-hidden"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {/* Close */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-3 right-3 z-50 p-2 bg-gray-100 rounded-full hover:bg-gray-200 cursor-pointer"
            >
              <X size={20} />
            </button>

            {/* Image Slider */}
            <div
              className="relative flex items-center justify-center bg-black"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <motion.img
                src={selectedProject.images[currentImage]}
                alt="Project"
                loading="lazy"
                className="max-h-full max-w-full object-contain"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              />
              {isHovered && (
                <>
                  <button
                    onClick={() =>
                      setCurrentImage((prev) =>
                        prev === 0
                          ? selectedProject.images.length - 1
                          : prev - 1
                      )
                    }
                    className="absolute left-3 bg-gray-800/50 text-white p-2 rounded-full hover:bg-opacity-70"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={() =>
                      setCurrentImage((prev) =>
                        prev === selectedProject.images.length - 1 ? 0 : prev + 1
                      )
                    }
                    className="absolute right-3 bg-gray-800/50 text-white p-2 rounded-full hover:bg-opacity-70"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}
            </div>

            {/* Details */}
            <div className="p-6 overflow-y-auto">
              <h2 className="text-2xl font-bold mb-2">{selectedProject.title}</h2>
              <p className="text-gray-600 mb-4">{selectedProject.info}</p>

              <p className="mb-3"><span className="font-semibold">Technologies:</span> {selectedProject.technologies.join(", ")}</p>
              <p className="mb-3"><span className="font-semibold">Date:</span> {selectedProject.date}</p>
              <p><span className="font-semibold">URL:</span> <a href={selectedProject.url} target="_blank" className="text-blue-500 underline">{selectedProject.url}</a></p>
              <p><span className="font-semibold">Live Demo:</span> <a href={selectedProject.LiveDemo} target="_blank" className="text-blue-500 underline">{selectedProject.LiveDemo}</a></p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default Work;
