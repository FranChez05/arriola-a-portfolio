import React, { useEffect, useRef } from "react";

const BinaryCodeBackdrop = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    const resize = () => {
      canvas.width = canvas.parentElement ? canvas.parentElement.offsetWidth : window.innerWidth;
      canvas.height = canvas.parentElement ? canvas.parentElement.offsetHeight : window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const fontSize = 14;
    const columns = Math.max(10, Math.floor(canvas.width / fontSize));
    const drops = Array(columns).fill(1);
    const chars = "01010101101001010101";

    const draw = () => {
      ctx.fillStyle = "rgba(7, 11, 22, 0.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#38bdf8";
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillText(char, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    animationFrameId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="binary-matrix-canvas" aria-hidden="true" />
      <div className="code-background-overlay" aria-hidden="true">
        <div className="code-stream stream-1">
          const stack = ["React", "JavaScript", "TypeScript", "Node.js", "Python", "TailwindCSS"];
        </div>
        <div className="code-stream stream-2">
          &lt;Component state="active" status="ready" performance="optimized" mode="production" /&gt;
        </div>
        <div className="code-stream stream-3">
          01000001 01001110 01000001 00100000 01010011 01010100 01010101 01000100 01000101 01001110 01010100
        </div>
      </div>
    </>
  );
};

export default BinaryCodeBackdrop;
