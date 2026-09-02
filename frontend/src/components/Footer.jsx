import React from "react";
import { Link } from "react-router-dom";
import { getProfile } from "../services/portfolioService";
import { useFetch } from "../hooks/useFetch";
import ScrollReveal from "./motion/ScrollReveal";
import { Mail, ArrowUp, Lock } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

const Footer = () => {
  const { data: profileList } = useFetch(getProfile);
  const profile = Array.isArray(profileList) && profileList.length > 0 ? profileList[0] : profileList;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <ScrollReveal>
          <div className="footer-top">
            <div className="footer-brand">
              <h3 className="footer-name">{profile?.name || "Ganesh Pachbhai"}</h3>
              <p className="footer-title">{profile?.title || "Python & Full-Stack Developer"}</p>
              <p className="footer-desc">
                Building dynamic, accessible, and performant web applications with Python, DRF, and React.
              </p>
            </div>

            <div className="footer-nav">
              <h4 className="footer-heading">Quick Links</h4>
              <ul className="footer-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#experience">Experience</a></li>
                <li><a href="#education">Education</a></li>
                <li><a href="#achievements">Achievements</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>

            <div className="footer-connect">
              <h4 className="footer-heading">Connect</h4>
              <div className="footer-socials">
                {profile?.github_url && (
                  <a
                    href={profile.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="footer-social-icon"
                  >
                    <GithubIcon size={18} />
                    <span>GitHub</span>
                  </a>
                )}

                {profile?.linkedin_url && (
                  <a
                    href={profile.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="footer-social-icon"
                  >
                    <LinkedinIcon size={18} />
                    <span>LinkedIn</span>
                  </a>
                )}

                {profile?.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    aria-label="Email"
                    className="footer-social-icon"
                  >
                    <Mail size={18} />
                    <span>Email</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="footer-bottom">
          <p>
            © {year} {profile?.name || "Ganesh Pachbhai"}. All rights reserved. •{" "}
            <Link to="/admin/login" className="footer-admin-link" title="Admin Portal">
              <Lock size={12} style={{ display: "inline", verticalAlign: "middle", marginRight: "3px" }} />
              <span>Admin Portal</span>
            </Link>
          </p>
          <button
            onClick={scrollToTop}
            className="back-to-top-btn"
            aria-label="Back to Top"
            type="button"
          >
            <ArrowUp size={16} />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
