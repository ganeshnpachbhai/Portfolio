import React, { useState, useEffect } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const TypingCode = ({ codeLines = [], typingSpeed = 22 }) => {
  const shouldReduceMotion = useReducedMotion();
  const [displayedText, setDisplayedText] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  const fullText = codeLines.join("\n");

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayedText(fullText);
      setIsComplete(true);
      return;
    }

    let currentIndex = 0;
    const totalChars = fullText.length;

    const timer = setInterval(() => {
      if (currentIndex < totalChars) {
        // Step forward by 2-3 characters to ensure fast completion under ~1 sec
        const nextIndex = Math.min(totalChars, currentIndex + 2);
        setDisplayedText(fullText.substring(0, nextIndex));
        currentIndex = nextIndex;
      } else {
        setIsComplete(true);
        clearInterval(timer);
      }
    }, typingSpeed);

    return () => clearInterval(timer);
  }, [fullText, typingSpeed, shouldReduceMotion]);

  if (shouldReduceMotion || isComplete) {
    return (
      <code className="typed-code-content">
        <span className="code-keyword">class</span> <span className="code-class">Developer</span>:
        {"\n"}  <span className="code-keyword">def</span> <span className="code-func">__init__</span>(self):
        {"\n"}    self.name = <span className="code-string">"Ganesh Pachbhai"</span>
        {"\n"}    self.role = <span className="code-string">"Full-Stack Dev"</span>
        {"\n"}    self.stack = [<span className="code-string">"Django"</span>, <span className="code-string">"React"</span>, <span className="code-string">"DRF"</span>]
        {"\n"}    self.status = <span className="code-string">"Building & Innovating"</span>
        {"\n\n"}  <span className="code-keyword">def</span> <span className="code-func">get_arch</span>(self):
        {"\n"}    <span className="code-keyword">return</span> <span className="code-string">"React → DRF → Django ORM"</span>
      </code>
    );
  }

  return (
    <code className="typed-code-content">
      {displayedText}
      <span className="typing-cursor" aria-hidden="true">|</span>
    </code>
  );
};

export default TypingCode;
