import React, { useState, useEffect, useCallback } from "react";
import { getProfile } from "../services/portfolioService";
import { useFetch } from "../hooks/useFetch";
import { getMediaUrl } from "../utils/media";
import { Menu, X, FileDown, Code2 } from "lucide-react";
import { motion } from "framer-motion";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const { data: profileList } = useFetch(getProfile);
  const profile = Array.isArray(profileList) && profileList.length > 0 ? profileList[0] : profileList;
  const resumeUrl = profile?.resume_file ? getMediaUrl(profile.resume_file) : null;

  const closeMobileMenu = useCallback(() => {
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = NAV_ITEMS.map((item) => item.href.substring(1));
      const scrollPos = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const elem = document.getElementById(sections[i]);
        if (elem && elem.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 900) {
        closeMobileMenu();
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape" && mobileOpen) {
        closeMobileMenu();
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen, closeMobileMenu]);

  return (
    <header className={`navbar-header ${isScrolled ? "is-scrolled" : ""}`}>
      <div className="navbar-container">
        <a href="#home" className="navbar-logo" onClick={closeMobileMenu}>
          <div className="logo-icon">
            <Code2 size={20} />
          </div>
          <span className="logo-text">{profile?.name || "Ganesh Pachbhai"}</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="navbar-nav desktop-only" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => {
            const sectionId = item.href.substring(1);
            const isActive = activeSection === sectionId;
            return (
              <a
                key={item.label}
                href={item.href}
                className={`nav-link ${isActive ? "active" : ""}`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="nav-active-indicator"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}
              </a>
            );
          })}

          {resumeUrl && (
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-outline nav-resume-btn"
            >
              <FileDown size={15} />
              <span>Resume</span>
            </a>
          )}
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button
          className="mobile-toggle mobile-only"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          type="button"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <>
          <div
            className="mobile-backdrop mobile-only"
            onClick={closeMobileMenu}
            aria-hidden="true"
          />
          <div id="mobile-navigation" className="mobile-drawer mobile-only">
            <nav className="mobile-nav" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => {
                const sectionId = item.href.substring(1);
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`mobile-link ${activeSection === sectionId ? "active" : ""}`}
                    onClick={closeMobileMenu}
                  >
                    {item.label}
                  </a>
                );
              })}

              {resumeUrl && (
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary mobile-resume-btn"
                  onClick={closeMobileMenu}
                >
                  <FileDown size={18} />
                  <span>Download Resume</span>
                </a>
              )}
            </nav>
          </div>
        </>
      )}
    </header>
  );
};

export default Navbar;
