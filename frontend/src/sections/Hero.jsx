import React, { useRef } from "react";
import { getProfile } from "../services/portfolioService";
import { useFetch } from "../hooks/useFetch";
import { getMediaUrl } from "../utils/media";
import { ArrowRight, FileDown, Terminal, Sparkles } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/SocialIcons";
import ProfileImage from "../components/ProfileImage";
import ScrollReveal from "../components/motion/ScrollReveal";
import MagneticButton from "../components/motion/MagneticButton";
import CursorGlow from "../components/motion/CursorGlow";
import TypingCode from "../components/motion/TypingCode";

import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";

const Hero = () => {
  const heroRef = useRef(null);
  const { data: profileList, loading, error, refetch } = useFetch(getProfile);

  const profile = Array.isArray(profileList) && profileList.length > 0 ? profileList[0] : profileList;

  const profileImgUrl = profile?.profile_image ? getMediaUrl(profile.profile_image) : null;
  const resumeUrl = profile?.resume_file ? getMediaUrl(profile.resume_file) : null;

  if (loading) {
    return (
      <section id="home" className="hero-section">
        <div className="section-container">
          <Loading type="profile" />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="home" className="hero-section">
        <div className="section-container">
          <ErrorState
            title="Unable to load profile"
            message={error}
            onRetry={refetch}
          />
        </div>
      </section>
    );
  }

  const codeLines = [
    "class Developer:",
    '  def __init__(self):',
    `    self.name = "${profile?.name || 'Ganesh Pachbhai'}"`,
    '    self.role = "Full-Stack Dev"',
    '    self.stack = ["Django", "React", "DRF"]',
    '    self.status = "Building & Innovating"',
    "",
    "  def get_arch(self):",
    '    return "React → DRF → Django ORM"'
  ];

  return (
    <section id="home" ref={heroRef} className="hero-section">
      {/* Ambient Radial Background & Cursor Glow */}
      <div className="hero-bg-glow" />
      <CursorGlow containerRef={heroRef} />

      <div className="section-container hero-container">
        <div className="hero-content">
          {/* Badge: 0ms */}
          <ScrollReveal delay={0} duration={0.5}>
            <div className="hero-badge">
              <Sparkles size={14} className="badge-icon" />
              <span>Available for Full-Stack Roles</span>
            </div>
          </ScrollReveal>

          {/* Greeting: 100ms */}
          <ScrollReveal delay={0.1} duration={0.5}>
            <p className="hero-greeting">Hi, I'm</p>
          </ScrollReveal>

          {/* Name: 180ms */}
          <ScrollReveal delay={0.18} duration={0.5}>
            <h1 className="hero-name">{profile?.name || "Ganesh Pachbhai"}</h1>
          </ScrollReveal>

          {/* Role: 260ms */}
          <ScrollReveal delay={0.26} duration={0.5}>
            <h2 className="hero-role">{profile?.title || "Python & Full-Stack Developer"}</h2>
          </ScrollReveal>

          {/* Description: 340ms */}
          <ScrollReveal delay={0.34} duration={0.5}>
            <p className="hero-description">
              {profile?.summury || profile?.bio || "Building robust web APIs and responsive web interfaces."}
            </p>
          </ScrollReveal>

          {/* CTA Buttons: 420ms */}
          <ScrollReveal delay={0.42} duration={0.5} className="hero-actions">
            <MagneticButton strength={0.18}>
              <a href="#projects" className="btn btn-primary hero-btn">
                <span>View Projects</span>
                <ArrowRight size={18} />
              </a>
            </MagneticButton>

            {resumeUrl && (
              <MagneticButton strength={0.18}>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline hero-btn"
                >
                  <FileDown size={18} />
                  <span>Download Resume</span>
                </a>
              </MagneticButton>
            )}
          </ScrollReveal>

          {/* Social Links: 500ms */}
          <ScrollReveal delay={0.5} duration={0.5} className="hero-socials">
            {profile?.github_url && (
              <a
                href={profile.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
                aria-label="GitHub Profile"
              >
                <GithubIcon size={20} />
                <span>GitHub</span>
              </a>
            )}

            {profile?.linkedin_url && (
              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon size={20} />
                <span>LinkedIn</span>
              </a>
            )}
          </ScrollReveal>
        </div>

        {/* Developer Visual Column */}
        <div className="hero-visual">
          {/* Profile Image: 350ms */}
          {profileImgUrl && (
            <ScrollReveal delay={0.35} duration={0.6}>
              <ProfileImage
                src={profileImgUrl}
                alt={profile?.name || "Ganesh Pachbhai"}
                statusText="AVAILABLE FOR HIRE"
                microLabel="< DEV_PROFILE />"
              />
            </ScrollReveal>
          )}

          {/* Terminal Code Card: 500ms */}
          <ScrollReveal delay={0.5} duration={0.6} className="code-editor-card">
            <div className="code-editor-header">
              <div className="window-dots">
                <span className="dot red" />
                <span className="dot yellow" />
                <span className="dot green" />
              </div>
              <div className="editor-title">
                <Terminal size={14} />
                <span>developer.py</span>
              </div>
            </div>

            <div className="code-editor-body">
              <pre>
                <TypingCode codeLines={codeLines} typingSpeed={22} />
              </pre>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Hero;