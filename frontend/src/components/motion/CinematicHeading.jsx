import React from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const CinematicHeading = ({ title, subtitle, className = "" }) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={`section-header ${className}`}>
        {subtitle && <span className="section-subtitle">{subtitle}</span>}
        <h2 className="section-title">{title}</h2>
        <div className="section-title-bar" />
      </div>
    );
  }

  const words = title ? title.split(" ") : [];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  };

  return (
    <motion.div
      className={`section-header ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      variants={containerVariants}
    >
      {subtitle && (
        <motion.span className="section-subtitle" variants={wordVariants}>
          {subtitle}
        </motion.span>
      )}

      <h2 className="section-title" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.28em" }}>
        {words.map((word, idx) => (
          <motion.span key={idx} variants={wordVariants} style={{ display: "inline-block" }}>
            {word}
          </motion.span>
        ))}
      </h2>

      <motion.div
        className="section-title-bar"
        variants={{
          hidden: { scaleX: 0, opacity: 0 },
          visible: {
            scaleX: 1,
            opacity: 1,
            transition: { duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] },
          },
        }}
        style={{ transformOrigin: "center" }}
      />
    </motion.div>
  );
};

export default CinematicHeading;
