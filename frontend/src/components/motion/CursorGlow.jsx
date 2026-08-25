import React, { useState, useEffect, useRef } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const CursorGlow = ({ containerRef }) => {
  const [position, setPosition] = useState({ x: -500, y: -500 });
  const [opacity, setOpacity] = useState(0);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const animFrameIdRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsTouchDevice(
        "ontouchstart" in window ||
          navigator.maxTouchPoints > 0 ||
          window.matchMedia("(pointer: coarse)").matches
      );
    }
  }, []);

  useEffect(() => {
    if (shouldReduceMotion || isTouchDevice) return;

    const heroElement = containerRef?.current;
    if (!heroElement) return;

    const handleMouseMove = (e) => {
      const rect = heroElement.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }

      animFrameIdRef.current = requestAnimationFrame(() => {
        setPosition({ x, y });
        setOpacity(1);
      });
    };

    const handleMouseLeave = () => {
      setOpacity(0);
    };

    heroElement.addEventListener("mousemove", handleMouseMove);
    heroElement.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      heroElement.removeEventListener("mousemove", handleMouseMove);
      heroElement.removeEventListener("mouseleave", handleMouseLeave);
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
    };
  }, [containerRef, shouldReduceMotion, isTouchDevice]);

  if (shouldReduceMotion || isTouchDevice) {
    return null;
  }

  return (
    <div
      className="hero-cursor-glow"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "350px",
        height: "350px",
        borderRadius: "50%",
        background:
          "radial-gradient(circle, rgba(6, 182, 212, 0.14) 0%, rgba(59, 130, 246, 0.05) 45%, transparent 70%)",
        transform: `translate(${position.x - 175}px, ${position.y - 175}px)`,
        opacity,
        pointerEvents: "none",
        zIndex: 0,
        transition: "opacity 0.4s ease, transform 0.08s ease-out",
        filter: "blur(20px)",
      }}
      aria-hidden="true"
    />
  );
};

export default CursorGlow;
