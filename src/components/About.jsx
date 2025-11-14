// // src/components/About.jsx
// import React from "react";

// export default function About() {
//   return (
//     <section id="about" className="section">
//       <div className="container">
//         <div className="section-header fade-in">
//           <h2>About Me</h2>
//           <p>Get to know more about my background and what drives me</p>
//         </div>

//         <div className="about-grid">
//           <div className="profile-photo fade-in">
//             <i className="fas fa-user"><img src="" alt="" /></i>
//           </div>
//           <div className="about-content fade-in">
//             <p>My name is Adithya, and I’ve completed my MCA with a focus on building practical and user-centric software solutions. I have a strong understanding of front-end development, including creating responsive layouts, clean UI components, and interactive experiences using modern web technologies.

// In addition to my front-end skills, I have a solid foundation in Java programming. Learning Java has helped me think structurally, understand object-oriented principles, and approach problem-solving with clarity.

// I’m passionate about improving my skills, exploring new technologies, and working on projects that help me grow as a developer. I’m always looking forward to learning more and contributing to meaningful applications.</p>
//           </div>
//         </div>

//         <div className="highlights">
//           <div className="highlight-card fade-in">
//             <i className="fas fa-graduation-cap" style={{ fontSize: "2rem", color: "var(--accent)", marginBottom: "1rem" }} />
//             <h3>Education</h3>
//             <p>MCA Graduate<br />Shree Devi Institute Of Technology</p>
//           </div>
//           <div className="highlight-card fade-in">
//             <i className="fas fa-code" style={{ fontSize: "2rem", color: "var(--accent)", marginBottom: "1rem" }} />
//             <h3>Skills</h3>
//             <p>Full-stack Development<br />Software Devlopement Enthusiast</p>
//           </div>
//           <div className="highlight-card fade-in">
//             <i className="fas fa-heart" style={{ fontSize: "2rem", color: "var(--accent)", marginBottom: "1rem" }} />
//             <h3>Interests</h3>
//             <p>Open Source<br />Tech Innovation & Trends</p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


// src/components/About.jsx
import React from "react";
import profilePic from "../assets/adi-image.jpg"; // <-- your photo

export default function About() {
  return (
    <section id="about" className="section">
      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 2rem;
          align-items: center;
        }

        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr;
            text-align: center;
          }
        }

        /* Profile Photo Container */
        .profile-photo {
          width: 260px;
          height: 260px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ff7eb3, #6a5af9);
          display: flex;
          justify-content: center;
          align-items: center;
          margin: auto;
          box-shadow: 0 18px 40px rgba(0,0,0,0.35);
          overflow: hidden;
          animation: floatPhoto 4s ease-in-out infinite;
        }

        /* Floating animation */
        @keyframes floatPhoto {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }

        /* Actual Image */
        .profile-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 50%;
        }

        /* Highlight Cards */
        .highlights {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.3rem;
          margin-top: 3rem;
        }

        .highlight-card {
          background: rgba(255,255,255,0.05);
          padding: 1.8rem;
          border-radius: 12px;
          text-align: center;
          box-shadow: 0 10px 22px rgba(0,0,0,0.25);
          transition: 0.3s ease;
        }

        .highlight-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 28px rgba(0,0,0,0.35);
        }

        .highlight-card i {
          font-size: 2rem;
          margin-bottom: 1rem;
          color: var(--accent);
        }

        .about-content p {
          font-size: 1.1rem;
          line-height: 1.7;
          color: var(--text-light);
        }

        @media (max-width: 600px) {
          .profile-photo {
            width: 200px;
            height: 200px;
          }
          .about-content p {
            font-size: 1rem;
          }
        }
      `}</style>

      <div className="container">
        <div className="section-header fade-in">
          <h2>About Me</h2>
          <p>Get to know more about my background and what drives me</p>
        </div>

        <div className="about-grid">
          {/* LEFT SIDE PHOTO */}
          <div className="profile-photo fade-in">
            <img src={profilePic} alt="Adithya Kumar" className="profile-img" />
          </div>

          {/* RIGHT SIDE CONTENT */}
          <div className="about-content fade-in">
            <p>
              My name is Adithya, and I’ve completed my MCA with a strong focus on building
              practical and user-centric software solutions. I have hands-on experience in
              front-end development — building responsive layouts, clean UI components, and
              interactive user experiences.

              <br /><br />
              I also have a solid foundation in Java programming, which has helped me develop
              structured thinking and strong problem-solving skills through object-oriented concepts.

              <br /><br />
              I'm passionate about learning new technologies, improving my development skills,
              and building projects that challenge and help me grow as a developer.
            </p>
          </div>
        </div>

        {/* HIGHLIGHTS SECTION */}
        <div className="highlights">
          <div className="highlight-card fade-in">
            <i className="fas fa-graduation-cap" />
            <h3>Education</h3>
            <p>MCA Graduate<br />Shree Devi Institute Of Technology</p>
          </div>

          <div className="highlight-card fade-in">
            <i className="fas fa-code" />
            <h3>Skills</h3>
            <p>Front-end Development<br />Java Programming</p>
          </div>

          <div className="highlight-card fade-in">
            <i className="fas fa-heart" />
            <h3>Interests</h3>
            <p>Open Source<br />Tech Innovation & Trends</p>
          </div>
        </div>
      </div>
    </section>
  );
}

