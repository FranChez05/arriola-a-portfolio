import React, { useEffect, useRef } from "react";

const StarryBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Keep the ambient star field light enough for mobile GPUs.
    const numStars = window.matchMedia("(pointer: coarse)").matches ? 52 : 96;
    const stars = Array.from({ length: numStars }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.6 + 0.4,
      alpha: Math.random(),
      speed: Math.random() * 0.015 + 0.005,
      twinkleSpeed: Math.random() * 0.03 + 0.01,
      color: Math.random() > 0.3 ? "#ffffff" : Math.random() > 0.5 ? "#6cf2ff" : "#ffd700"
    }));

    // Shooting stars state
    let shootingStar = null;
    const createShootingStar = () => {
      if (Math.random() < 0.015 && !shootingStar) {
        shootingStar = {
          x: Math.random() * canvas.width * 0.8,
          y: Math.random() * canvas.height * 0.4,
          len: Math.random() * 80 + 40,
          speed: Math.random() * 8 + 6,
          alpha: 1
        };
      }
    };

    let lastFrameTime = 0;
    const render = (time) => {
      if (time - lastFrameTime >= 33) {
        lastFrameTime = time;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw subtle background ambient glow
      const radialGlow = ctx.createRadialGradient(
        canvas.width * 0.5,
        canvas.height * 0.3,
        0,
        canvas.width * 0.5,
        canvas.height * 0.3,
        canvas.width * 0.7
      );
      radialGlow.addColorStop(0, "rgba(122, 92, 255, 0.07)");
      radialGlow.addColorStop(0.5, "rgba(108, 242, 255, 0.04)");
      radialGlow.addColorStop(1, "rgba(3, 8, 18, 0)");
      ctx.fillStyle = radialGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Render stars
      stars.forEach((star) => {
        star.alpha += star.twinkleSpeed;
        if (star.alpha > 1 || star.alpha < 0.2) {
          star.twinkleSpeed = -star.twinkleSpeed;
        }

        // Slight vertical drift
        star.y -= star.speed;
        if (star.y < 0) {
          star.y = canvas.height;
          star.x = Math.random() * canvas.width;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.globalAlpha = Math.abs(star.alpha);
        ctx.fillStyle = star.color;
        ctx.shadowBlur = star.radius > 1.2 ? 3 : 0;
        ctx.shadowColor = star.color;
        ctx.fill();
        ctx.restore();
      });

      // Render shooting star if active
      createShootingStar();
      if (shootingStar) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(shootingStar.x, shootingStar.y);
        ctx.lineTo(shootingStar.x + shootingStar.len, shootingStar.y + shootingStar.len * 0.6);
        const grad = ctx.createLinearGradient(
          shootingStar.x,
          shootingStar.y,
          shootingStar.x + shootingStar.len,
          shootingStar.y + shootingStar.len * 0.6
        );
        grad.addColorStop(0, "rgba(255, 215, 0, " + shootingStar.alpha + ")");
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();

        shootingStar.x += shootingStar.speed;
        shootingStar.y += shootingStar.speed * 0.6;
        shootingStar.alpha -= 0.02;

        if (shootingStar.alpha <= 0) {
          shootingStar = null;
        }
      }
      }
      animationFrameId = requestAnimationFrame(render);
    };
    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="starry-canvas" aria-hidden="true" />;
};

export default StarryBackground;
