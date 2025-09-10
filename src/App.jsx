import { useEffect, useState } from "react";
import { Toaster } from "react-hot-toast";
import { Helmet } from "react-helmet-async";

import Navbar from "./components/Navbar";
import Home from "./sections/Home";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Work from "./sections/Work";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";
import Experience from "./sections/Experience";
import Background from "./components/Background";

const App = () => {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.4 } // when 40% of section is visible
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>Himanshu | Full Stack MERN Developer</title>
        <meta
          name="description"
          content="Portfolio of Himanshu, a Full Stack MERN Developer passionate about building modern, scalable, and user-friendly web applications."
        />
        <meta
          name="keywords"
          content="Himanshu, MERN Developer, React, Node.js, Portfolio, Web Developer"
        />
        <meta name="author" content="Himanshu" />
        <meta property="og:title" content="Himanshu — Full Stack MERN Developer" />
        <meta
          property="og:description"
          content="Portfolio of Himanshu — React, Node.js, MongoDB, Tailwind CSS"
        />
        {/* Add an OG image if you have one */}
        {/* <meta property="og:image" content="/path/to/og-image.png" /> */}
      </Helmet>

      {/* Background updates dynamically */}
      <Background activeSection={activeSection} />

      <Navbar />

      <main>
        <section id="home">
          <Home />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="experience">
          <Experience />
        </section>
        <section id="skills">
          <Skills />
        </section>
        <section id="work">
          <Work />
        </section>
        <section id="contact">
          <Contact />
        </section>

        <Toaster position="top-right" reverseOrder={false} />
      </main>

      <Footer />
    </>
  );
};

export default App;
