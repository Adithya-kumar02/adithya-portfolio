// src/components/Skills.jsx
import React, { useEffect } from "react";

export default function Skills() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    }, observerOptions);

    document.querySelectorAll(".fade-in").forEach((el) => obs.observe(el));

    const progressObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const width = el.getAttribute("data-width");
          setTimeout(() => (el.style.width = width), 200);
        }
      });
    }, observerOptions);

    document.querySelectorAll(".progress-fill").forEach((el) => progressObserver.observe(el));

    return () => {
      obs.disconnect();
      progressObserver.disconnect();
    };
  }, []);

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header fade-in">
          <h2>Skills & Technologies</h2>
          <p>Technologies I work with and my proficiency levels</p>
        </div>

        <div className="skills-grid">
          <div className="skill-card fade-in">
            <h3>Programming Languages</h3>
            <div className="skill-item">
              <span>Java</span>
              <div className="progress-bar"><div className="progress-fill" data-width="70%"></div></div>
            </div>
            <div className="skill-item">
              <span>Python</span>
              <div className="progress-bar"><div className="progress-fill" data-width="55%"></div></div>
            </div>
            <div className="skill-item">
              <span>JavaScript</span>
              <div className="progress-bar"><div className="progress-fill" data-width="70%"></div></div>
            </div>
            <div className="skill-item">
              <span>SQL</span>
              <div className="progress-bar"><div className="progress-fill" data-width="65%"></div></div>
            </div>
          </div>

          <div className="skill-card fade-in">
            <h3>Web Technologies</h3>
            <div className="skill-item">
              <span>HTML/CSS</span>
              <div className="progress-bar"><div className="progress-fill" data-width="85%"></div></div>
            </div>
            <div className="skill-item">
              <span>React</span>
              <div className="progress-bar"><div className="progress-fill" data-width="60%"></div></div>
            </div>
            <div className="skill-item">
              <span>Bootstrap</span>
              <div className="progress-bar"><div className="progress-fill" data-width="75%"></div></div>
            </div>
            <div className="skill-item">
              <span>REST APIs</span>
              <div className="progress-bar"><div className="progress-fill" data-width="55%"></div></div>
            </div>
          </div>

          <div className="skill-card fade-in">
            <h3>Tools & Others</h3>
            <div className="skill-item">
              <span>Git/GitHub</span>
              <div className="progress-bar"><div className="progress-fill" data-width="65%"></div></div>
            </div>
            <div className="skill-item">
              <span>AI Tools</span>
              <div className="progress-bar"><div className="progress-fill" data-width="50%"></div></div>
            </div>
            <div className="skill-item">
              <span>Database Design</span>
              <div className="progress-bar"><div className="progress-fill" data-width="70%"></div></div>
            </div>
            <div className="skill-item">
              <span>Problem Solving</span>
              <div className="progress-bar"><div className="progress-fill" data-width="50%"></div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
