// src/components/Projects.jsx
import React, { useEffect } from "react";

export default function Projects() {
  useEffect(() => {
    // small hover animation handled by CSS, keep JS for enhanced transforms if needed
    const cards = document.querySelectorAll(".project-card");
    cards.forEach((card) => {
      const onEnter = () => {
        card.style.transform = "translateY(-10px) rotateY(5deg)";
        card.style.boxShadow = "0 20px 40px rgba(59, 130, 246, 0.3)";
      };
      const onLeave = () => {
        card.style.transform = "";
        card.style.boxShadow = "";
      };
      card.addEventListener("mouseenter", onEnter);
      card.addEventListener("mouseleave", onLeave);
      return () => {
        card.removeEventListener("mouseenter", onEnter);
        card.removeEventListener("mouseleave", onLeave);
      };
    });
  }, []);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header fade-in">
          <h2>Featured Projects</h2>
          <p>Some of the projects I've worked on recently</p>
        </div>

        <div className="projects-grid">
          <div className="project-card fade-in">
            <div className="project-image"><i className="fas fa-shopping-cart" /></div>
            <div className="project-content">
              <h3>Medha2k25</h3>
              <p>A full-stack e-commerce solution with user authentication, product management, and payment integration.</p>
              <div className="tech-stack">
                <span className="tech-tag">HTML</span>
                <span className="tech-tag">CSS</span>
                <span className="tech-tag">React</span>
                <span className="tech-tag">Node js</span>
              </div>
              <div className="project-links">
                <a href="https://github.com/Adithya-kumar02/medhawebsite" className="btn btn-primary"><i className="fab fa-github" /> GitHub</a>
              </div>
            </div>
          </div>

          <div className="project-card fade-in">
            <div className="project-image"><i className="fas fa-brain" /></div>
            <div className="project-content">
              <h3>NetFlix Clone</h3>
              <p>An intelligent task management application that uses AI to prioritize tasks and provide productivity insights.</p>
              <div className="tech-stack">
                <span className="tech-tag">HTML</span>
                <span className="tech-tag">CSS</span>
                <span className="tech-tag">JavaScript</span>
              
              </div>
              <div className="project-links">
                <a href="https://github.com/Adithya-kumar02/netflix-clone-adi" className="btn btn-primary"><i className="fab fa-github" /> GitHub</a>
              </div>
            </div>
          </div>

          <div className="project-card fade-in">
            <div className="project-image"><i className="fas fa-chart-line" /></div>
            <div className="project-content">
              <h3>Data Visualization Dashboard</h3>
              <p>Interactive dashboard for data analysis with real-time charts and export functionality.</p>
              <div className="tech-stack">
                <span className="tech-tag">Python</span>
                <span className="tech-tag">Powerbi</span>
               
              </div>
              <div className="project-links">
                <a href="#" className="btn btn-primary"><i className="fab fa-github" /> GitHub</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
