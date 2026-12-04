import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import GoldButterflies from "./GoldButterflies";
import { getResponsiveImageProps } from "../imageAssets";

/* ------------------------------------------------------------------
   Flower cut-outs (transparent sprite sheet made from your flower image).
   Use the 480w sheet so sprite memory stays light on mobile devices.
------------------------------------------------------------------- */
import flowerSheet from "../img/responsive/blue-flowers-480.webp";

/* ------------------------------------------------------------------
   PLACEHOLDER IMAGES: swap these for your own certificate / award photos
------------------------------------------------------------------- */
import aw1 from "../img/aw1.webp";
import aw1_2 from "../img/aw1.2.webp";
import aw1_3 from "../img/aw1.3.webp";
import aw1_1 from "../img/aw.1.1.webp";
import aw2 from "../img/aw2.webp";
import aw3 from "../img/aw3.webp";
import aw4 from "../img/aw4.webp";
import aw5 from "../img/aw5.webp";
import aw6 from "../img/aw6.webp";
import aw7 from "../img/aw7.webp";

/* ------------------------------------------------------------------
   EDIT YOUR ACHIEVEMENTS HERE (odd cards run down the left, even down the right; add as many as you like)
------------------------------------------------------------------- */
const ACHIEVEMENTS = [
  {
    id: 1, image: aw1, title: "Dean’s List Awardee – Academic Year 2023–2024", organization: "De La Salle Lipa", date: "November 2024", category: "Academic",
    description: "Recognized for maintaining strong academic performance and demonstrating dedication to academic excellence, earning a GPA of 3.26/4.0."
  },
  {
    id: 2, image: aw2, title: "Dean’s List Awardee – Academic Year 2024–2025", organization: "De La Salle Lipa", date: "February 2025", category: "Academic",
    description: "Recognized for consistent academic excellence and continued academic improvement, achieving a GPA of 3.55/4.0."
  },
  {
    id: 3, image: aw3, images: [aw3, aw1_3], title: "Top 5 Finalist (3rd Place) – Best Capstone Project Award, System Development Track", organization: "Junior Philippine Computer Society (JPCS) – De La Salle Lipa Chapter", date: "October 2026", category: "Academic",
    description: "Recognized for developing an innovative capstone project that demonstrated research capabilities, technical knowledge, problem-solving, and effective system design and implementation."
  },
  {
    id: 4, image: aw4, title: "Python Essentials 1", organization: "Cisco Networking Academy", date: "April 2026", category: "Certification",
    description: "Developed foundational Python programming skills, including variables, data types, operators, conditional statements, loops, and basic coding practices for creating simple programs and solving programming problems."
  },
  {
    id: 5, image: aw6, images: [aw6, aw1_2], title: "Lifelong Learning, Problem Solving, Emotional Intelligence, Critical Thinking, and Generative AI", organization: "Accenture", date: "March 2026", category: "Certification",
    description: "Completed professional development training focused on continuous learning, analytical thinking, problem-solving, emotional intelligence, and understanding the applications of generative AI in the workplace."
  },
  {
    id: 6, image: aw5, images: [aw5, aw1_1], title: "Discovering Data and Exploring Code", organization: "Accenture", date: "February 2026", category: "Certification",
    description: "Gained foundational knowledge of data concepts and programming fundamentals, exploring how coding and data can be used to analyze information and support technology-driven solutions."
  },
  {
    id: 7, image: aw7, title: "Introduction to Modern AI", organization: "Cisco Networking Academy", date: "April 2026", category: "Certification",
    description: "Developed foundational knowledge of artificial intelligence, its underlying concepts, emerging technologies, and practical applications in different industries and real-world scenarios."
  }
];
/* cards that sit "further back": slightly blurred and dimmed, like the reference */
const FAR_CARDS = new Set([1, 4]);

/* ------------------------------------------------------------------
   Small gold icons used on the card captions
------------------------------------------------------------------- */
const TrophyIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path
      fill="currentColor"
      d="M7 3h10v2h3v2.2c0 2.3-1.6 4.2-3.8 4.7A5 5 0 0 1 13 14.9V17h3v2H8v-2h3v-2.1a5 5 0 0 1-3.2-3C5.6 11.4 4 9.5 4 7.2V5h3V3Zm-1 4v.2c0 1 .6 1.9 1.4 2.4A9 9 0 0 1 7 7H6Zm12 0h-1a9 9 0 0 1-.4 2.6c.8-.5 1.4-1.4 1.4-2.4V7Z"
    />
  </svg>
);

const StarIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path fill="currentColor" d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9L12 2.5Z" />
  </svg>
);

const iconFor = (category) => (category === "Recognition" || category === "Certification" ? <StarIcon /> : <TrophyIcon />);

/* ------------------------------------------------------------------
   Flowers: rectangles of each flower inside blue-flowers.png
------------------------------------------------------------------- */
const SHEET = { w: 736, h: 1292 };
const SPRITES = [
  [53, 61, 123, 234], /* hyacinth */
  [244, 40, 176, 293], /* hydrangea */
  [461, 29, 248, 331], /* baby's breath */
  [20, 364, 221, 314], /* blue dahlia */
  [255, 365, 201, 329], /* blueberry sprig */
  [495, 340, 116, 366], /* delphinium */
  [261, 747, 240, 334], /* pale blue bouquet */
  [510, 706, 195, 375], /* forget-me-not spray */
  [56, 1117, 134, 134] /* single blue flower */
];

const mulberry32 = (seed) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/* depth layers: small + faint = far away, big + brighter = close */
const DEPTHS = [
  /* no blur anywhere: depth comes from size + opacity only, so every flower stays crisp.
     Sizes stay at or below the artwork's native width so the image is never upscaled. */
  { key: "far", weight: 0.4, size: [44, 70], opacity: [0.24, 0.4], blur: 0 },
  { key: "mid", weight: 0.38, size: [70, 100], opacity: [0.42, 0.62], blur: 0 },
  { key: "near", weight: 0.22, size: [100, 130], opacity: [0.65, 0.88], blur: 0 }
];

/* Flowers are spread over a jittered grid so they cover top, sides, centre and bottom without clumping. */
const buildFlowers = (compact) => {
  const rand = mulberry32(2024);
  const between = (a, b) => a + rand() * (b - a);
  const sign = () => (rand() < 0.5 ? -1 : 1);
  const COLS = compact ? 4 : 5;
  const ROWS = compact ? 5 : 8;
  const skipRate = compact ? 0.28 : 0.22;
  const list = [];
  let n = 0;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (rand() < skipRate) continue; /* leave a few gaps so it never feels crowded */
      const roll = rand();
      const depth = roll < DEPTHS[0].weight ? DEPTHS[0] : roll < DEPTHS[0].weight + DEPTHS[1].weight ? DEPTHS[1] : DEPTHS[2];
      const [sx, sy, sw, sh] = SPRITES[n++ % SPRITES.length];
      /* closer flowers move more, so the layers slide past each other (parallax) */
      const speed = depth.key === "far" ? 0.5 : depth.key === "mid" ? 1 : 1.6;
      list.push({
        id: `f-${r}-${c}`,
        depth: depth.key,
        blur: depth.blur,
        ratio: sw / sh,
        bgSize: `${(SHEET.w / sw) * 100}% ${(SHEET.h / sh) * 100}%`,
        bgPos: `${(sx / (SHEET.w - sw)) * 100}% ${(sy / (SHEET.h - sh)) * 100}%`,
        x: Math.min(97, Math.max(1, ((c + between(0.1, 0.9)) / COLS) * 100)),
        y: Math.min(98, Math.max(1, ((r + between(0.1, 0.9)) / ROWS) * 100)),
        size: between(depth.size[0], depth.size[1]),
        opacity: between(depth.opacity[0], depth.opacity[1]),
        r0: between(-40, 40),
        vx: sign() * between(0.008, 0.03) * speed, /* px sideways per px scrolled */
        vy: sign() * between(0.02, 0.05) * speed, /* px vertically per px scrolled */
        rs: sign() * between(0.008, 0.025) * speed, /* degrees of rotation per px scrolled */
        zx1: sign() * between(3, 10), zy1: sign() * between(4, 12), zr1: sign() * between(1, 4),
        zx2: sign() * between(4, 12), zy2: sign() * between(3, 10), zr2: sign() * between(1, 5),
        zx3: sign() * between(2, 8), zy3: sign() * between(4, 11), zr3: sign() * between(1, 3),
        idur: between(9, 18), idel: -between(0, 18)
      });
    }
  }
  return list;
};

