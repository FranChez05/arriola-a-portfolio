import React, { useEffect, useRef, useState } from "react";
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
import ItemModal from "./components/ItemModal";

function App() {
  const [entered, setEntered] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const cursorGlitterLayerRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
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

  useEffect(() => {
    if (!entered || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const scenes = Array.from(document.querySelectorAll(".portfolio-main > *"));
    let frame = 0;
    const easedPositions = new WeakMap();
    const clampSigned = (value) => Math.max(-1, Math.min(1, value));
    const update = () => {
      frame = 0;
      const viewport = window.innerHeight || 1;
      let needsAnotherFrame = false;
      scenes.forEach((scene) => {
        const rect = scene.getBoundingClientRect();
        const center = rect.top + rect.height * .5;
        const targetProgress = clampSigned((viewport * .5 - center) / (viewport * .9));
        const previousProgress = easedPositions.get(scene);
        const scrollProgress = previousProgress === undefined
          ? targetProgress
          : previousProgress + (targetProgress - previousProgress) * .1;
        easedPositions.set(scene, scrollProgress);
        if (Math.abs(targetProgress - scrollProgress) > .0015) needsAnotherFrame = true;
        const progress = 1 - Math.abs(scrollProgress);
        const offset = scrollProgress * 34;
        scene.classList.add("scroll-reactive");
        scene.style.setProperty("--scene-progress", progress.toFixed(3));
        scene.style.setProperty("--scene-offset", `${offset.toFixed(1)}px`);
        scene.style.setProperty("--scene-title-offset", `${(offset * .55).toFixed(1)}px`);
        scene.style.setProperty("--scene-title-reverse-offset", `${(-offset * .55).toFixed(1)}px`);
        scene.style.setProperty("--scene-project-active-lift", `${(-offset * 1.5).toFixed(1)}px`);
        scene.style.setProperty("--scene-project-side-lift", `${(offset * .7).toFixed(1)}px`);
        scene.style.setProperty("--scene-project-tilt", `${(scrollProgress * 2).toFixed(2)}deg`);
        scene.style.setProperty("--scene-scale", (1.006 - Math.abs(scrollProgress) * .014).toFixed(4));
      });
      if (needsAnotherFrame && !frame) frame = window.requestAnimationFrame(update);
    };
    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [entered]);
  return (
    <div className="app">
      <div className="nav-curtain-transition" aria-hidden="true">
        <span className="nav-curtain-panel left" />
        <span className="nav-curtain-panel right" />
      </div>
      <div className="cursor-glitter-layer" ref={cursorGlitterLayerRef} aria-hidden="true" />
      {/* Animated Starry Canvas Background */}
      <StarryBackground />
      <FloralWallpaper />
      <Navbar />
      <IntroScreen entered={entered} setEntered={setEntered} />
      <main className="portfolio-main">
        <Hero onSelectItem={(item) => setSelectedItem(item)} />
        <Gallery />
        <Projects onSelectItem={(item) => setSelectedItem(item)} />
        <TechStack />
        <Favorites onSelectItem={(item) => setSelectedItem(item)} />
        <ContactFooter />
      </main>
      <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  );
}

export default App;
