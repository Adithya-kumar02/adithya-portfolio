

// import React, { useEffect, useRef, useState } from "react";
// import resumePDF from "../assets/resume.pdf";
// import heroImage from "../images/image-web.png";

// export default function Hero({ imageSrc = "/path/to/your-image.png" }) {
//   // Typing animation state
//   const phrases = [
//     "Web Developer",
//     "Java Developer",
//     "Problem Solver"
    
//   ];
//   const prefix = "Adithya Kumar —";
//   const [text, setText] = useState(""); // visible typed text (phrase part)
//   const [isCursorVisible, setIsCursorVisible] = useState(true);
//   const indexRef = useRef(0); // which phrase
//   const charRef = useRef(0); // which char in phrase
//   const deletingRef = useRef(false);
//   const timeoutRef = useRef(null);

//   // Typing loop
//   useEffect(() => {
//     function tick() {
//       const currentPhrase = phrases[indexRef.current];
//       if (!deletingRef.current) {
//         charRef.current = Math.min(charRef.current + 1, currentPhrase.length);
//         setText(currentPhrase.slice(0, charRef.current));

//         if (charRef.current === currentPhrase.length) {
//           timeoutRef.current = setTimeout(() => {
//             deletingRef.current = true;
//             tick();
//           }, 900);
//           return;
//         }
//         timeoutRef.current = setTimeout(tick, 140);
//       } else {
//         charRef.current = Math.max(charRef.current - 1, 0);
//         setText(currentPhrase.slice(0, charRef.current));

//         if (charRef.current === 0) {
//           deletingRef.current = false;
//           indexRef.current = (indexRef.current + 1) % phrases.length;
//           timeoutRef.current = setTimeout(tick, 300);
//           return;
//         }
//         timeoutRef.current = setTimeout(tick, 80);
//       }
//     }

//     timeoutRef.current = setTimeout(tick, 600);
//     return () => {
//       if (timeoutRef.current) clearTimeout(timeoutRef.current);
//     };
//   }, []);

//   // Cursor blink
//   useEffect(() => {
//     const c = setInterval(() => {
//       setIsCursorVisible((v) => !v);
//     }, 530);
//     return () => clearInterval(c);
//   }, []);

//   return (
//     <>
//       <style>{`
//         /* Container/grid */
//         .hero-wrapper {
//           display: grid;
//           grid-template-columns: 1fr 480px;
//           gap: 2rem;
//           align-items: center;
//           max-width: 1200px;
//           margin: 0 auto;
//           padding: 2.2rem 1rem;
//         }

//         @media (max-width: 1100px) {
//           .hero-wrapper {
//             grid-template-columns: 1fr 420px;
//             padding: 1.8rem 1rem;
//           }
//         }

//         @media (max-width: 820px) {
//           .hero-wrapper {
//             grid-template-columns: 1fr;
//             padding: 1.25rem;
//             gap: 1rem;
//           }
//         }

//         .container { padding: 0; }

//         /* Illustration */
//         .hero-image-box {
//           display: flex;
//           justify-content: center;
//           align-items: center;
//         }
//         .hero-illustration {
//           width: 100%;
//           max-width: 480px;
//           animation: bounceHero 3.2s ease-in-out infinite;
//         }
//         @keyframes bounceHero {
//           0%,100% { transform: translateY(0); }
//           50% { transform: translateY(-18px); }
//         }
//         @media (max-width: 820px) {
//           .hero-illustration { max-width: 360px; margin-top: 0.6rem; }
//         }
//         @media (max-width: 420px) {
//           .hero-illustration { max-width: 260px; }
//         }

//         /* ===== Title area ===== */
//         .hero-title {
//           display: block;
//           margin: 0 0 0.75rem 0;
//           line-height: 1.05;
//           font-weight: 900;
//         }

