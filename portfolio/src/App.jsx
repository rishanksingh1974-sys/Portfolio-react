import { useState } from "react";
import Footer from "./components/layout/Footer.jsx";
import Navbar from "./components/layout/Navbar.jsx";
import Achievements from "./sections/Achievements.jsx";
import Contact from "./sections/Contact.jsx";
import Home from "./sections/Home.jsx";
import Projects from "./sections/Projects.jsx";
import Skills from "./sections/Skills.jsx";
import "./App.css";

// Navbar tabs, in display order. Each tab shows exactly one section.
const SECTIONS = [
  { id: "home", label: "Home", Component: Home },
  { id: "skills", label: "Skills", Component: Skills },
  { id: "achievements", label: "Achievements", Component: Achievements },
  { id: "projects", label: "Projects", Component: Projects },
  { id: "contact", label: "Contact", Component: Contact },
];

export default function App() {
  const [activeId, setActiveId] = useState(SECTIONS[0].id);

  const ActiveSection = SECTIONS.find((section) => section.id === activeId).Component;

  const handleSelect = (id) => {
    setActiveId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="app">
      <Navbar items={SECTIONS} activeId={activeId} onSelect={handleSelect} />

      <main className="app__main">
        {/* `key` re-mounts the section so its entrance animation replays on every tab change */}
        <ActiveSection key={activeId} />
      </main>

      <Footer />
    </div>
  );
}
