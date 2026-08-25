import React from "react";
import { getProfile } from "../services/portfolioService";
import { useFetch } from "../hooks/useFetch";
import { MapPin, Code2, Cpu, CheckCircle2 } from "lucide-react";
import ScrollReveal from "../components/motion/ScrollReveal";
import CinematicHeading from "../components/motion/CinematicHeading";
import CardSpotlightReflection from "../components/motion/CardSpotlightReflection";
import { StaggerContainer, StaggerItem } from "../components/motion/StaggerContainer";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";

const About = () => {
  const { data: profileList, loading, error, refetch } = useFetch(getProfile);

  const profile = Array.isArray(profileList) && profileList.length > 0 ? profileList[0] : profileList;

  return (
    <section id="about" className="section about-section">
      <div className="section-container">
        <CinematicHeading subtitle="Get To Know Me" title="About Me" />

        {loading && <Loading type="profile" />}

        {error && !loading && (
          <ErrorState
            title="Failed to load profile details"
            message={error}
            onRetry={refetch}
          />
        )}

        {!loading && !error && profile && (
          <div className="about-grid">
            <ScrollReveal className="about-text-column" delay={0.1}>
              <h3 className="about-heading">
                {profile.title || "Python & Full-Stack Developer"}
              </h3>
              
              {profile.summury && (
                <p className="about-summary">{profile.summury}</p>
              )}

              {profile.bio && (
                <p className="about-bio">{profile.bio}</p>
              )}

              {profile.location && (
                <div className="about-location">
                  <MapPin size={18} className="accent-icon" />
                  <span>Based in {profile.location}</span>
                </div>
              )}
            </ScrollReveal>

            <StaggerContainer className="about-cards-column" delayChildren={0.2}>
              <StaggerItem>
                <CardSpotlightReflection>
                  <div className="info-card animated-border-hover">
                    <div className="info-card__icon">
                      <Code2 size={22} />
                    </div>
                    <div className="info-card__content">
                      <h4>Development Focus</h4>
                      <p>Building clean, scalable REST APIs and responsive frontend applications.</p>
                    </div>
                  </div>
                </CardSpotlightReflection>
              </StaggerItem>

              <StaggerItem>
                <CardSpotlightReflection>
                  <div className="info-card animated-border-hover">
                    <div className="info-card__icon">
                      <Cpu size={22} />
                    </div>
                    <div className="info-card__content">
                      <h4>Primary Stack</h4>
                      <p>Python, Django REST Framework, React.js, JavaScript, and SQL.</p>
                    </div>
                  </div>
                </CardSpotlightReflection>
              </StaggerItem>

              <StaggerItem>
                <CardSpotlightReflection>
                  <div className="info-card animated-border-hover">
                    <div className="info-card__icon">
                      <CheckCircle2 size={22} />
                    </div>
                    <div className="info-card__content">
                      <h4>Engineering Approach</h4>
                      <p>Clean code architecture, modular design, and seamless user experiences.</p>
                    </div>
                  </div>
                </CardSpotlightReflection>
              </StaggerItem>
            </StaggerContainer>
          </div>
        )}
      </div>
    </section>
  );
};

export default About;
