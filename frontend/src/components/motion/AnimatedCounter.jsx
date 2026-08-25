import React, { useState, useEffect } from "react";
import { useIntersectionObserver } from "../../hooks/useIntersectionObserver";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const AnimatedCounter = ({
  value,
  duration = 1000,
  className = "",
  decimals = 0,
  prefix = "",
  suffix = "",
}) => {
  const [count, setCount] = useState(0);
  const [ref, isIntersecting] = useIntersectionObserver({ triggerOnce: true });
  const shouldReduceMotion = useReducedMotion();

  const numericValue = typeof value === "number" ? value : parseFloat(value) || 0;

  useEffect(() => {
    if (shouldReduceMotion) {
      setCount(numericValue);
      return;
    }

    if (!isIntersecting) return;

    let startTime = null;
    let animationFrameId = null;

    const animateCount = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      // Ease out cubic
      const easeOutProgress = 1 - Math.pow(1 - progress, 3);
      const currentCount = easeOutProgress * numericValue;

      setCount(currentCount);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animateCount);
      } else {
        setCount(numericValue);
      }
    };

    animationFrameId = requestAnimationFrame(animateCount);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isIntersecting, numericValue, duration, shouldReduceMotion]);

  const formattedCount = decimals > 0 ? count.toFixed(decimals) : Math.floor(count);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {shouldReduceMotion ? (decimals > 0 ? numericValue.toFixed(decimals) : numericValue) : formattedCount}
      {suffix}
    </span>
  );
};

export default AnimatedCounter;