/* a few very faint static vertical hairlines, like the backdrop in the reference */
const buildHairs = (compact) => {
  const rand = mulberry32(31);
  const between = (a, b) => a + rand() * (b - a);
  const count = compact ? 8 : 16;
  return Array.from({ length: count }, (_, i) => ({
    id: `h-${i}`,
    x: ((i + between(0.1, 0.9)) / count) * 100,
    top: between(0, 70),
    h: between(18, 60),
    o: between(0.1, 0.32)
  }));
};

/* per-card parallax strength: + moves slower than the page, - faster */
const CARD_DEPTH = [0.07, -0.05, 0.06, -0.07, 0.08, -0.04, 0.05, -0.06, 0.07, -0.05];

/* ------------------------------------------------------------------
   Component
------------------------------------------------------------------- */
const Favorites = () => {
  const sectionRef = useRef(null);
  const progressTrackRef = useRef(null);
  const progressFillRef = useRef(null);
  const cardRefs = useRef([]);
  const lastFocus = useRef(null);
  const closeBtnRef = useRef(null);
  const [activeId, setActiveId] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [closing, setClosing] = useState(false);
  const [shown, setShown] = useState(() => new Set());
  const compactMode = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 768px), (pointer: coarse)").matches,
    []
  );

  useEffect(() => {
    const section = sectionRef.current;
    const track = progressTrackRef.current;
    const fill = progressFillRef.current;
    if (!section || !track || !fill) return undefined;

    let raf = 0;
    let sectionNear = false;
    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
      fill.style.transform = `scaleX(${progress})`;
      track.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
    };
    const schedule = () => {
      if (sectionNear && !raf) raf = requestAnimationFrame(update);
    };

    let observer;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(([entry]) => {
        sectionNear = entry.isIntersecting;
        section.classList.toggle("motion-active", sectionNear);
        if (sectionNear) {
          update();
          window.addEventListener("scroll", schedule, { passive: true });
        } else {
          window.removeEventListener("scroll", schedule);
          if (raf) cancelAnimationFrame(raf);
          raf = 0;
        }
      }, { rootMargin: "100px 0px" });
      observer.observe(section);
    } else {
      sectionNear = true;
      section.classList.add("motion-active");
      update();
      window.addEventListener("scroll", schedule, { passive: true });
    }
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer?.disconnect();
      section.classList.remove("motion-active");
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const flowers = useMemo(() => buildFlowers(compactMode), [compactMode]);
  const hairs = useMemo(() => buildHairs(compactMode), [compactMode]);
  const activeIndex = ACHIEVEMENTS.findIndex((a) => a.id === activeId);
  const active = activeIndex >= 0 ? ACHIEVEMENTS[activeIndex] : null;
  const activeImages = active ? active.images || [active.image] : [];

  /* each card fades up the first time it scrolls into view */
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      setShown(new Set(ACHIEVEMENTS.map((a) => a.id)));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        const ids = entries.filter((e) => e.isIntersecting).map((e) => Number(e.target.dataset.id));
        if (!ids.length) return;
        entries.forEach((e) => e.isIntersecting && io.unobserve(e.target));
        setShown((prev) => {
          const next = new Set(prev);
          ids.forEach((id) => next.add(id));
          return next;
        });
      },
      { threshold: 0.01, rootMargin: "320px 0px" }
    );
    cardRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  /* Scroll-linked parallax for flowers, butterflies, and the floating cards. */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse), (max-width: 768px)").matches) return undefined;

    const cards = cardRefs.current;
    const touchDevice = window.matchMedia("(pointer: coarse)").matches;
    const visibleCards = new Set();
    const cardIndexes = new Map(cards.map((card, index) => [card, index]));
    let raf = 0;
    let p = 0;
    let sectionNear = false;

    const read = () => {
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      p = Math.max(-vh, Math.min(r.height, -r.top));
      return vh;
    };

    const apply = (vh) => {
      if (touchDevice) return;
      el.style.setProperty("--p", p.toFixed(1));
      const positions = Array.from(visibleCards, (c) => {
        const i = cardIndexes.get(c);
        const par = c && c.firstElementChild;
        if (!par) return null;
        const cr = c.getBoundingClientRect();
        const d = (vh / 2 - (cr.top + cr.height / 2)) * CARD_DEPTH[i % CARD_DEPTH.length];
        return { par, d };
      }).filter(Boolean);
      positions.forEach(({ par, d }) => {
        par.style.setProperty("--py", `${Math.max(-60, Math.min(60, d)).toFixed(1)}px`);
      });
    };

    const frame = () => {
      raf = 0;
      const vh = read();
      apply(vh);
    };

    const kick = () => {
      if (!touchDevice && sectionNear && !raf) raf = requestAnimationFrame(frame);
    };

    let sectionObserver;
    let cardObserver;
    if ("IntersectionObserver" in window) {
      sectionObserver = new IntersectionObserver(([entry]) => {
        sectionNear = entry.isIntersecting;
        if (sectionNear) kick();
        else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      }, { rootMargin: "100px 0px" });
      cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) visibleCards.add(target);
          else visibleCards.delete(target);
          target.classList.toggle("motion-paused", !isIntersecting);
        });
        if (!touchDevice) kick();
      }, { rootMargin: "140px 0px" });
      sectionObserver.observe(el);
      cards.forEach((card) => {
        if (!card) return;
        card.classList.add("motion-paused");
        cardObserver.observe(card);
      });
    } else {
      sectionNear = true;
      cards.forEach((card) => {
        if (!card) return;
        visibleCards.add(card);
        card.classList.remove("motion-paused");
      });
      apply(read());
    }

    if (!touchDevice) {
      window.addEventListener("scroll", kick, { passive: true });
      window.addEventListener("resize", kick, { passive: true });
    }
    return () => {
      if (!touchDevice) {
        window.removeEventListener("scroll", kick);
        window.removeEventListener("resize", kick);
      }
      sectionObserver?.disconnect();
      cardObserver?.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const open = (item, e) => {
    lastFocus.current = e.currentTarget;
    setClosing(false);
    setActiveImageIndex(0);
    setActiveId(item.id);
  };

  const close = useCallback(() => {
    setClosing(true);
    window.setTimeout(() => {
      setActiveId(null);
      setClosing(false);
      if (lastFocus.current && lastFocus.current.focus) lastFocus.current.focus();
    }, 220);
  }, []);

  const step = useCallback((dir) => {
    setActiveImageIndex(0);
    setActiveId((id) => {
      const i = ACHIEVEMENTS.findIndex((a) => a.id === id);
      if (i < 0) return id;
      return ACHIEVEMENTS[(i + dir + ACHIEVEMENTS.length) % ACHIEVEMENTS.length].id;
    });
  }, []);

  const stepImage = useCallback((dir) => {
    setActiveImageIndex((index) => (index + dir + activeImages.length) % activeImages.length);
  }, [activeImages.length]);

  /* modal: Esc / arrows, scroll lock, initial focus */
  useEffect(() => {
    if (activeId === null) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") activeImages.length > 1 ? stepImage(1) : step(1);
      if (e.key === "ArrowLeft") activeImages.length > 1 ? stepImage(-1) : step(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    if (closeBtnRef.current) closeBtnRef.current.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeId, activeImages.length, close, step, stepImage]);

  return (
    <section className="ach-section" id="achievements" ref={sectionRef}>
      {/* BACKGROUND SCENE (always behind the panel and cards) */}
      <div className="ach-scene" aria-hidden="true">
        <div className="ach-glow ach-glow-a" />
        <div className="ach-glow ach-glow-b" />

        {hairs.map((h) => (
          <i key={h.id} className="ach-hair" style={{ "--x": `${h.x}%`, "--t": `${h.top}%`, "--h": `${h.h}%`, "--o": h.o }} />
        ))}

        {flowers.map((f) => (
          <span
            key={f.id}
            className={`ach-fl ach-fl-${f.depth}`}
            style={{
              "--x": `${f.x}%`,
              "--y": `${f.y}%`,
              "--s": `${f.size}px`,
              "--o": f.opacity,
              "--blur": `${f.blur}px`,
              "--r0": f.r0,
              "--vx": f.vx,
              "--vy": f.vy,
              "--rs": f.rs,
              "--zx1": f.zx1, "--zy1": f.zy1, "--zr1": f.zr1,
              "--zx2": f.zx2, "--zy2": f.zy2, "--zr2": f.zr2,
              "--zx3": f.zx3, "--zy3": f.zy3, "--zr3": f.zr3,
              "--idur": `${f.idur}s`, "--idel": `${f.idel}s`
            }}
          >
            <span
              className="ach-fl-img"
              style={{
                aspectRatio: f.ratio,
                backgroundImage: `url(${flowerSheet})`,
                backgroundSize: f.bgSize,
                backgroundPosition: f.bgPos
              }}
            />
          </span>
        ))}

        <GoldButterflies />
      </div>

      <div className="ach-stage" style={{ "--rows": Math.ceil(ACHIEVEMENTS.length / 2) }}>
        {/* CENTRAL PANEL (sticks between the card columns on desktop) */}
        <div className="ach-panel-wrap">
          <div className="ach-panel">
            <svg className="ach-painting-frame" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="achFrameGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b5" /><stop offset=".18" stopColor="#a66e22" /><stop offset=".34" stopColor="#f8d77d" /><stop offset=".52" stopColor="#80501a" /><stop offset=".72" stopColor="#f5d982" /><stop offset="1" stopColor="#8b5b1e" /></linearGradient>
              </defs>
              <rect x="12" y="12" width="976" height="976" rx="54" fill="none" stroke="#38240f" strokeWidth="28" />
              <rect x="20" y="20" width="960" height="960" rx="48" fill="none" stroke="url(#achFrameGold)" strokeWidth="18" />
              <rect x="39" y="39" width="922" height="922" rx="36" fill="none" stroke="#f2d17a" strokeOpacity=".82" strokeWidth="4" />
              <rect x="54" y="54" width="892" height="892" rx="30" fill="none" stroke="#704817" strokeWidth="7" />
              <g fill="none" stroke="url(#achFrameGold)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round">
                <g id="achFrameTopLeft" className="ach-frame-corner"><path d="M55 162c35-3 28-35 31-66 3-31 24-48 49-38 22 9 23 35 6 49-16 13-38 3-33-14 4-12 20-13 24-3M73 105c-22-24-19-49 1-61 21-12 42 2 38 21-3 13-19 16-25 6M59 135c-19-5-33-19-32-38 1-18 18-28 31-18 10 8 7 23-4 26M92 143c17 5 26 20 21 36-5 15-23 20-33 8-8-9-4-22 7-24" /><path d="M93 69c-9-22 0-42 17-47 17-5 31 9 25 23-4 10-18 11-22 2M61 88c-18-12-22-31-10-43 12-12 30-7 31 7 1 10-10 16-17 10" /></g>
                <g transform="translate(1000 0) scale(-1 1)"><use href="#achFrameTopLeft" className="ach-frame-corner-copy" /></g>
                <g transform="translate(0 1000) scale(1 -1)"><use href="#achFrameTopLeft" className="ach-frame-corner-copy" /></g>
                <g transform="translate(1000 1000) scale(-1 -1)"><use href="#achFrameTopLeft" className="ach-frame-corner-copy" /></g>
                <g className="ach-frame-top-flourish">
                  <path d="M408 47c23-24 38-15 51 8 12-34 31-34 41 0 14-23 29-32 52-8-9 3-19 11-27 23 24-7 43 0 56 22-25-8-43-2-61 13 4-20 1-38-13-50-13 12-17 30-12 50-18-15-36-21-61-13 14-22 32-29 56-22-8-12-18-20-27-23Z" />
                  <path d="M449 65c13 17 24 29 51 42 27-13 38-25 51-42M458 84c10 20 22 31 42 41 20-10 32-21 42-41" />
                </g>
                <g className="ach-frame-bottom-flourish">
                  <path d="M465 953c12-17 22-29 35-42 13 13 23 25 35 42M475 934c8-18 16-27 25-35 9 8 17 17 25 35" />
                </g>
              </g>
              <g fill="#f7d98a" stroke="#754b18" strokeWidth="5"><circle cx="62" cy="62" r="13" /><circle cx="938" cy="62" r="13" /><circle cx="62" cy="938" r="13" /><circle cx="938" cy="938" r="13" /><path d="m500 25 12 20-12 20-12-20z" /><path d="m500 935 12 20-12 20-12-20z" /></g>
            </svg>
            <span className="ach-eyebrow">
              <span>ACHIEVEMENTS</span>
              <em aria-hidden="true">•</em>
              <span>CERTIFICATIONS</span>
              <em aria-hidden="true">•</em>
              <span>MILESTONES</span>
            </span>
            <h2 className="ach-title">
              <span className="ach-title-main">Achievements &amp;</span>
              <span className="ach-title-script">Certifications</span>
            </h2>
            <div className="ach-divider" aria-hidden="true">
              <i />
              <b>✦</b>
              <i />
            </div>
            <p className="ach-intro">
              A showcase of my achievements, certifications, and recognitions that reflect my dedication, skills, and
              growth throughout my journey.
            </p>
            <span className="ach-hint">You can explore more below&nbsp;&nbsp;↓</span>
            <div className="ach-scroll-meter" ref={progressTrackRef} role="progressbar" aria-label="Achievements section scroll progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
              <span ref={progressFillRef} />
            </div>
          </div>
        </div>

        {/* FLOATING CARDS: left / right columns on desktop, one column on phones */}
        {ACHIEVEMENTS.map((item, i) => {
          const row = Math.floor(i / 2) + 1;
          return (
            <button
              key={item.id}
              ref={(n) => {
                cardRefs.current[i] = n;
              }}
              data-id={item.id}
              type="button"
              className={`ach-card ${i % 2 === 0 ? "is-left" : "is-right"} ${row % 2 ? "r-odd" : "r-even"}${FAR_CARDS.has(i) ? " is-far" : ""
                }${shown.has(item.id) ? " is-in" : ""}`}
              style={{ "--row": row, "--fdur": `${7 + (i % 4)}s`, "--fdel": `${-i * 1.3}s` }}
              onClick={(e) => open(item, e)}
              aria-label={`Open ${item.title}, ${item.organization}`}
            >
              <span className="ach-card-par">
                <span className="ach-card-float">
                  <span className="ach-card-frame">
                    <img src={item.image} {...getResponsiveImageProps(item.image, "(max-width: 700px) 88vw, 320px")} alt={item.title} loading="lazy" decoding="async" draggable="false" />
                    <span className="ach-card-cap">
                      <span className="ach-card-icon">{iconFor(item.category)}</span>
                      <span className="ach-card-text">
                        <span className="ach-card-title">{item.title}</span>
                        <span className="ach-card-org">{item.organization}</span>
                        <span className="ach-card-rule" aria-hidden="true" />
                      </span>
                    </span>
                  </span>
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* LIGHTBOX */}
      {active &&
        createPortal(
          <div
            className={`ach-overlay${closing ? " is-closing" : ""}`}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-labelledby="ach-modal-title"
          >
            <div className="ach-modal" onClick={(e) => e.stopPropagation()}>
              <button type="button" className="ach-modal-close" onClick={close} ref={closeBtnRef} aria-label="Close preview">
                ×
              </button>

              <div className="ach-modal-media">
                <img key={`${active.id}-${activeImageIndex}`} src={activeImages[activeImageIndex]} {...getResponsiveImageProps(activeImages[activeImageIndex], "(max-width: 700px) 92vw, 760px")} alt={active.title} loading="eager" decoding="async" />
                {activeImages.length > 1 && (
                  <>
                    <button type="button" className="ach-image-nav prev" onClick={() => stepImage(-1)} aria-label="Previous capstone image">‹</button>
                    <button type="button" className="ach-image-nav next" onClick={() => stepImage(1)} aria-label="Next capstone image">›</button>
                    <span className="ach-image-count" aria-live="polite">{activeImageIndex + 1} / {activeImages.length}</span>
                  </>
                )}
              </div>

              <div className="ach-modal-info" key={`info-${active.id}`}>
                <span className="ach-modal-cat">{active.category}</span>
                <h3 id="ach-modal-title" className="ach-modal-title">
                  {active.title}
                </h3>

                <dl className="ach-modal-facts">
                  <div>
                    <dt>Organization</dt>
                    <dd>{active.organization}</dd>
                  </div>
                  <div>
                    <dt>Date</dt>
                    <dd>{active.date}</dd>
                  </div>
                </dl>

                <p className="ach-modal-desc">{active.description}</p>

                <div className="ach-modal-nav">
                  <button type="button" onClick={() => step(-1)} aria-label="Previous achievement">
                    ‹ Prev
                  </button>
                  <span>
                    {activeIndex + 1} / {ACHIEVEMENTS.length}
                  </span>
                  <button type="button" onClick={() => step(1)} aria-label="Next achievement">
                    Next ›
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

export default Favorites;

