import React, { Suspense, lazy, useEffect, useRef, useState } from "react";
import "./App.css";

// Components
import StarryBackground from "./components/StarryBackground";
import FloralWallpaper from "./components/FloralWallpaper";
import Navbar from "./components/Navbar";
import IntroScreen from "./components/IntroScreen";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import Projects from "./components/Projects";
import TechStack from "./components/TechStack";
import Favorites from "./components/Favorites";
import ContactFooter from "./components/ContactFooter";

const ItemModal = lazy(() => import("./components/ItemModal"));

function App() {
  const [isLoading, setIsLoading] = useState(() => document.readyState !== "complete");
  const [entered, setEntered] = useState(() => Boolean(window.location.hash));
  const [showIntro, setShowIntro] = useState(() => !window.location.hash);
  const [selectedItem, setSelectedItem] = useState(null);
  const cursorGlitterLayerRef = useRef(null);

  useEffect(() => {
    if (!isLoading) return undefined;
    let secondFrame = 0;
    const firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => setIsLoading(false));
    });
    return () => {
      window.cancelAnimationFrame(firstFrame);
      if (secondFrame) window.cancelAnimationFrame(secondFrame);
    };
  }, [isLoading]);

  useEffect(() => {
    if (!entered) return undefined;
    const timer = window.setTimeout(() => setShowIntro(false), 850);
    return () => window.clearTimeout(timer);
  }, [entered]);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches || window.innerWidth <= 768) {
      return undefined;
    }

    let lastSparkPoint = null;
    let lastSparkTime = 0;
    const glitterLayer = cursorGlitterLayerRef.current;

    const move = (event) => {
      if (event.pointerType === "touch" || !glitterLayer) return;

      const now = performance.now();
      const sparkDx = lastSparkPoint ? event.clientX - lastSparkPoint.x : 20;
      const sparkDy = lastSparkPoint ? event.clientY - lastSparkPoint.y : 20;
      if ((!lastSparkPoint || sparkDx * sparkDx + sparkDy * sparkDy >= 400) && now - lastSparkTime >= 80) {
        lastSparkPoint = { x: event.clientX, y: event.clientY };
        lastSparkTime = now;
        const sparkle = document.createElement("span");
        sparkle.className = "cursor-glitter";
        sparkle.style.left = `${event.clientX + (Math.random() - .5) * 10}px`;
        sparkle.style.top = `${event.clientY + (Math.random() - .5) * 10}px`;
        sparkle.style.setProperty("--dx", `${(Math.random() - .5) * 34}px`);
        sparkle.style.setProperty("--dy", `${-8 - Math.random() * 24}px`);
        sparkle.style.setProperty("--size", `${3 + Math.random() * 3}px`);
        sparkle.style.setProperty("--duration", `${480 + Math.random() * 320}ms`);
        sparkle.style.setProperty("--rotation", `${Math.random() * 90 - 45}deg`);
        sparkle.addEventListener("animationend", () => sparkle.remove(), { once: true });
        glitterLayer.appendChild(sparkle);
        while (glitterLayer.childElementCount > 12) glitterLayer.firstElementChild?.remove();
      }
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  // Bidirectional smooth section transitions when scrolling up and down (compositor-only, zero scroll-frame JS loop)
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll(".portfolio-main > *"));
    if (!sections.length) return undefined;
    const revealTargets = Array.from(document.querySelectorAll(
      [
        "#home .hero-backdrop-title-wrap", "#home .portrait-frame-wrapper", "#home .hero-bottom-ornament", "#home .floating-art-item",
        "#about .section-title-wrapper", "#about .cv-hello", "#about .cv-portrait-slot", "#about .cv-bio", "#about .cv-resume-download", "#about .cv-card",
        "#projects .psp-header-container", "#projects .gal-stage", "#projects .gal-caption-row", "#projects .gal-lamp", "#projects .gal-crown",
        "#skills .techstack-inner-container > .section-title-wrapper", "#skills .tech-category-pills", "#skills .workstation-stage",
        "#achievements .ach-panel-wrap", "#achievements .ach-card",
        "#contact .section-title-wrapper", "#contact .contact-form-wrapper", "#contact .contact-divider", "#contact .contact-links", "#contact .copyright"
      ].join(", ")
    ));
    const sectionOrder = new Map();
    revealTargets.forEach((target) => {
      target.classList.add("scroll-reveal-target");
      const section = target.closest("#home, #about, #projects, #skills, #achievements, #contact");
      const sectionId = section?.id || "default";
      const order = sectionOrder.get(sectionId) || 0;
      target.style.setProperty("--scroll-reveal-delay", `${Math.min(order * 45, 180)}ms`);
      sectionOrder.set(sectionId, order + 1);
    });

    // Section roots remain stable; individual content blocks own their repeatable in/out state.
    sections.forEach((section) => section.classList.add("is-in-view"));

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      revealTargets.forEach((target) => target.classList.add("is-scroll-revealed"));
      return undefined;
    }

    const itemObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          target.classList.toggle("is-scroll-revealed", isIntersecting);
        });
      },
      { rootMargin: "-6% 0px -6% 0px", threshold: 0.01 }
    );

    revealTargets.forEach((target) => itemObserver.observe(target));

    return () => {
      itemObserver.disconnect();
      revealTargets.forEach((target) => {
        target.classList.remove("scroll-reveal-target", "is-scroll-revealed");
        target.style.removeProperty("--scroll-reveal-delay");
      });
    };
  }, []);

  return (
    <div className="app">
      {isLoading && (
        <div className="loading-screen" role="status" aria-label="Loading Chesca’s Portfolio">
          <svg className="loading-flower" viewBox="0 0 100 100" aria-hidden="true">
            <g className="loading-flower-petals">
              <ellipse cx="50" cy="25" rx="9" ry="19" />
              <ellipse cx="50" cy="25" rx="9" ry="19" transform="rotate(45 50 50)" />
              <ellipse cx="50" cy="25" rx="9" ry="19" transform="rotate(90 50 50)" />
              <ellipse cx="50" cy="25" rx="9" ry="19" transform="rotate(135 50 50)" />
              <ellipse cx="50" cy="25" rx="9" ry="19" transform="rotate(180 50 50)" />
              <ellipse cx="50" cy="25" rx="9" ry="19" transform="rotate(225 50 50)" />
              <ellipse cx="50" cy="25" rx="9" ry="19" transform="rotate(270 50 50)" />
              <ellipse cx="50" cy="25" rx="9" ry="19" transform="rotate(315 50 50)" />
            </g>
            <circle className="loading-flower-center" cx="50" cy="50" r="12" />
          </svg>
          <span>Loading Chesca’s Portfolio</span>
        </div>
      )}
      <div className="nav-curtain-transition" aria-hidden="true">
        <span className="nav-curtain-panel left" />
        <span className="nav-curtain-panel right" />
      </div>
      <div className="cursor-glitter-layer" ref={cursorGlitterLayerRef} aria-hidden="true" />
      {/* Animated Starry Canvas Background */}
      <StarryBackground paused={!entered || Boolean(selectedItem)} />
      <FloralWallpaper />
      <Navbar />
      {showIntro && <IntroScreen entered={entered} setEntered={setEntered} />}
      <main className="portfolio-main">
        <Hero onSelectItem={(item) => setSelectedItem(item)} />
        <Gallery />
        <Projects onSelectItem={(item) => setSelectedItem(item)} />
        <TechStack />
        <Favorites onSelectItem={(item) => setSelectedItem(item)} />
        <ContactFooter />
      </main>
      {selectedItem && (
        <Suspense fallback={null}>
          <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} />
        </Suspense>
      )}
    </div>
  );
}

export default App;
