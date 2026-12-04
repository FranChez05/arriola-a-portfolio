import React, { useState, useEffect, useRef } from "react";

const navItems = [
  {
    id: "home",
    label: "Home",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
        <polyline points="9 22 9 12 15 12 15 22"></polyline>
      </svg>
    )
  },
  {
    id: "about",
    label: "About",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
      </svg>
    )
  },
  {
    id: "projects",
    label: "Projects",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
      </svg>
    )
  },
  {
    id: "skills",
    label: "Skills",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
      </svg>
    )
  },
  {
    id: "achievements",
    label: "Achievements",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
    )
  },
  {
    id: "contact",
    label: "Contact",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
        <polyline points="22,6 12,13 2,6"></polyline>
      </svg>
    )
  }
];

let curtainTimer;
let curtainBusy = false;

const triggerNavCurtain = (event) => {
  const curtain = document.querySelector(".nav-curtain-transition");
  const targetId = event.currentTarget.getAttribute("href")?.slice(1);
  const target = targetId ? document.getElementById(targetId) : null;
  if (!curtain || !target) return;

  event.preventDefault();
  if (targetId === "achievements") {
    window.clearTimeout(curtainTimer);
    curtain.classList.remove("is-covering", "is-opening");
    curtainBusy = false;
    window.history.pushState(null, "", `#${targetId}`);
    target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    return;
  }
  if (curtainBusy) return;

  const navigate = () => {
    const previousBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, target.getBoundingClientRect().top + window.scrollY);
    document.documentElement.style.scrollBehavior = previousBehavior;
    window.history.pushState(null, "", `#${targetId}`);
    window.dispatchEvent(new Event("scroll"));
  };

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    navigate();
    return;
  }

  curtainBusy = true;
  const touchLayout = window.matchMedia("(pointer: coarse), (max-width: 768px)").matches;
  const coverDuration = touchLayout ? 300 : 620;
  const openingDuration = touchLayout ? 360 : 720;
  window.clearTimeout(curtainTimer);
  curtain.classList.remove("is-covering", "is-opening");
  void curtain.offsetWidth;
  curtain.classList.add("is-covering");

  curtainTimer = window.setTimeout(() => {
    navigate();
    curtain.classList.remove("is-covering");
    curtain.classList.add("is-opening");
    curtainTimer = window.setTimeout(() => {
      curtain.classList.remove("is-opening");
      curtainBusy = false;
      curtainTimer = undefined;
    }, openingDuration + 40);
  }, coverDuration + 40);
};

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [navVisible, setNavVisible] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const musicAudioRef = useRef(null);
  const activeSectionRef = useRef("home");
  const navVisibleRef = useRef(false);
  const [theme, setTheme] = useState(() => {
    try {
      return window.localStorage.getItem("portfolio-theme") || "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Theme still works for this session if storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    let rafId = 0;
    const updateScrollState = () => {
      rafId = 0;
      const homeSection = document.getElementById("home");
      const nextVisible = homeSection ? homeSection.getBoundingClientRect().bottom <= 0 : window.scrollY > 16;
      if (nextVisible !== navVisibleRef.current) {
        navVisibleRef.current = nextVisible;
        setNavVisible(nextVisible);
      }

      const threshold = Math.max(160, Math.round(window.innerHeight * 0.35));
      let nextActive = "home";
      for (let i = navItems.length - 1; i >= 0; i--) {
        const section = document.getElementById(navItems[i].id);
        if (section && section.getBoundingClientRect().top <= threshold) {
          nextActive = navItems[i].id;
          break;
        }
      }
      if (nextActive !== activeSectionRef.current) {
        activeSectionRef.current = nextActive;
        setActiveSection(nextActive);
      }
    };

    const handleScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (musicAudioRef.current) musicAudioRef.current.volume = theme === "light" ? .42 : .34;
  }, [theme, musicOn]);

  const warmMusic = () => {
    const audio = musicAudioRef.current;
    if (!audio || audio.preload === "auto") return;
    audio.preload = "auto";
    audio.load();
  };

  const toggleMusic = () => {
    const audio = musicAudioRef.current;
    if (!audio) return;
    if (musicOn) {
      audio.pause();
      audio.currentTime = 0;
      setMusicOn(false);
      return;
    }
    audio.volume = theme === "light" ? .42 : .34;
    setMusicOn(true);
    audio.play().catch(() => setMusicOn(false));
  };

  return (
    <>
      {/* Centered Top Floating Glass Pill Navbar */}
      <header className={"top-floating-pill-nav " + (navVisible ? "nav-visible" : "")} aria-label="Main Navigation" aria-hidden={!navVisible}>
        <nav className="pill-nav-container">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={triggerNavCurtain}
              className={`pill-nav-item ${activeSection === item.id ? "active" : ""}`}
            >
              <span className="pill-nav-icon">{item.icon}</span>
              <span className="pill-nav-label">{item.label}</span>
            </a>
          ))}
        </nav>
      </header>

      {/* Mobile Glassmorphism Bottom Dock Navbar */}
      <nav className={"mobile-bottom-dock " + (navVisible ? "nav-visible" : "")} aria-label="Mobile Navigation Dock" aria-hidden={!navVisible}>
        <div className="dock-container">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={triggerNavCurtain}
              className={`dock-item ${activeSection === item.id ? "active" : ""}`}
            >
              <span className="dock-icon">{item.icon}</span>
              <span className="dock-label">{item.label}</span>
              {activeSection === item.id && <span className="active-dot"></span>}
            </a>
          ))}
        </div>
      </nav>

      <button
        type="button"
        className="site-theme-toggle"
        onClick={() => setTheme((current) => current === "dark" ? "light" : "dark")}
        aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        aria-pressed={theme === "dark"}
        title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      >
        {theme === "dark" ? (
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 15.2A8.5 8.5 0 0 1 8.8 3.5 8.7 8.7 0 1 0 20.5 15.2Z" /><path d="M16 3v4m-2-2h4" /></svg>
        )}
        <span className="sr-only">{theme === "dark" ? "Light mode" : "Dark mode"}</span>
      </button>

      <button
        type="button"
        className={`site-music-toggle${musicOn ? " is-playing" : ""}`}
        onClick={toggleMusic}
        onPointerEnter={warmMusic}
        onPointerDown={warmMusic}
        onFocus={warmMusic}
        aria-label={musicOn ? "Turn Boccherini Minuet off" : "Play Boccherini Minuet"}
        aria-pressed={musicOn}
        title={`${musicOn ? "Pause" : "Play"} Boccherini's Minuetto · ${theme} theme`}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
          {!musicOn && <path d="M3 3l18 18" />}
          {musicOn && <path d="M3 7c1.1 1 1.1 2 0 3m2-5c2.1 2 2.1 5 0 7" />}
        </svg>
        <span className="sr-only">{musicOn ? "Boccherini Minuetto playing" : "Boccherini Minuetto paused"}</span>
      </button>
      <audio
        ref={musicAudioRef}
        loop
        preload="none"
        onEnded={() => setMusicOn(false)}
        aria-label="Luigi Boccherini, String Quintet in E Major, Op. 11, No. 5: III. Minuetto"
      >
        <source
          src="https://upload.wikimedia.org/wikipedia/commons/b/bc/Boccerini_Op11_n%C2%B05_G275_Satz3_Minuett.ogg"
          type="audio/ogg"
        />
      </audio>
    </>
  );
};

export default Navbar;
