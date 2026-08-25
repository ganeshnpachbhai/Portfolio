import React, { useState, useEffect, useRef } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const CardSpotlightReflection = ({ children, className = "", style = {} }) => {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: -200, y: -200 });
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsTouchDevice(
        "ontouchstart" in window ||
          navigator.maxTouchPoints > 0 ||
          window.matchMedia("(pointer: coarse)").matches
      );
    }
  }, []);

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || isTouchDevice || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseEnter = () => {
    if (!shouldReduceMotion && !isTouchDevice) {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setMousePos({ x: -200, y: -200 });
  };

  return (
    <div
      ref={cardRef}
      className={`spotlight-card-container ${isHovered ? "is-card-hovered" : ""} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        position: "relative",
        overflow: "hidden",
        ...style,
      }}
    >
      {/* System 3: Subtle Cursor Spotlight Overlay */}
      {!shouldReduceMotion && !isTouchDevice && isHovered && (
        <div
          className="card-cursor-spotlight"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 1,
            background: `radial-gradient(280px circle at ${mousePos.x}px ${mousePos.y}px, rgba(6, 182, 212, 0.10), rgba(59, 130, 246, 0.03) 40%, transparent 70%)`,
            transition: "opacity 0.2s ease",
          }}
          aria-hidden="true"
        />
      )}

      {/* System 4: Glass Reflection Sweep Pseudo Layer */}
      {!shouldReduceMotion && !isTouchDevice && (
        <div className="glass-reflection-sweep" aria-hidden="true" />
      )}

      {children}
    </div>
  );
};

export default CardSpotlightReflection;
