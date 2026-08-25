import React from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const ScrollReveal = ({
  children,
  className = "",
  delay = 0,
  duration = 0.6,
  yOffset = 25,
  direction = "up",
  viewportMargin = "-40px",
  style = {},
  onClick,
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={className} style={style} onClick={onClick}>
        {children}
      </div>
    );
  }

  const getInitialTransform = () => {
    switch (direction) {
      case "up":
        return { opacity: 0, y: yOffset };
      case "down":
        return { opacity: 0, y: -yOffset };
      case "left":
        return { opacity: 0, x: yOffset };
      case "right":
        return { opacity: 0, x: -yOffset };
      default:
        return { opacity: 0, y: yOffset };
    }
  };

  const getFinalTransform = () => {
    return { opacity: 1, x: 0, y: 0 };
  };

  return (
    <motion.div
      className={className}
      style={style}
      onClick={onClick}
      initial={getInitialTransform()}
      whileInView={getFinalTransform()}
      viewport={{ once: true, margin: viewportMargin }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;
