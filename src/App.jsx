import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import ProjectCard from "./components/ProjectCard";
import PublicationCard from "./components/PublicationCard";
import Footer from "./components/Footer";
import { publications } from "./data/publications";
import { projects } from "./data/projects";
import "./App.css";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
      const sections = ["home", "about", "research", "publications", "contact"];
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="app">
      <Navbar activeSection={activeSection} scrollTo={scrollTo} scrolled={scrolled} />
      <main>
        <section id="home"><Hero scrollTo={scrollTo} /></section>
        <section id="about"><AboutSection /></section>
        <section id="research">
          <div className="section-wrap">
            <div className="section-header">
              <span className="section-label">Work</span>
              <h2>Research Projects</h2>
              <p className="section-sub">Geospatial and hydrological modeling across Oklahoma, Texas, and the Indus Basin</p>
            </div>
            <div className="projects-grid">
              {projects.map((p, i) => <ProjectCard key={i} project={p} index={i} />)}
            </div>
          </div>
        </section>
        <section id="publications">
          <div className="section-wrap alt-bg">
            <div className="section-header">
              <span className="section-label">Scholarship</span>
              <h2>Publications</h2>
              <p className="section-sub">Peer-reviewed articles in water resources, remote sensing, and environmental sciences</p>
            </div>
            <div className="pubs-list">
              {publications.map((pub, i) => <PublicationCard key={i} pub={pub} index={i} />)}
            </div>
            <div className="scholar-links">
              <a href="https://scholar.google.com/citations?user=jVmsQrQAAAAJ&hl=en" target="_blank" rel="noreferrer" className="btn-outline">
                Google Scholar ↗
              </a>
              <a href="https://orcid.org/0009-0001-4540-2682" target="_blank" rel="noreferrer" className="btn-outline">
                ORCID ↗
              </a>
            </div>
          </div>
        </section>
        <section id="contact"><Footer /></section>
      </main>
    </div>
  );
}