//         /* NAME: prominent, stroked gradient (large on desktop, scales down on smaller screens) */
//         .hero-name {
//           display: inline-block;
//           /* desktop large, tablet smaller, mobile smallest */
//           font-size: clamp(1.8rem, 2.6vw + 1rem, 3.2rem); /* min 1.8, ideal scales, max 3.2 */
//           vertical-align: middle;
//           margin-right: 0.45rem;
//           /* gradient + stroke */
//           background: linear-gradient(
//             90deg,
//             #ffd54d,
//             #ff8a65,
//             #ff79b0,
//             #8a7dff,
//             #4dd0e1
//           );
//           background-size: 400% 400%;
//           -webkit-background-clip: text;
//           background-clip: text;
//           color: transparent;
//           -webkit-text-fill-color: transparent;
//           -webkit-text-stroke: 1.8px rgba(0,0,0,0.18); /* dark-ish stroke to pop on light/dark */
//           text-stroke: 1.8px rgba(0,0,0,0.18);
//           animation: flowingGradient 6s linear infinite;
//           text-shadow: 0 6px 20px rgba(0,0,0,0.35);
//         }

//         /* SMALLER on very small screens so it doesn't overflow */
//         @media (max-width: 420px) {
//           .hero-name { font-size: clamp(1.4rem, 3.2vw + 0.6rem, 1.9rem); -webkit-text-stroke: 1px; }
//         }

//         /* Phrase: smaller, readable; wraps if needed */
//         .changing-part {
//           display: inline-block;
//           font-size: clamp(1rem, 1.6vw + 0.6rem, 1.35rem); /* smaller than name */
//           font-weight: 700;
//           color: rgba(255,255,255,0.95);
//           vertical-align: middle;
//           word-break: break-word;
//           max-width: 60ch;
//         }

//         /* caret */
//         .caret {
//           display: inline-block;
//           width: 2px;
//           height: 1.15em;
//           margin-left: 8px;
//           background: currentColor;
//           vertical-align: middle;
//           opacity: 1;
//           border-radius: 1px;
//         }
//         .caret.hidden { opacity: 0; }

//         /* gradient animation */
//         @keyframes flowingGradient {
//           0% { background-position: 0% 50%; }
//           50% { background-position: 100% 50%; }
//           100% { background-position: 0% 50%; }
//         }

//         /* Subtitle + description */
//         .subtitle {
//           margin-top: 0.45rem;
//           font-weight: 600;
//           font-size: clamp(0.98rem, 1.1vw + 0.6rem, 1.05rem);
//           color: rgba(255,255,255,0.9);
//         }
//         .description {
//           margin-top: 0.7rem;
//           font-size: clamp(0.95rem, 1vw + 0.6rem, 1rem);
//           color: rgba(255,255,255,0.85);
//           max-width: 60ch;
//         }

//         .cta-buttons {
//           margin-top: 1.25rem;
//           display:flex;
//           gap:0.85rem;
//           flex-wrap:wrap;
//         }
//         .btn { padding: 0.6rem 1.05rem; border-radius: 10px; text-decoration: none; font-weight:700; }
//         .btn-primary { background: rgba(10,20,30,0.95); color: #fff; border: 1px solid rgba(255,255,255,0.06); box-shadow: 0 8px 28px rgba(0,0,0,0.45); }
//         .btn-secondary { background: transparent; color: rgba(255,255,255,0.95); border: 1px solid rgba(255,255,255,0.12); }

//         /* small-screen adjustments */
//         @media (max-width: 820px) {
//           .hero-name { display: inline-block; }
//         }
//       `}</style>

//       <section id="hero" className="section hero" aria-label="hero section">
//         <div className="hero-wrapper">
//           {/* LEFT: text area */}
//           <div className="container">
//             <h1 className="fade-in hero-title" aria-label={`${prefix} ${text}`}>
//               <span className="hero-name">{prefix}</span>
//               <span className="changing-part">{text}</span>
//               <span className={`caret ${isCursorVisible ? "" : "hidden"}`} aria-hidden="true" />
//             </h1>

//             <h2 className="fade-in subtitle">
//               Aspiring Software Developer | MCA Final Year Student
//             </h2>

//             <p className="fade-in description">
//               Passionate about building intelligent applications and clean user experiences
//             </p>

//             <div className="cta-buttons fade-in">
//               <a href={resumePDF} className="btn btn-primary" download>
//                 <i className="fas fa-download" />&nbsp; Download Resume
//               </a>
//               <a href="#contact" className="btn btn-secondary">
//                 <i className="fas fa-envelope" />&nbsp; Contact Me
//               </a>
//             </div>
//           </div>

