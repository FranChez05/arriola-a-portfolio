import React, { useEffect, useMemo, useRef, useState } from "react";

const ALL_GLITTER = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 29 + 7) % 100,
  size: 1 + ((i * 5) % 4),
  delay: -((i * 1.13) % 20),
  duration: 12 + ((i * 7) % 15),
  drift: ((i * 17) % 60) - 30
}));

const COMPACT_GLITTER = ALL_GLITTER.slice(0, 10);

const GoldGlitterBackdrop = () => {
  const layerRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const particles = useMemo(() => {
    const isCompact = typeof window !== "undefined" &&
      window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
    return isCompact ? COMPACT_GLITTER : ALL_GLITTER;
  }, []);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return undefined;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "120px" });
    observer.observe(layer);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={layerRef} className={`gold-dust-layer${visible ? " is-active" : ""}`} aria-hidden="true">
      {particles.map((particle, index) => (
        <span
          key={index}
          className="gold-dust-mote"
          style={{
            left: `${particle.left}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
            "--drift": `${particle.drift}px`
          }}
        />
      ))}
    </div>
  );
};

export default GoldGlitterBackdrop;
