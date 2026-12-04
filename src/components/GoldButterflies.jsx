import React, { useEffect, useMemo, useRef, useState } from "react";

const ALL_WINGS = ["one", "two", "three", "four", "five", "six", "seven", "eight"];
const COMPACT_WINGS = ["one", "two", "three", "four"];

const GoldButterflies = () => {
  const layerRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const wings = useMemo(() => {
    const isCompact = typeof window !== "undefined" &&
      window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
    return isCompact ? COMPACT_WINGS : ALL_WINGS;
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
    <div ref={layerRef} className={`gold-butterflies${visible ? " is-active" : ""}`} aria-hidden="true">
      {wings.map((wing) => (
        <span className={`gold-butterfly ${wing}`} key={wing}>
          <svg viewBox="0 0 100 90" focusable="false">
            <path d="M48 41C38 24 15 10 9 20c-7 12 10 27 33 30C22 49 9 57 14 67c6 12 25 2 34-12 9 14 28 24 34 12 5-10-8-18-28-17 23-3 40-18 33-30-6-10-29 5-39 22Z" fill="currentColor" />
            <path d="M48 44 29 27m18 21L21 58m31-14 19-17m-18 23 26 8M48 39c-1-12-6-18-13-21m17 21c1-12 6-18 13-21" fill="none" stroke="var(--butterfly-vein)" strokeLinecap="round" strokeOpacity=".78" strokeWidth="1.8" />
            <path d="M48 39c-4 9-4 23 1 33 5-10 5-24 0-33Z" fill="var(--butterfly-body)" stroke="var(--butterfly-outline)" strokeWidth="1" />
          </svg>
        </span>
      ))}
    </div>
  );
};

export default GoldButterflies;
