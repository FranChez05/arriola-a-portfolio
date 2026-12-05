import React, { useState, useEffect, useRef } from "react";

// Square (1:1) portrait. Swap for any photo you like: the frame tilts toward the cursor.
import me1 from "../img/id.webp";
import GoldButterflies from "./GoldButterflies";
import GoldGlitterBackdrop from "./GoldGlitterBackdrop";
import SectionCorners from "./SectionCorners";
import { getResponsiveImageProps } from "../imageAssets";
import initSectionAnimations from "./scrollAnimations";

/* ------------------------------------------------------------------
   EDIT YOUR DETAILS HERE (everything in [brackets] is a placeholder)
------------------------------------------------------------------- */
const ABOUT = {
  name: "CHESCA",
  role: "IT Student",
  bio: "Fourth-year BS Information Technology student eager to gain hands-on industry experience and develop technical skills across different areas of IT. Interested in exploring new technologies and applying academic knowledge to real-world projects while continuously learning and improving.",
  contact: [
    { type: "phone", label: "09927400293", href: "tel:09927400293" },
    { type: "mail", label: "arriolaanafranczesca@gmail.com", href: "https://mail.google.com/mail/?view=cm&fs=1&to=arriolaanafranczesca%40gmail.com", external: true },
    { type: "linkedin", label: "LinkedIn Profile", href: "https://www.linkedin.com/in/ana-franczesca-arriola-053733408", external: true }
  ],
  education: {
    school: "DE LA SALLE LIPA",
    location: "Lipa City, Batangas, Philippines",
    degree: { title: "BS Information Technology", year: "2023–Present" },
    points: [
      { title: "Dean’s List Awardee", year: "2023–2024", detail: "GPA: 3.26/4.0" },
      { title: "Dean’s List Awardee", year: "2024–2025", detail: "GPA: 3.55/4.0" }
    ]
  },
  achievements: [
    { title: "COMELEC Officer", year: "2026–2027" },
    { title: "Top 5 Finalist (3rd Place), Best Capstone Project Award – System Development Track, IT Colloquium", year: "2026–2027" }
  ],
  achievementsHref: "#achievements",
  areas: [
    { icon: "web", label: "Web Development" },
    { icon: "design", label: "UI/UX Design" },
    { icon: "qa", label: "Quality Assurance (QA)" },
    { icon: "it", label: "IT Support" },
    { icon: "system", label: "Systems Analysis" },
    { icon: "project", label: "Project Management" }
  ],
  approach: "Throughout my school projects, I’ve learned that developing a system is not just about making the code work. It’s also about understanding the problem, figuring out what users need, and finding ways to make the system easier to use. I’ve had experiences working with different technologies, building web applications, designing interfaces, and testing features to make sure they work as expected. There were times when I encountered errors or features that didn’t work as planned, but those experiences taught me to be patient, explore different solutions, and learn from my mistakes. I enjoy the process of building something from scratch, learning along the way, and seeing how an idea turns into a working product. I know I still have a lot to learn, and I’m always open to new experiences that will help me grow both personally and professionally.",
  skills: ["React.js", "JavaScript", "TypeScript", "Python", "Node.js", "Flask", "FastAPI", "PostgreSQL", "Git & GitHub", "Problem Solving"]
};

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

