import React from "react";
import framedPortrait from "../img/7.webp";
import idImg from "../img/id.webp";
import FloatingPictures from "./FloatingPictures";
import { getResponsiveImageProps } from "../imageAssets";

/* SVG Sparkle star used as decorative element */
const Sparkle = ({ className }) => (
  <svg className={`sparkle-star ${className}`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" />
  </svg>
);


const Hero = ({ onSelectItem }) => {
  const handlePortraitClick = () => {
    if (onSelectItem) {
      onSelectItem({
        title: "Ana Franczesca M. Arriola",
        category: "IT Student",
        image: idImg,
        type: "hero-profile",
        aspect: "1b1",
        description: "Fourth-year BS Information Technology student eager to gain hands-on industry experience and develop technical skills across different areas of IT. Interested in exploring new technologies and applying academic knowledge to real-world projects while continuously learning and improving.",
        details: [
          { label: "School", value: "De La Salle Lipa" },
          { label: "Program", value: "Bachelor of Science in Information Technology" },
          { label: "Availability", value: "Open for hybrid or fully onsite internship opportunities; hybrid preference: 3 days onsite and 2 days remote." }
        ]
      });
    }
  };

  return (
    <header className="hero editorial-hero" id="home">
      {/* 3D FLOATING DECORATIVE ARTWORKS (p1, p2, p5, p6) */}
      <FloatingPictures />

      {/* DECORATIVE SPARKLE STARS */}
      <div className="hero-sparkles" aria-hidden="true">
        <Sparkle className="spark-1" />
        <Sparkle className="spark-2" />
        <Sparkle className="spark-3" />
        <Sparkle className="spark-4" />
        <Sparkle className="spark-5" />
        <Sparkle className="spark-6" />
        <Sparkle className="spark-7" />
        <Sparkle className="spark-8" />
      </div>

      {/* DECORATIVE GOLD SWIRL FLOURISHES */}
      <div className="hero-flourishes" aria-hidden="true">
        <svg className="flourish flourish-left" viewBox="0 0 200 100" fill="none">
          <path d="M200 50 C170 50, 140 20, 100 25 C60 30, 50 60, 30 50 C10 40, 5 20, 0 50" stroke="url(#goldGrad)" strokeWidth="1.5" fill="none" />
          <path d="M180 65 C150 65, 130 85, 90 75 C60 68, 40 45, 10 60" stroke="url(#goldGrad)" strokeWidth="1" fill="none" opacity="0.5" />
          <defs><linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="rgba(251,191,36,0)" /><stop offset="50%" stopColor="rgba(251,191,36,0.6)" /><stop offset="100%" stopColor="rgba(251,191,36,0)" /></linearGradient></defs>
        </svg>
        <svg className="flourish flourish-right" viewBox="0 0 200 100" fill="none">
          <path d="M0 50 C30 50, 60 20, 100 25 C140 30, 150 60, 170 50 C190 40, 195 20, 200 50" stroke="url(#goldGrad2)" strokeWidth="1.5" fill="none" />
          <path d="M20 65 C50 65, 70 85, 110 75 C140 68, 160 45, 190 60" stroke="url(#goldGrad2)" strokeWidth="1" fill="none" opacity="0.5" />
          <defs><linearGradient id="goldGrad2" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="rgba(251,191,36,0)" /><stop offset="50%" stopColor="rgba(251,191,36,0.6)" /><stop offset="100%" stopColor="rgba(251,191,36,0)" /></linearGradient></defs>
        </svg>
      </div>

      {/* GOLD ORBIT SWIRLS BEHIND THE TITLE */}
      <svg className="hero-orbit" viewBox="0 0 1637 687" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="orbitGold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#c9a24f" stopOpacity="0" />
            <stop offset="30%" stopColor="#d9b255" stopOpacity="0.9" />
            <stop offset="70%" stopColor="#d9b255" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#c9a24f" stopOpacity="0" />
          </linearGradient>
        </defs>
        <ellipse cx="820" cy="330" rx="560" ry="175" transform="rotate(-9 820 330)" stroke="url(#orbitGold)" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
        <ellipse cx="820" cy="340" rx="520" ry="150" transform="rotate(8 820 340)" stroke="url(#orbitGold)" strokeWidth="1.2" strokeOpacity="0.7" vectorEffect="non-scaling-stroke" />
      </svg>

      {/* Full-width theatre valance replacing the curved corner ornament. */}
      <div className="hero-bottom-ornament" aria-hidden="true" />

      {/* LARGE BOLD BACKGROUND PORTFOLIO TITLE */}
      <div className="hero-backdrop-title-wrap" aria-hidden="true">
        <h1 className="hero-name-backdrop">PORTFOLIO</h1>
      </div>

      <div className="editorial-hero-grid">
        {/* CENTER COLUMN: ORNATE GOLD OVAL FRAME PORTRAIT */}
        <div className="hero-col-center">


          <div
            className="portrait-frame-wrapper"
            onClick={handlePortraitClick}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                handlePortraitClick();
              }
            }}
            role="button"
            tabIndex={0}
            aria-label="View Chesca's profile details"
            aria-haspopup="dialog"
          >
            {/* 7.png already includes the ornate gold frame + portrait: show it as-is */}
            <div className="oval-frame-container">
              <div className="frame-glow-layer" aria-hidden="true"></div>
              <img
                src={framedPortrait}
                {...getResponsiveImageProps(framedPortrait, "(max-width: 600px) 600px, 1100px")}
                alt="Chesca's Profile"
                className="framed-portrait-img framed-portrait-full"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </div>

            {/* Click hint */}
            <div className="portrait-hover-hint">
              <span>CLICK PHOTO TO VIEW PROFILE</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
