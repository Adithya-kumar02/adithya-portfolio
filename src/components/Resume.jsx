// src/components/Resume.jsx
import React from "react";
import resumePDF from "../assets/adi-cv.pdf"; // put adi-cv.pdf in src/assets/

export default function Resume() {
  return (
    <section id="resume" className="section">
      <div className="container">
        <div className="section-header fade-in">
          <h2>Resume</h2>
          <p>My educational background, experience and projects</p>
        </div>

        

        {/* Timeline / Experience */}
        <div className="resume-timeline" style={{ marginTop: "2rem" }}>
          <div className="timeline-item fade-in">
            <h3>Tap Academy — Java Full Stack Development Intern</h3>
            <p><strong>Tap Academy</strong> | July 2025 – Nov 2025 (present)</p>
            <ul>
              <li>Hands-on Java Full Stack development using Java, Spring Boot, HTML, CSS, JavaScript and MySQL.</li>
              <li>Strengthening programming, debugging and database management skills through practical projects and mentorship.</li>
              <li>Contributed to backend API design and database schema for internal projects.</li>
            </ul>
          </div>

          <div className="timeline-item fade-in">
            <h3>CodTech IT Solution — Full Stack Web Development Intern</h3>
            <p><strong>CodTech IT Solution</strong> | Dec 2024 – Jan 2025</p>
            <ul>
              <li>Used React to build scalable and user-friendly web application interfaces.</li>
              <li>Developed full-stack features such as form validation, event handling and dynamic UI components to improve user experience.</li>
            </ul>
          </div>

          
        </div>

        {/* Projects */}
        <div className="section-header fade-in" style={{ marginTop: "2rem" }}>
          <h3>Projects</h3>
        </div>
        <div className="resume-projects" style={{ marginTop: "1rem" }}>
          <div className="timeline-item fade-in">
            <h4>SynpsCare — Health Assessment & Feedback System</h4>
            <p>
              Intelligent web application for evaluating user health and providing personalized feedback.
              Features: user authentication, health data input, automated assessments and an AI-powered analysis module.
            </p>
          </div>

          <div className="timeline-item fade-in">
            <h4>Natural Language Query Executor</h4>
            <p>
              Web-based AI application that converts natural language prompts into SQL queries (uses Gemini AI).
              Enables non-technical users to generate and execute SQL queries and view real-time results.
            </p>
          </div>

          <div className="timeline-item fade-in">
            <h4>Medha2K25 — College Fest Website</h4>
            <p>
              Designed and developed the official website for Medha 2025 (college fest). Implemented mobile-friendly UI,
              event registration, dynamic content updates and a Marvel vs DC themed layout.
            </p>
          </div>
        </div>

        {/* Education */}
        <div className="section-header fade-in" style={{ marginTop: "2rem" }}>
          <h3>Education</h3>
        </div>
        <div className="resume-education" style={{ marginTop: "1rem" }}>
          <div className="timeline-item fade-in">
            <h4>Master of Computer Applications</h4>
            <p><strong>Shree Devi Institute Of Technology, Kenjar</strong> | Dec 2023 – Sep 2025</p>
            <p>CGPA: 8.7</p>
          </div>

          <div className="timeline-item fade-in">
            <h4>Bachelor of Computer Applications</h4>
            <p><strong>Shree Devi Institute Of Technology, Ballalbag</strong> | Aug 2020 – Sep 2023</p>
            <p>CGPA: 7.5</p>
          </div>
        </div>

        {/* Skills & Certifications */}
        <div className="section-header fade-in" style={{ marginTop: "2rem" }}>
          <h3>Skills & Certifications</h3>
        </div>
        <div className="resume-skills" style={{ marginTop: "1rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 300px", background: "rgba(255,255,255,0.02)", padding: "1rem", borderRadius: 10 }}>
            <h4>Technical Skills</h4>
            <ul>
              <li>Programming: Java, Python, JavaScript</li>
              <li>Web: HTML, CSS, React, REST APIs, Bootstrap, Tailwind CSS</li>
              <li>Back-end: Spring Boot</li>
              <li>Databases: MySQL</li>
              <li>Tools: Git, GitHub, Power BI</li>
              <li>Concepts: OOP, DBMS, OS</li>
            </ul>
          </div>

          <div style={{ flex: "1 1 300px", background: "rgba(255,255,255,0.02)", padding: "1rem", borderRadius: 10 }}>
            <h4>Certifications</h4>
            <ul>
              <li>Generative AI Application</li>
              <li>Databases</li>
              <li>Full Stack Web Development</li>
            </ul>
          </div>
        </div>

        {/* Download */}
        <div style={{ textAlign: "center", marginTop: "2rem" }} className="fade-in">
          <a href={resumePDF} className="btn btn-primary" download>
            <i className="fas fa-download" /> Download Full Resume
          </a>
        </div>
      </div>
    </section>
  );
}