const AreaIcon = ({ type }) => {
  const c = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  if (type === "web") return (<svg {...c}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>);
  if (type === "front") return (<svg {...c}><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14" /></svg>);
  if (type === "design") return (<svg {...c}><path d="M4 20l1-4L16 5a2.1 2.1 0 0 1 3 3L8 19l-4 1zM14 7l3 3" /></svg>);
  if (type === "qa") return (<svg {...c}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></svg>);
  if (type === "system") return (<svg {...c}><rect x="9" y="3" width="6" height="5" rx="1" /><rect x="2" y="16" width="7" height="5" rx="1" /><rect x="15" y="16" width="7" height="5" rx="1" /><path d="M12 8v4M5.5 16v-4h13v4" /></svg>);
  if (type === "project") return (<svg {...c}><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4.5V3h6v1.5M8.5 10h7m-7 4h7m-7 4h4" /></svg>);
  return (<svg {...c}><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="14" width="4" height="6" rx="1.5" /><rect x="17" y="14" width="4" height="6" rx="1.5" /><path d="M19 20a4 4 0 0 1-4 2h-2" /></svg>);
};

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const Icon = ({ type }) => {
  const common = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  if (type === "phone") return (<svg {...common}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>);
  if (type === "mail") return (<svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>);
  if (type === "handle") return (<svg {...common}><circle cx="12" cy="12" r="4" /><path d="M16 12v1.5a2.5 2.5 0 0 0 5 0V12a9 9 0 1 0-3.5 7.1" /></svg>);
  if (type === "linkedin") return (<svg {...common}><path d="M5 3.5A1.5 1.5 0 1 1 5 6.5a1.5 1.5 0 0 1 0-3ZM3.8 9h2.4v11H3.8zm5 0h2.3v1.5h.1a3.5 3.5 0 0 1 3.2-1.8c3.4 0 4 2.2 4 5V20H16v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V20H8.8z" /></svg>);
  return (<svg {...common}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>);
};

/* ------------------------------------------------------------------
   1:1 portrait: only the frame (container) moves with the cursor.
   The photo inside stays still.
------------------------------------------------------------------- */
const FollowingPortrait = ({ photo, name, role }) => {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    if (
      (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) ||
      (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) ||
      window.innerWidth <= 768
    ) return undefined;

    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let raf = 0;
    let onScreen = true;

    const tick = () => {
      cur.x += (target.x - cur.x) * 0.12;
      cur.y += (target.y - cur.y) * 0.12;
      root.style.setProperty("--nx", cur.x.toFixed(4));
      root.style.setProperty("--ny", cur.y.toFixed(4));
      const moving = Math.abs(target.x - cur.x) > 0.001 || Math.abs(target.y - cur.y) > 0.001;
      raf = moving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      if (!onScreen || e.pointerType !== "mouse") return;
      const r = root.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      target.x = clamp((e.clientX - cx) / (window.innerWidth * 0.5), -1, 1);
      target.y = clamp((e.clientY - cy) / (window.innerHeight * 0.5), -1, 1);
      wake();
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      wake();
    };

    let io;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
      });
      io.observe(root);
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      if (io) io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="cv-portrait" ref={rootRef} style={{ "--nx": 0, "--ny": 0 }}>
      <div className="cv-portrait-frame">
        <div className="cv-portrait-window">
          <img className="cv-portrait-img" src={photo} {...getResponsiveImageProps(photo, "(max-width: 600px) 84vw, 360px")} alt={`${name} portrait`} loading="lazy" decoding="async" draggable="false" />
        </div>
      </div>
      <p className="cv-caption">
        <strong>{name}</strong> &middot; {role}
      </p>
    </div>
  );
};

const CVCard = ({ title, d = 0, className = "", children }) => (
  <div className={`cv-card cv-reveal ${className}`} style={{ "--d": d }}>
    <h3 className="cv-card-title">{title}</h3>
    {children}
  </div>
);

