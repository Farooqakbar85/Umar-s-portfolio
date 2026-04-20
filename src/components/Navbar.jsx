import { useState } from "react";
import "./Navbar.css";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "research", label: "Research" },
  { id: "publications", label: "Publications" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ activeSection, scrollTo, scrolled }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""} ${open ? "menu-open" : ""}`}>
      <div className="navbar-inner">
        <button className="navbar-brand" onClick={() => scrollTo("home")}>
          <span className="brand-name">M. Umar Akbar</span>
          <span className="brand-title">Ph.D. Candidate</span>
        </button>

        <div className={`navbar-links ${open ? "active" : ""}`}>
          {links.map(({ id, label }) => (
            <button
              key={id}
              className={`nav-link ${activeSection === id ? "active" : ""}`}
              onClick={() => { scrollTo(id); setOpen(false); }}
            >
              {label}
            </button>
          ))}
          <a
            href="/cv.pdf"
            className="nav-cv"
            target="_blank"
            rel="noreferrer"
          >
            CV ↗
          </a>
        </div>

        <button className="hamburger" onClick={() => setOpen(!open)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}
