
import { useState, useEffect } from "react";

function Navbar() {
  const [activeMenu, setActiveMenu] = useState("home");

  const menuItems = [
    { id: "about", label: "About Me" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
  ];

  useEffect(() => {
    const sectionIds = [
      "home",
      "about",
      "skills",
      "projects",
      "experience",
      "contact",
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          setActiveMenu(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0,
      }
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);

      if (section) {
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="navbar">
      <a
        href="#home"
        className={`navbar-logo ${
          activeMenu === "home" ? "active" : ""
        }`}
        onClick={() => setActiveMenu("home")}
      >
        Widya<span className="logo-space"> </span>Ony
      </a>

      <div className="navbar-menu">
        {menuItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={
              activeMenu === item.id ? "active" : ""
            }
            onClick={() => setActiveMenu(item.id)}
          >
            {item.label}
          </a>
        ))}
      </div>

      <a
        href="#contact"
        className={`navbar-contact ${
          activeMenu === "contact" ? "active" : ""
        }`}
        onClick={() => setActiveMenu("contact")}
      >
        Contact <span>↗</span>
      </a>
    </nav>
  );
}

export default Navbar;
