import React, { useState, useEffect } from "react";

const codeText = 'const developer = {\n  name: "Ana Franczesca M. Arriola",\n  role: "IT Student & Web Developer",\n  status: "Available for Internships",\n}';

const IntroScreen = ({ entered, setEntered }) => {
  const [typedCode, setTypedCode] = useState("");

  useEffect(() => {
    if (entered) return undefined;
    let index = 0;
    const timer = window.setInterval(() => {
      index = Math.min(codeText.length, index + 2);
      setTypedCode(codeText.slice(0, index));
      if (index >= codeText.length) {
        window.clearInterval(timer);
      }
    }, 36);
    return () => window.clearInterval(timer);
  }, [entered]);

  useEffect(() => {
    if (entered) return undefined;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [entered]);

  const handleEnter = () => {
    setEntered(true);
  };

  return (
    <div
      className={`intro-layer ${entered ? "hide" : "show"}`}
      aria-hidden={entered}
    >
      <div className="intro-container landscape-layout">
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
