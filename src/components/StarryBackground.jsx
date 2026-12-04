import React, { useEffect, useRef } from "react";

const StarryBackground = ({ paused = false }) => {
  const canvasRef = useRef(null);
  const pausedRef = useRef(paused);
  const controlRef = useRef(null);
  pausedRef.current = paused;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return undefined;

    const mobileMode = window.matchMedia("(pointer: coarse)").matches || window.innerWidth <= 768;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const starCount = mobileMode ? 26 : 80;
    const frameInterval = mobileMode ? 50 : 33;
    let stars = [];
    let shootingStar = null;
    let frameId = 0;
    let frameTimeout = 0;
    let scrollTimeout = 0;
    let resizeTimeout = 0;
    let scrolling = false;

    const makeStars = () => Array.from({ length: starCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.4 + 0.4,
      alpha: Math.random(),
      speed: Math.random() * 0.015 + 0.005,
      twinkleSpeed: Math.random() * 0.03 + 0.01,
      color: Math.random() > 0.3 ? "#ffffff" : Math.random() > 0.5 ? "#6cf2ff" : "#ffd700"
    }));

    const draw = (animate) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        if (animate) {
          star.alpha += star.twinkleSpeed;
          if (star.alpha > 1 || star.alpha < 0.2) star.twinkleSpeed = -star.twinkleSpeed;
          star.y -= star.speed;
          if (star.y < 0) {
            star.y = canvas.height;
            star.x = Math.random() * canvas.width;
          }
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.globalAlpha = Math.abs(star.alpha);
        ctx.fillStyle = star.color;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!mobileMode && animate && Math.random() < 0.004 && !shootingStar) {
        shootingStar = {
          x: Math.random() * canvas.width * 0.8,
          y: Math.random() * canvas.height * 0.4,
          len: Math.random() * 70 + 35,
          speed: Math.random() * 7 + 5,
          alpha: 1
        };
      }
      if (!mobileMode && animate && shootingStar) {
        ctx.beginPath();
        ctx.moveTo(shootingStar.x, shootingStar.y);
        ctx.lineTo(shootingStar.x + shootingStar.len, shootingStar.y + shootingStar.len * 0.6);
        const trail = ctx.createLinearGradient(
          shootingStar.x, shootingStar.y,
          shootingStar.x + shootingStar.len, shootingStar.y + shootingStar.len * 0.6
        );
        trail.addColorStop(0, `rgba(255, 215, 0, ${shootingStar.alpha})`);
        trail.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.strokeStyle = trail;
        ctx.lineWidth = 2;
        ctx.stroke();
        shootingStar.x += shootingStar.speed;
        shootingStar.y += shootingStar.speed * 0.6;
        shootingStar.alpha -= 0.025;
        if (shootingStar.alpha <= 0) shootingStar = null;
      }
    };

    const resize = (force = false) => {
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      // Ignore mobile browser URL-bar height shifts while scrolling.
      if (!force && canvas.width === nextW && Math.abs(canvas.height - nextH) < 120) {
        return;
      }
      canvas.width = nextW;
      canvas.height = nextH;
      stars = makeStars();
      draw(false);
    };

    const stopAnimation = () => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = 0;
      if (frameTimeout) window.clearTimeout(frameTimeout);
      frameTimeout = 0;
    };

    const render = () => {
      frameId = 0;
      if (document.hidden || scrolling || pausedRef.current) {
        return;
      }
      draw(true);
      frameTimeout = window.setTimeout(() => {
        frameTimeout = 0;
        if (!document.hidden && !scrolling && !pausedRef.current && !frameId) {
          frameId = requestAnimationFrame(render);
        }
      }, frameInterval);
    };

    const startAnimation = () => {
      if (!reducedMotion && !document.hidden && !scrolling && !pausedRef.current && !frameId && !frameTimeout) {
        frameId = requestAnimationFrame(render);
      }
    };

    controlRef.current = { startAnimation, stopAnimation };

    const onResize = () => {
      window.clearTimeout(resizeTimeout);
      resizeTimeout = window.setTimeout(() => resize(false), 160);
    };

    const onScroll = () => {
      if (!mobileMode) return;
      scrolling = true;
      stopAnimation();
      window.clearTimeout(scrollTimeout);
      scrollTimeout = window.setTimeout(() => {
        scrolling = false;
        startAnimation();
      }, 180);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopAnimation();
      } else {
        startAnimation();
      }
    };

    resize(true);
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    startAnimation();

    return () => {
      controlRef.current = null;
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      stopAnimation();
      window.clearTimeout(scrollTimeout);
      window.clearTimeout(resizeTimeout);
    };
  }, []);

  useEffect(() => {
    const controls = controlRef.current;
    if (!controls) return;
    if (paused) controls.stopAnimation();
    else controls.startAnimation();
  }, [paused]);

  return <canvas ref={canvasRef} className="starry-canvas" aria-hidden="true" />;
};

export default StarryBackground;
