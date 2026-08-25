import React, { useState, useEffect } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const ScrollProgressIndicator = () => {
  const [scaleX, setScaleX] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;

    let animFrameId = null;

    const updateScrollProgress = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) {
        setScaleX(0);
        return;
      }
      const progress = Math.min(1, Math.max(0, window.scrollY / totalHeight));
      setScaleX(progress);
    };

    const handleScroll = () => {
      if (animFrameId) cancelAnimationFrame(animFrameId);
      animFrameId = requestAnimationFrame(updateScrollProgress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    updateScrollProgress();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (animFrameId) cancelAnimationFrame(animFrameId);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <div
      className="scroll-progress-indicator"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "2px",
        zIndex: 9999,
        background: "linear-gradient(90deg, #3b82f6 0%, #06b6d4 50%, #6366f1 100%)",
        transform: `scaleX(${scaleX})`,
        transformOrigin: "left center",
        boxShadow: "0 0 10px rgba(6, 182, 212, 0.6)",
        pointerEvents: "none",
        transition: "transform 0.05s linear",
      }}
      aria-hidden="true"
    />
  );
};

export default ScrollProgressIndicator;
