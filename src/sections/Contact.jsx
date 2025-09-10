import { useState } from "react";
import toast from "react-hot-toast";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";
import SectionTitle from "../components/SectionTitle";
import { motion } from "framer-motion";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    toast.loading("Sending message...", { id: "sendMsg" });

    try {
      const response = await fetch(import.meta.env.VITE_FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        toast.success("Message sent 🚀", { id: "sendMsg" });
        setFormData({ name: "", email: "", message: "" });
      } else {
        toast.error("Failed to send ❌", { id: "sendMsg" });
      }
    } catch {
      toast.error("Network error ❌", { id: "sendMsg" });
    }
  };

  return (
    <motion.section
      id="contact"
      className="py-16 px-4 relative"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <SectionTitle title="Contact" />
      <div className="bg-gradient-to-br from-[#8B5CF6] to-[#7C3AED] rounded-lg px-6 py-12 md:px-12 shadow-lg">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Let's get in touch</h2>
            <p className="text-gray-800 mb-6">
              I enjoy discussing new projects and design challenges. Please share as much info as possible.
            </p>
            <p className="mb-2 font-bold">Living In:</p>
            <p>Malviya Nagar, Jaipur, Rajasthan, India.</p>
            <p className="mt-4 mb-2 font-bold">Call:</p>
            <p className="flex gap-2"><FaPhone /> +91 8094207949</p>
            <div className="flex space-x-4 text-xl text-gray-900 mt-6">
              <a href="https://github.com/jotwanihimanshu"><FaGithub /></a>
              <a href="https://www.linkedin.com/in/himanshu-jotwani-197368188/"><FaLinkedin /></a>
              <a href="mailto:jotwanihimanshu11@gmail.com"><FaEnvelope /></a>
            </div>
          </motion.div>

          {/* Right (Form) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Estimate your Project?</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Your Name" className="w-full border-b-2 border-gray-400 bg-transparent p-2 outline-none focus:border-black" />
              <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="Your Email" className="w-full border-b-2 border-gray-400 bg-transparent p-2 outline-none focus:border-black" />
              <textarea name="message" value={formData.message} onChange={handleChange} required placeholder="How can I help you?" rows="4" className="w-full border-b-2 border-gray-400 bg-transparent p-2 outline-none focus:border-black" />
              <button type="submit" className="px-6 py-3 bg-black text-white font-semibold rounded-lg hover:bg-gray-800 transition  cursor-pointer">
                Send →
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
