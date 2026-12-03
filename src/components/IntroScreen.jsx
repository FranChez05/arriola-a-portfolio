import React, { useState, useEffect } from "react";

const codeText = 'const developer = {\n  name: "Ana Franczesca M. Arriola",\n  role: "IT Student & Web Developer",\n  status: "Available for Internships",\n}';

const IntroScreen = ({ entered, setEntered }) => {
  const [typedCode, setTypedCode] = useState("");

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < codeText.length) {
        setTypedCode((prev) => prev + codeText.charAt(index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 25);
    return () => clearInterval(timer);
  }, []);

  const handleEnter = () => {
    setEntered(true);
  };

  return (
    <div
      className={`intro-layer ${entered ? "hide" : "show"}`}
      onClick={handleEnter}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          setEntered(true);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label="Enter Chesca's portfolio website"
    >
      <div className="intro-container landscape-layout" onClick={(e) => e.stopPropagation()}>
        <div className="intro-text-header">
          <span className="intro-badge">Open for Internship</span>
          <h1 className="intro-main-title">
            <span className="intro-welcome-line">Hello, Welcome to</span>
            <span className="intro-portfolio-line">Ana Franczesca's Portfolio</span>
          </h1>
          <p className="intro-sub-heading">
            Explore modern web apps, tech stack projects, and interactive designs.
          </p>
        </div>

        <div className="intro-terminal wide-terminal">
          <div className="terminal-header">
            <div className="terminal-dots">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>
            <span className="terminal-title">chesca-developer-config.js</span>
          </div>
          <div className="terminal-body">
            <pre className="code-block">
              <code>{typedCode}</code>
              <span className="typing-cursor">|</span>
            </pre>
          </div>
        </div>

        <div className="intro-cta-wrapper">
          <button type="button" className="intro-enter-btn" onClick={handleEnter}>
            <span>ENTER PORTFOLIO</span>
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default IntroScreen;
