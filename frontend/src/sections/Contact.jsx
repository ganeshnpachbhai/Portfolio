import React from "react";
import { getProfile } from "../services/portfolioService";
import { useFetch } from "../hooks/useFetch";
import ContactForm from "../components/ContactForm";
import ScrollReveal from "../components/motion/ScrollReveal";
import CinematicHeading from "../components/motion/CinematicHeading";
import { Mail, MapPin, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/SocialIcons";

const Contact = () => {
  const { data: profileList } = useFetch(getProfile);
  const profile = Array.isArray(profileList) && profileList.length > 0 ? profileList[0] : profileList;

  return (
    <section id="contact" className="section contact-section">
      <div className="section-container">
        <CinematicHeading subtitle="Get In Touch" title="Contact Me" />

        <div className="contact-grid">
          <ScrollReveal className="contact-info-column" delay={0.1}>
            <h3 className="contact-info-title">Let's Connect</h3>
            <p className="contact-info-desc">
              Have a project in mind, a question, or a job opportunity? Feel free to reach out. I'm always open to discussing new software development ideas and technical collaborations.
            </p>

            <div className="contact-details-list">
              {profile?.email && (
                <a href={`mailto:${profile.email}`} className="contact-detail-item">
                  <div className="contact-icon-box">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="contact-detail-label">Email</span>
                    <span className="contact-detail-value">{profile.email}</span>
                  </div>
                </a>
              )}

              {profile?.phone && (
                <a href={`tel:${profile.phone}`} className="contact-detail-item">
                  <div className="contact-icon-box">
                    <Phone size={20} />
                  </div>
                  <div>
                    <span className="contact-detail-label">Phone</span>
                    <span className="contact-detail-value">{profile.phone}</span>
                  </div>
                </a>
              )}

              {profile?.location && (
                <div className="contact-detail-item">
                  <div className="contact-icon-box">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="contact-detail-label">Location</span>
                    <span className="contact-detail-value">{profile.location}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="contact-social-links">
              {profile?.github_url && (
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="social-btn"
                >
                  <GithubIcon size={20} />
                </a>
              )}

              {profile?.linkedin_url && (
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="social-btn"
                >
                  <LinkedinIcon size={20} />
                </a>
              )}
            </div>
          </ScrollReveal>

          <ScrollReveal className="contact-form-column" delay={0.2}>
            <ContactForm />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
