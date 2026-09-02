import React, { useState, useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { User } from "lucide-react";

const ProfileImage = ({
  src,
  alt = "Ganesh Pachbhai - Developer Profile",
  statusText = "AVAILABLE FOR HIRE",
  microLabel = "< DEV_PROFILE />",
  className = "",
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [isScanning, setIsScanning] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [hasError, setHasError] = useState(false);
  const wrapperRef = useRef(null);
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

  // System 6: Profile System Scan Interval (8-12 sec)
  useEffect(() => {
    if (shouldReduceMotion) return;

    const runScan = () => {
      setIsScanning(true);
      setTimeout(() => setIsScanning(false), 1200);
    };

    const initialTimer = setTimeout(runScan, 2000);
    const interval = setInterval(runScan, 10000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [shouldReduceMotion]);

  // System 7: Profile Depth Motion (Layer 1: 1px, Layer 2: 2px, Layer 3: 3-4px)
  const handleMouseMove = (e) => {
    if (shouldReduceMotion || isTouchDevice || !wrapperRef.current) return;

    const rect = wrapperRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const normX = Math.max(-1, Math.min(1, (e.clientX - centerX) / (rect.width / 2)));
    const normY = Math.max(-1, Math.min(1, (e.clientY - centerY) / (rect.height / 2)));

    setParallax({ x: normX, y: normY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setParallax({ x: 0, y: 0 });
  };

  if (!src) return null;

  return (
    <div
      ref={wrapperRef}
      className={`enhanced-profile-wrapper ${isHovered ? "is-hovered" : ""} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Ambient Glow */}
      <div className="profile-ambient-glow" aria-hidden="true" />

      {/* Technical Circuit / Grid Background */}
      <div className="profile-circuit-bg" aria-hidden="true">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="100"
            cy="100"
            r="94"
            stroke="rgba(59, 130, 246, 0.1)"
            strokeWidth="1"
            strokeDasharray="3 6"
          />
          <circle
            cx="100"
            cy="100"
            r="84"
            stroke="rgba(6, 182, 212, 0.07)"
            strokeWidth="1"
          />
          <line
            x1="8"
            y1="100"
            x2="22"
            y2="100"
            stroke="rgba(59, 130, 246, 0.18)"
            strokeWidth="1"
          />
          <circle cx="8" cy="100" r="1.5" fill="rgba(59, 130, 246, 0.35)" />
          <line
            x1="178"
            y1="100"
            x2="192"
            y2="100"
            stroke="rgba(6, 182, 212, 0.18)"
            strokeWidth="1"
          />
          <circle cx="192" cy="100" r="1.5" fill="rgba(6, 182, 212, 0.35)" />
        </svg>
      </div>

      {/* Layer 3: Technical Corner Brackets (3-4px depth shift) */}
      <div
        className="corner-bracket corner-top-left"
        aria-hidden="true"
        style={{
          transform:
            !shouldReduceMotion && !isTouchDevice
              ? `translate(${parallax.x * -3.5}px, ${parallax.y * -3.5}px)`
              : "none",
          transition: "transform 0.15s ease-out",
        }}
      >
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path
            d="M1 9V2C1 1.44772 1.44772 1 2 1H9"
            stroke="#3B82F6"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div
        className="corner-bracket corner-top-right"
        aria-hidden="true"
        style={{
          transform:
            !shouldReduceMotion && !isTouchDevice
              ? `translate(${parallax.x * 3.5}px, ${parallax.y * -3.5}px)`
              : "none",
          transition: "transform 0.15s ease-out",
        }}
      >
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path
            d="M1 1H8C8.55228 1 9 1.44772 9 2V9"
            stroke="#06B6D4"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div
        className="corner-bracket corner-bottom-left"
        aria-hidden="true"
        style={{
          transform:
            !shouldReduceMotion && !isTouchDevice
              ? `translate(${parallax.x * -3.5}px, ${parallax.y * 3.5}px)`
              : "none",
          transition: "transform 0.15s ease-out",
        }}
      >
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path
            d="M9 9H2C1.44772 9 1 8.55228 1 8V1"
            stroke="#06B6D4"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div
        className="corner-bracket corner-bottom-right"
        aria-hidden="true"
        style={{
          transform:
            !shouldReduceMotion && !isTouchDevice
              ? `rotate(180deg) translate(${parallax.x * -3.5}px, ${parallax.y * -3.5}px)`
              : "none",
          transition: "transform 0.15s ease-out",
        }}
      >
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path
            d="M1 1H8C8.55228 1 9 1.44772 9 2V9"
            stroke="#3B82F6"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Layer 3: Monospace Code Symbols (3-4px depth shift) */}
      <span
        className="code-symbol symbol-tl"
        aria-hidden="true"
        style={{
          transform:
            !shouldReduceMotion && !isTouchDevice
              ? `translate(${parallax.x * -3}px, ${parallax.y * -3}px)`
              : "none",
        }}
      >
        01
      </span>
      <span
        className="code-symbol symbol-tr"
        aria-hidden="true"
        style={{
          transform:
            !shouldReduceMotion && !isTouchDevice
              ? `translate(${parallax.x * 3}px, ${parallax.y * -3}px)`
              : "none",
        }}
      >
        &lt;/&gt;
      </span>
      <span
        className="code-symbol symbol-bl"
        aria-hidden="true"
        style={{
          transform:
            !shouldReduceMotion && !isTouchDevice
              ? `translate(${parallax.x * -3}px, ${parallax.y * 3}px)`
              : "none",
        }}
      >
        &#123; &#125;
      </span>
      <span
        className="code-symbol symbol-br"
        aria-hidden="true"
        style={{
          transform:
            !shouldReduceMotion && !isTouchDevice
              ? `translate(${parallax.x * 3}px, ${parallax.y * 3}px)`
              : "none",
        }}
      >
        _
      </span>

      {/* Layer 2: SVG Outer Technical Rings (2px depth shift) */}
      <div
        className="profile-svg-rings-wrapper"
        aria-hidden="true"
        style={{
          transform:
            !shouldReduceMotion && !isTouchDevice
              ? `translate(${parallax.x * 2}px, ${parallax.y * 2}px)`
              : "none",
          transition: "transform 0.18s ease-out",
        }}
      >
        <svg
          viewBox="0 0 200 200"
          className="profile-svg-rings"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="100" cy="100" r="88" className="middle-ring-svg" />
          <circle
            cx="100"
            cy="100"
            r="83"
            className="outer-segmented-ring-svg"
          />

          <g
            className={`orbiting-dot-group ${
              isHovered && !shouldReduceMotion ? "orbit-fast" : ""
            }`}
          >
            <circle cx="100" cy="12" r="2.5" className="orbiting-dot" />
            <circle cx="100" cy="12" r="5" className="orbiting-dot-glow" />
          </g>
        </svg>
      </div>

      {/* Layer 1: Main Profile Photo Frame (max 1px depth shift, zero photo rotation) */}
      <div
        className="profile-image-frame"
        style={{
          transform:
            !shouldReduceMotion && !isTouchDevice
              ? `translate(${parallax.x * 1}px, ${parallax.y * 1}px) ${
                  isHovered ? "scale(1.015)" : "scale(1)"
                }`
              : "none",
          transition: "transform 0.2s ease-out",
        }}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            className="profile-image"
            onError={() => setHasError(true)}
          />
        ) : (
          <div className="profile-image-fallback">
            <User size={64} className="accent-icon" />
          </div>
        )}

        {/* System 6: System Scan Line Animation Across Frame */}
        {isScanning && !shouldReduceMotion && (
          <div className="profile-scan-line" aria-hidden="true" />
        )}
      </div>

      {/* Micro Data Label */}
      {microLabel && (
        <div className="micro-data-label">
          <span>{microLabel}</span>
        </div>
      )}

      {/* Developer Status Badge */}
      {statusText && (
        <div className="profile-status-badge">
          <span className="status-dot-ping" aria-hidden="true" />
          <span className="status-dot" aria-hidden="true" />
          <span className="status-badge-text">{statusText}</span>
        </div>
      )}
    </div>
  );
};

export default ProfileImage;