const Gallery = () => {
  const [visible, setVisible] = useState(false);
  const [tab, setTab] = useState("edu");
  const sectionRef = useRef(null);

  const goToSkills = (event) => {
    const skillsSection = document.getElementById("skills");
    if (!skillsSection) return;
    event.preventDefault();
    skillsSection.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // come-in / come-out animation for all sections
  useEffect(() => initSectionAnimations(), []);

  // entrance transitions when the section scrolls into view
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: "320px 0px" }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const educationCard = section.querySelector(".cv-edu-card");
    const contactCard = section.querySelector(".cv-contact");
    const middleColumn = section.querySelector(".cv-col-mid");
    if (!educationCard || !contactCard || !middleColumn) return undefined;

    const syncStackHeight = () => {
      if (window.innerWidth <= 1100) {
        section.style.removeProperty("--about-stack-height");
        return;
      }
      const cardGap = Number.parseFloat(window.getComputedStyle(middleColumn).rowGap) || 0;
      // offsetHeight ignores scale animations, so the measurement stays exact
      const stackHeight = educationCard.offsetHeight + contactCard.offsetHeight + cardGap;
      section.style.setProperty("--about-stack-height", `${Math.ceil(stackHeight)}px`);
    };

    syncStackHeight();
    const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncStackHeight) : null;
    resizeObserver?.observe(educationCard);
    resizeObserver?.observe(contactCard);
    window.addEventListener("resize", syncStackHeight, { passive: true });
    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", syncStackHeight);
    };
  }, []);
  return (
    <section ref={sectionRef} className={"container about-cv" + (visible ? " is-visible" : "")} id="about">

      <GoldButterflies />
      <GoldGlitterBackdrop />
      <SectionCorners />
      <div className="section-title-wrapper">
        <span className="section-subtitle">GET TO KNOW ME</span>
        <h2 className="section-header">ABOUT ME</h2>
      </div>

      <div className="cv-grid">
        {/* LEFT: greeting, 1:1 portrait, bio */}
        <div className="cv-col cv-col-left">
          <h3 className="cv-hello cv-reveal" style={{ "--d": 0 }}>
            <span>HI,</span> I&apos;M {ABOUT.name}
          </h3>

          <div className="cv-reveal cv-portrait-slot" style={{ "--d": 1 }}>
            <FollowingPortrait photo={me1} name={ABOUT.name} role={ABOUT.role} />
          </div>

          <p className="cv-bio cv-reveal" style={{ "--d": 2 }}>
            {ABOUT.bio}
          </p>
          <a className="cv-link-btn cv-resume-download" href="/Resume_Arriola_A.pdf" download="Resume_Arriola_A.pdf">
            Download my resume
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 17v3h14v-3" />
            </svg>
          </a>
        </div>

        {/* MIDDLE: education & achievements (switch) + contact */}
        <div className="cv-col cv-col-mid">
          <CVCard title="EDUCATION & ACHIEVEMENTS" d={1} className="cv-edu-card">
            <div className="cv-switch" role="tablist" aria-label="Education or achievements">
              <button
                type="button"
                role="tab"
                aria-selected={tab === "edu"}
                className={"cv-switch-btn" + (tab === "edu" ? " active" : "")}
                onClick={() => setTab("edu")}
              >
                Education
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === "ach"}
                className={"cv-switch-btn" + (tab === "ach" ? " active" : "")}
                onClick={() => setTab("ach")}
              >
                Achievements
              </button>
            </div>

            <div className="cv-panels">
              <div className={"cv-panel" + (tab === "edu" ? " show" : "")} aria-hidden={tab !== "edu"}>
                <p className="cv-school">{ABOUT.education.school}</p>
                <p className="cv-location">{ABOUT.education.location}</p>
                <ul className="cv-bullets cv-ach-list">
                  <li>
                    <span>{ABOUT.education.degree.title}</span>
                    <em>{ABOUT.education.degree.year}</em>
                  </li>
                  {ABOUT.education.points.map((p) => (
                    <li key={p.year}>
                      <span className="cv-edu-award">
                        <span>{p.title}</span>
                        <small>{p.detail}</small>
                      </span>
                      <em>{p.year}</em>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={"cv-panel" + (tab === "ach" ? " show" : "")} aria-hidden={tab !== "ach"}>
                <ul className="cv-bullets cv-ach-list">
                  {ABOUT.achievements.map((a) => (
                    <li key={a.title}>
                      <span>{a.title}</span>
                      <em>{a.year}</em>
                    </li>
                  ))}
                </ul>
                <a className="cv-link-btn cv-achievements-link" href={ABOUT.achievementsHref}>
                  View all achievements <Arrow />
                </a>
              </div>
            </div>
          </CVCard>

          <CVCard title="CONTACT" d={2} className="cv-contact">
            <ul className="cv-contact-list">
              {ABOUT.contact.map((c) => (
                <li key={c.type}>
                  <span className="cv-contact-icon">
                    <Icon type={c.type} />
                  </span>
                  {c.href ? (
                    <a className="cv-contact-link" href={c.href} target={c.external ? "_blank" : undefined} rel={c.external ? "noopener noreferrer" : undefined}>
                      {c.label}
                    </a>
                  ) : c.label}
                </li>
              ))}
            </ul>
          </CVCard>
        </div>

        {/* APPROACH: how I work, step by step */}
        <div className="cv-col cv-col-approach">
          <CVCard title="MY APPROACH" d={2} className="cv-approach-card">
            <p className="cv-approach-copy">{ABOUT.approach}</p>
          </CVCard>
        </div>

        {/* RIGHT: skills + button to the Skills section */}
        <div className="cv-col cv-col-right">
          <CVCard title="SKILLS" d={2} className="cv-skills-card">
            <ul className="cv-areas">
              {ABOUT.areas.map((a) => (
                <li key={a.label}>
                  <span className="cv-area-icon">
                    <AreaIcon type={a.icon} />
                  </span>
                  {a.label}
                </li>
              ))}
            </ul>

            <div className="cv-tags">
              {ABOUT.skills.map((s) => (
                <span className="cv-tag" key={s}>
                  {s}
                </span>
              ))}
            </div>

            <a className="cv-link-btn" href="#skills" onClick={goToSkills}>
              Explore all skills <Arrow />
            </a>
          </CVCard>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
