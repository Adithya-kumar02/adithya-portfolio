// src/App.jsx
import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Project.jsx";

import Resume from "./components/Resume";
import Contact from "./components/Contact";

function App() {
  const [isNight, setIsNight] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("night-mode", isNight);
  }, [isNight]);

  return (
    <>
      <Navbar isNight={isNight} setIsNight={setIsNight} />
      <main className="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Resume />
        <Contact />
      </main>
    </>
  );
}

export default App;
