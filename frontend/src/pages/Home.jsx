import React from "react";
import Navbar from "../components/Navbar";
import ScrollProgressIndicator from "../components/motion/ScrollProgressIndicator";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Skills from "../sections/Skills";
import Projects from "../sections/Project";
import Experience from "../sections/Experience";
import Education from "../sections/Education";
import Achievements from "../sections/Achievements";
import Contact from "../sections/Contact";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
      <ScrollProgressIndicator />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Achievements />
        <Contact />
      </main>

      <Footer />
    </>
  );
};

export default Home;
