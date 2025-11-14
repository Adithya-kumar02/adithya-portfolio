// src/components/Navbar.jsx
import React, { useEffect, useRef, useState } from "react";

const navItems = [
  { id: "hero", label: "Home", icon: "fas fa-home" },
  { id: "about", label: "About", icon: "fas fa-user" },
  { id: "skills", label: "Skills", icon: "fas fa-code" },
  { id: "projects", label: "Projects", icon: "fas fa-folder" },
  { id: "resume", label: "Resume", icon: "fas fa-file-alt" },
  { id: "contact", label: "Contact", icon: "fas fa-envelope" },
];

export default function Navbar({ isNight, setIsNight }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const sidebarRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(e.target) &&
        !e.target.closest(".sidebar-toggle")
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  useEffect(() => {
    // highlight nav on scroll
    const onScroll = () => {
      const sections = document.querySelectorAll(".section");
      const scrollPos = window.scrollY + 120;
      sections.forEach((section) => {
        const top = section.offsetTop;
        const h = section.offsetHeight;
        if (scrollPos >= top && scrollPos < top + h) {
          setActive(section.id);
        }
      });
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onNavClick = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive(id);
    setOpen(false);
  };

  return (
    <>
      <nav
        className={`sidebar ${open ? "open" : ""}`}
        id="sidebar"
        ref={sidebarRef}
      >
        {navItems.map((n) => (
          <a
            key={n.id}
            href={"#" + n.id}
            className={`nav-item ${active === n.id ? "active" : ""}`}
            onClick={onNavClick(n.id)}
            data-section={n.id}
          >
            <i className={n.icon} /> {n.label}
          </a>
        ))}
      </nav>

      <button
        className="sidebar-toggle"
        id="sidebarToggle"
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle sidebar"
      >
        <i className={`fas ${open ? "fa-times" : "fa-bars"}`} />
      </button>

      <button
        className="theme-toggle"
        id="themeToggle"
        onClick={() => setIsNight((v) => !v)}
        aria-label="Toggle theme"
      >
        <i className={`fas ${isNight ? "fa-moon" : "fa-lightbulb"}`} />
      </button>
    </>
  );
}
