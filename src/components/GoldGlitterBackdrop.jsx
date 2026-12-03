import React from "react";

const GLITTER = Array.from({ length: 42 }, (_, i) => ({
  left: (i * 29 + 7) % 100,
  size: 1 + ((i * 5) % 4),
  delay: -((i * 1.13) % 20),
  duration: 12 + ((i * 7) % 15),
  drift: ((i * 17) % 60) - 30
}));

const GoldGlitterBackdrop = () => (
  <div className="gold-dust-layer" aria-hidden="true">
    {GLITTER.map((particle, index) => (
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

export default GoldGlitterBackdrop;