//           {/* RIGHT: illustration */}
//           <div className="hero-image-box">
//             <img
//               src={heroImage}
//               className="hero-illustration"
//               alt="hero illustration"
//               loading="lazy"
//             />
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }


import React, { useEffect, useRef, useState } from "react";
import resumePDF from "../assets/adi-cv.pdf";


export default function Hero({ imageSrc = "/path/to/your-image.png" }) {
  // Typing animation state (your original phrases)
  const phrases = ["Web Developer", "Java Developer", "Problem Solver"];
  const prefix = "Adithya Kumar —";
  const [text, setText] = useState(""); // visible typed text (phrase part)
  const [isCursorVisible, setIsCursorVisible] = useState(true);
  const indexRef = useRef(0); // which phrase
  const charRef = useRef(0); // which char in phrase
  const deletingRef = useRef(false);
  const timeoutRef = useRef(null);

  // Typing loop (original)
  useEffect(() => {
    function tick() {
      const currentPhrase = phrases[indexRef.current];
      if (!deletingRef.current) {
        charRef.current = Math.min(charRef.current + 1, currentPhrase.length);
        setText(currentPhrase.slice(0, charRef.current));

        if (charRef.current === currentPhrase.length) {
          timeoutRef.current = setTimeout(() => {
            deletingRef.current = true;
            tick();
          }, 900);
          return;
        }
        timeoutRef.current = setTimeout(tick, 140);
      } else {
        charRef.current = Math.max(charRef.current - 1, 0);
        setText(currentPhrase.slice(0, charRef.current));

        if (charRef.current === 0) {
          deletingRef.current = false;
          indexRef.current = (indexRef.current + 1) % phrases.length;
          timeoutRef.current = setTimeout(tick, 300);
          return;
        }
        timeoutRef.current = setTimeout(tick, 80);
      }
    }

    timeoutRef.current = setTimeout(tick, 600);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  // Cursor blink (original)
  useEffect(() => {
    const c = setInterval(() => {
      setIsCursorVisible((v) => !v);
    }, 530);
    return () => clearInterval(c);
  }, []);

 
  const terminalLines = [
    "Adithya is coding",
    "Building amazing projects",
    "Creating web experiences",
    "Turning ideas into reality"
  ];
  const statusLines = ["Typing Effect", "Loading...", "Compiling...", "Ready!"];

  const [terminalText, setTerminalText] = useState("");
  const [statusText, setStatusText] = useState(statusLines[0]);
  const tIndexRef = useRef(0);
  const tCharRef = useRef(0);
  const tDeletingRef = useRef(false);
  const tTimeoutRef = useRef(null);
  const statusIntervalRef = useRef(null);

  useEffect(() => {
    function tTick() {
      const current = terminalLines[tIndexRef.current];
      if (!tDeletingRef.current) {
        tCharRef.current = Math.min(tCharRef.current + 1, current.length);
        setTerminalText(current.slice(0, tCharRef.current));

        if (tCharRef.current === current.length) {
          tTimeoutRef.current = setTimeout(() => {
            tDeletingRef.current = true;
            tTick();
          }, 1800); // hold on full line
          return;
        }
        tTimeoutRef.current = setTimeout(tTick, 90);
      } else {
        tCharRef.current = Math.max(tCharRef.current - 1, 0);
        setTerminalText(current.slice(0, tCharRef.current));

        if (tCharRef.current === 0) {
          tDeletingRef.current = false;
          tIndexRef.current = (tIndexRef.current + 1) % terminalLines.length;
          tTimeoutRef.current = setTimeout(tTick, 500);
          return;
        }
        tTimeoutRef.current = setTimeout(tTick, 45);
      }
    }

    tTimeoutRef.current = setTimeout(tTick, 700);
    return () => {
      if (tTimeoutRef.current) clearTimeout(tTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    statusIntervalRef.current = setInterval(() => {
      setStatusText((prev) => {
        const idx = (statusLines.indexOf(prev) + 1) % statusLines.length;
        return statusLines[idx];
      });
    }, 3000);
    return () => clearInterval(statusIntervalRef.current);
  }, []);

  return (
    <>
      <style>{`
        /* Container/grid */
        .hero-wrapper {
          display: grid;
          grid-template-columns: 1fr 480px;
          gap: 2rem;
          align-items: center;
          max-width: 1200px;
          margin: 0 auto;
          padding: 2.2rem 1rem;
        }

        @media (max-width: 1100px) {
          .hero-wrapper {
            grid-template-columns: 1fr 420px;
            padding: 1.8rem 1rem;
          }
        }

        @media (max-width: 820px) {
          .hero-wrapper {
            grid-template-columns: 1fr;
            padding: 1.25rem;
            gap: 1rem;
          }
        }

        .container { padding: 0; }

        /* Illustration area (we'll replace img with terminal) */
        .hero-image-box {
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .hero-illustration {
          width: 100%;
          max-width: 480px;
          animation: bounceHero 3.2s ease-in-out infinite;
        }
        @keyframes bounceHero {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-18px); }
        }
        @media (max-width: 820px) {
          .hero-illustration { max-width: 360px; margin-top: 0.6rem; }
        }
        @media (max-width: 420px) {
          .hero-illustration { max-width: 260px; }
        }

        /* ===== Title area ===== */
        .hero-title {
          display: block;
          margin: 0 0 0.75rem 0;
          line-height: 1.05;
          font-weight: 900;
        }

        /* NAME: prominent, stroked gradient */
        .hero-name {
          display: inline-block;
          font-size: clamp(1.8rem, 2.6vw + 1rem, 3.2rem);
          vertical-align: middle;
          margin-right: 0.45rem;
          background: linear-gradient(
            90deg,
            #ffd54d,
            #ff8a65,
            #ff79b0,
            #8a7dff,
            #4dd0e1
          );
          background-size: 400% 400%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
          -webkit-text-stroke: 1.8px rgba(0,0,0,0.18);
          text-stroke: 1.8px rgba(0,0,0,0.18);
          animation: flowingGradient 6s linear infinite;
          text-shadow: 0 6px 20px rgba(0,0,0,0.35);
        }

        @media (max-width: 420px) {
          .hero-name { font-size: clamp(1.4rem, 3.2vw + 0.6rem, 1.9rem); -webkit-text-stroke: 1px; }
        }

        .changing-part {
          display: inline-block;
          font-size: clamp(1rem, 1.6vw + 0.6rem, 1.35rem);
          font-weight: 700;
          color: rgba(255,255,255,0.95);
          vertical-align: middle;
          word-break: break-word;
          max-width: 60ch;
        }

        .caret {
          display: inline-block;
          width: 2px;
          height: 1.15em;
          margin-left: 8px;
          background: currentColor;
          vertical-align: middle;
          opacity: 1;
          border-radius: 1px;
        }
        .caret.hidden { opacity: 0; }

        @keyframes flowingGradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        /* Subtitle + description */
        .subtitle {
          margin-top: 0.45rem;
          font-weight: 600;
          font-size: clamp(0.98rem, 1.1vw + 0.6rem, 1.05rem);
          color: rgba(255,255,255,0.9);
        }
        .description {
          margin-top: 0.7rem;
          font-size: clamp(0.95rem, 1vw + 0.6rem, 1rem);
          color: rgba(255,255,255,0.85);
          max-width: 60ch;
        }

        .cta-buttons {
          margin-top: 1.25rem;
          display:flex;
          gap:0.85rem;
          flex-wrap:wrap;
        }
        .btn { padding: 0.6rem 1.05rem; border-radius: 10px; text-decoration: none; font-weight:700; }
        .btn-primary { background: rgba(10,20,30,0.95); color: #fff; border: 1px solid rgba(255,255,255,0.06); box-shadow: 0 8px 28px rgba(0,0,0,0.45); }
        .btn-secondary { background: transparent; color: rgba(255,255,255,0.95); border: 1px solid rgba(255,255,255,0.12); }

        /* small-screen adjustments */
        @media (max-width: 820px) {
          .hero-name { display: inline-block; }
        }

        /* ------------ Terminal styles (kept minimal & responsive) ------------ */
        .terminal {
          background: rgba(15,20,35,0.95);
          border: 2px solid #2a3f5f;
          border-radius: 12px;
          padding: 20px;
          width: 100%;
          max-width: 480px;
          color: #00ff88;
          font-family: 'Courier New', monospace;
          box-shadow: 0 18px 40px rgba(0,255,136,0.06);
          position: relative;
          overflow: hidden;
        }

        .terminal::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 34px;
          background: #1e2639;
          border-bottom: 1px solid #2a3f5f;
        }

        .term-controls {
          position: absolute;
          top: 10px;
          left: 12px;
          display: flex;
          gap: 8px;
          z-index: 1;
        }
        .term-dot { width: 12px; height: 12px; border-radius: 50%; }
        .term-dot.red { background: #ff5f56; }
        .term-dot.yellow { background: #ffbd2e; }
        .term-dot.green { background: #27c93f; }

        .term-path {
          position: absolute;
          top: 10px;
          right: 14px;
          color: #64748b;
          font-size: 13px;
          z-index: 1;
        }

        .term-content {
          margin-top: 44px;
          font-size: 16px;
          line-height: 1.8;
          word-break: break-word;
        }

        .term-content .keyword { color: #c792ea; }
        .term-content .fn { color: #82aaff; }
        .term-content .str { color: #00ff88; }
        .term-content .op { color: #89ddff; }
        .term-content .cmt { color: #546e7a; font-style: italic; }

        .term-status { margin-top: 12px; color: #64748b; font-size: 14px; }

        .term-cursor {
          display: inline-block;
          width: 2px;
          height: 20px;
          background: #00ff88;
          animation: blink 1s infinite;
          margin-left: 2px;
          vertical-align: bottom;
        }
        @keyframes blink { 0%,50%{opacity:1}51%,100%{opacity:0} }

        @media (max-width: 1100px) {
          .terminal { max-width: 420px; padding: 18px; }
        }
        @media (max-width: 820px) {
          .terminal { max-width: 360px; padding: 16px; }
          .term-content { font-size: 15px; }
        }
        @media (max-width: 420px) {
          .terminal { max-width: 320px; padding: 14px; }
          .term-content { font-size: 14px; line-height: 1.6; }
        }
      `}</style>

      <section id="hero" className="section hero" aria-label="hero section">
        <div className="hero-wrapper">
          {/* LEFT: text area (unchanged) */}
          <div className="container">
            <h1 className="fade-in hero-title" aria-label={`${prefix} ${text}`}>
              <span className="hero-name">{prefix}</span>
              <span className="changing-part">{text}</span>
              <span className={`caret ${isCursorVisible ? "" : "hidden"}`} aria-hidden="true" />
            </h1>

            <h2 className="fade-in subtitle">
              Aspiring Software Developer | MCA Final Year Student
            </h2>

            <p className="fade-in description">
              Passionate about building intelligent applications and clean user experiences
            </p>

            <div className="cta-buttons fade-in">
              <a href={resumePDF} className="btn btn-primary" download>
                <i className="fas fa-download" />&nbsp; Download Resume
              </a>
              <a href="#contact" className="btn btn-secondary">
                <i className="fas fa-envelope" />&nbsp; Contact Me
              </a>
            </div>
          </div>

          {/* RIGHT: REPLACED IMAGE WITH TERMINAL (keeps original wrapper class) */}
          <div className="hero-image-box">
            <div className="terminal" role="region" aria-label="terminal preview">
              <div className="term-controls" aria-hidden="true">
                <div className="term-dot red"></div>
                <div className="term-dot yellow"></div>
                <div className="term-dot green"></div>
              </div>

              <div className="term-path">~/portfolio</div>

              <div className="term-content" aria-live="polite">
                <div><span className="keyword">const</span> <span className="fn">dev</span> <span className="op">=</span> () <span className="op">=></span> {"{"}</div>
                <div style={{ paddingLeft: 20 }}>
                  <span className="keyword">return</span> <span className="str">"<span id="typing-text">{terminalText}</span><span className="term-cursor" /></span>;
                </div>
                <div>{"}"}</div>
                <div style={{ marginTop: 10 }}>
                  <span className="keyword">console</span>.<span className="fn">log</span>(<span className="fn">dev</span>());
                </div>

                <div className="term-status">
                  <span className="cmt">// {statusText}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
