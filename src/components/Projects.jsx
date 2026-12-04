import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
// Same paintings used in the hero (p1, p2, p5, p6) — adjust the extension if yours differ
import p1 from "../img/1p.webp";
import p2 from "../img/2p.webp";
import p5 from "../img/5p.webp";
import p6 from "../img/6p.webp";
import ts1 from "../img/ts1.webp";
import ts2 from "../img/ts2.webp";
import ts3 from "../img/ts3.webp";
import ts4 from "../img/ts4.webp";
import ts5 from "../img/ts5.webp";
import ts6 from "../img/ts6.webp";
import ts7 from "../img/ts7.webp";
import ts8 from "../img/ts8.webp";
import ts9 from "../img/ts9.webp";
import is1 from "../img/is1.webp";
import is2 from "../img/is2.webp";
import is3 from "../img/is3.webp";
import is4 from "../img/is4.webp";
import is5 from "../img/is5.webp";
import is6 from "../img/is6.webp";
import is7 from "../img/is7.webp";
import is8 from "../img/is8.webp";
import is9 from "../img/is9.webp";
import is10 from "../img/is10.webp";
import is11 from "../img/is11.webp";
import is12 from "../img/is12.webp";
import is13 from "../img/is13.webp";
import is14 from "../img/is14.webp";
import is15 from "../img/is15.webp";
import is16 from "../img/is16.webp";
import is17 from "../img/is17.webp";
import is18 from "../img/is18.webp";
import is19 from "../img/is19.webp";
import bm1 from "../img/bm1.webp";
import bm2 from "../img/bm2.webp";
import bm3 from "../img/bm3.webp";
import bm4 from "../img/bm4.webp";
import bm5 from "../img/bm5.webp";
import bm6 from "../img/bm6.webp";
import pe1 from "../img/pe1.webp";
import pe2 from "../img/pe2.webp";
import pe3 from "../img/pe3.webp";
import pe4 from "../img/pe4.webp";
import pe5 from "../img/pe5.webp";
import pe6 from "../img/pe6.webp";
import pe7 from "../img/pe7.webp";
import pe8 from "../img/pe8.webp";
import pe9 from "../img/pe9.webp";
import { getResponsiveImageProps } from "../imageAssets";

/* Your hero paintings already come with gold frames, so they are shown as-is.
   If a painting is a bare picture with NO frame, set this to true to wrap it in a CSS gold frame. */
const ADD_GOLD_FRAME = false;

const AUTO_MS = 5200; // autoplay: next painting every 5.2s (pauses on hover / drag / case study)
const SWIPE_PX = 70; // drag distance that counts as a swipe

const projectsData = [
  {
    id: 1,
    painting: p1,
    title: "CSJ Pet Grooming Services: Booking System",
    category: "Pet Grooming Booking System",
    role: "UI/UX Designer, Frontend Developer & QA Tester",
    type: "Web-Based Booking System",
    description:
      "A pet grooming services website where pet owners can explore grooming options and arrange appointments.",
    tags: ["React.js", "JavaScript", "CSS", "PostgreSQL"],
    liveUrl: "#",
    githubUrl: "#",
    gallery: [pe1, pe2, pe3, pe4, pe5, pe6, pe7, pe8, pe9],
    overview:
      "CSJ Pet Grooming Services: Booking System is a web-based booking platform designed for a mobile pet grooming business. It provides a centralized platform where pet owners can explore grooming services, view pricing, manage their pet information, and schedule grooming appointments through an organized and convenient online booking process.",
    problem:
      "CSJ Pet Grooming Services relies on manual booking methods, such as phone calls and social media messages, which can lead to delayed responses, scheduling conflicts, lost records, and miscommunication. Customers may also find it inconvenient to inquire about available schedules, grooming services, and prices. These challenges make the appointment process less convenient and harder to organize.",
    users:
      "The system is designed for pet owners who own cats or dogs and need convenient access to mobile pet grooming services. It caters to customers who want to explore grooming options, compare prices, provide their pets' information, and schedule appointments online.",
    goals: [
      "Provide a centralized platform for browsing grooming services, styles, and pricing.",
      "Allow pet owners to enter and manage their pets' information.",
      "Simplify appointment scheduling through a step-by-step booking process.",
      "Improve the overall booking experience through accessible navigation and user-friendly interfaces.",
    ],
    process: [
      {
        title: "Planning & objectives",
        text: "The project started by identifying the challenges customers experience when booking grooming services through phone calls and social media messages. The team established the project objectives, identified the target users, and determined the features needed to make booking more convenient and organized.",
      },
      {
        title: "User flow & design",
        text: "The system was designed around the customer experience, with sections for Home, Reviews, Contacts, About, and Login. The booking process was divided into four steps: Pet Information, Personal Information, Schedule, and Confirmation. A customer dashboard was also designed to display upcoming appointments, booking history, recent activities, and loyalty rewards.",
      },
      {
        title: "Development & implementation",
        text: "React.js and JavaScript were used to build the website interface and handle interactions, while CSS was used for styling and layout. PostgreSQL was included in the technology stack for relational database management. Key features included the homepage, service catalog, grooming style gallery, pricing section, user authentication interfaces, booking process, and customer dashboard.",
      },
      {
        title: "Testing & usability",
        text: "Testing focused on the functionality of the website's features, including navigation, buttons, booking steps, and other interactive elements. Each function was checked to ensure that it worked as intended and provided a smooth customer experience. Testing helped identify issues and improve the system's overall functionality.",
      },
    ],
    solution: [
      "Grooming service listings",
      "Appointment booking",
      "Customer reviews",
      "Pet care service information",
    ],
    learned:
      "Developing the CSJ Pet Grooming Services Booking System taught me how to turn an idea into a structured website. I experienced the process of organizing different pages, designing the booking flow, and making sure each feature was properly arranged. I also learned that even small design decisions can affect how users navigate and interact with a website. One of my biggest takeaways from this project is learning to look beyond the design itself and think about how each part of the system works together to provide a smooth and convenient booking experience.",
  },
  {
    id: 2,
    painting: p2,
    title: "iskoMats: Smart Scholarship Matching and Application Management System",
    category: "Scholarship Matching & Application Management",
    role: "System Analyst, UI/UX Designer, Frontend Developer & QA Tester",
    type: "Web-Based Scholarship Matching and Application Management System",
    description:
      "A centralized scholarship platform for students in Lipa City to discover eligible opportunities, submit requirements, and track applications, with tools that help administrators review and organize applications.",
    tags: ["React.js", "Vite", "Tailwind CSS", "Python", "Flask", "FastAPI", "Supabase PostgreSQL", "Supabase Storage", "Google Cloud Vision API", "Render", "Surge.sh"],
    liveUrl: "#",
    githubUrl: "#",
    gallery: [is1, is2, is3, is4, is5, is6, is7, is8, is9, is10, is11, is12, is13, is14, is15, is16, is17, is18, is19],
    overview:
      "iskoMats is a web-based scholarship matching and application management system designed to make scholarship applications more accessible and organized. It provides a centralized platform where students can explore scholarship opportunities, check their eligibility, submit requirements, and track applications, while administrators can manage and evaluate applications.",
    problem:
      "Many scholarship institutions still rely on manual processes, leading to delays, disorganized records, and difficulties in matching students with suitable programs. Students struggle to find scholarship information and submit requirements, while administrators face challenges in managing applications and verifying documents. These issues increase the risk of errors and affect the efficiency and transparency of scholarship evaluation.",
    users:
      "The system is designed for college students seeking scholarship opportunities and financial assistance, as well as scholarship administrators responsible for managing programs, reviewing requirements, evaluating applicants, and maintaining application records.",
    goals: [
      "Centralize scholarship information and match students to programs using predefined eligibility requirements",
      "Let students submit application requirements online and track progress and notifications",
      "Give administrators organized application records, evaluation tools, and reporting features",
      "Support document review with OCR-assisted extraction and applicant identity consistency checks",
    ],
    process: [
      {
        title: "Planning & objectives",
        text: "The project started by identifying problems in traditional scholarship processes and gathering requirements from relevant scholarship programs. The team established the system objectives, identified target users, and followed the Waterfall development model.",
      },
      {
        title: "User flow & design",
        text: "The system was designed around two interfaces: the Student Portal and Admin Dashboard. The student interface focuses on scholarship discovery, applications, and tracking, while the administrator interface supports application review, program management, and reporting.",
      },
      {
        title: "Development & implementation",
        text: "The system was developed using React.js, Vite, and Tailwind CSS for the frontend, with Python, Flask, and FastAPI for backend services. PostgreSQL through Supabase handled database management, while Supabase Storage was used for file storage. Additional technologies supported OCR, identity verification assistance, authentication, AI features, and notifications. Render and Surge.sh were used for deployment.",
      },
      {
        title: "Testing & usability",
        text: "The system underwent functional, usability, performance, eligibility validation, and User Acceptance Testing to evaluate its features, ease of use, and overall performance. The testing process helped assess whether the system met its intended requirements and identify areas for improvement.",
      },
    ],
    solution: [
      "Centralized scholarship discovery and eligibility matching",
      "Online applications, document uploads, and status tracking",
      "Administrator program, applicant, and reporting tools",
      "OCR-assisted document extraction and identity consistency support",
      "Notifications and scholarship inquiry chatbot",
    ],
    learned:
      "Working on iskoMats gave me hands-on experience in being part of an actual software development project, from planning and designing the interface to developing features and testing the system. As a System Analyst, I learned how to understand user needs and translate requirements into system functions. Through UI/UX design and frontend development, I gained experience creating interfaces that are organized and easy to navigate. I also encountered challenges, especially when integrating different technologies, fixing errors, and ensuring that the features worked as expected. As a QA Tester, I learned the importance of checking each function, identifying issues, and improving the system based on testing results. One of my biggest takeaways from this experience is that developing a successful system requires more than just technical skills; it also involves understanding users, solving problems, working with a team, communicating effectively, and being adaptable throughout the development process.",
  },
  {
    id: 3,
    painting: p5,
    title: "Tsong-Mex Taqueria - An Ordering System",
    category: "Restaurant Ordering System",
    role: "Systems Analyst, UI/UX Designer & Frontend Developer",
    type: "Web-Based Food Ordering System",
    description:
      "A locally hosted food ordering system with a digital menu, meal customization, dine-in or pickup ordering, checkout, receipts, and role-based tools for restaurant staff.",
    tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    liveUrl: "#",
    githubUrl: "#",
    gallery: [ts1, ts2, ts3, ts4, ts5, ts6, ts7, ts8, ts9],
    overview:
      "Tsong-Mex Taqueria is a food ordering system designed to simplify restaurant transactions. It allows customers to browse the digital menu, customize meals, and choose dine-in or pickup. It also helps employees manage orders, payments, and restaurant operations.",
    problem:
      "The manual ordering process can lead to incorrect orders, miscommunication, and delays, especially during busy hours. Managing multiple orders and paper-based records also makes tracking transactions difficult. The restaurant needs a centralized system to improve order accuracy and efficiency.",
    users:
      "The system serves four user groups: customers, administrators, cashiers, and kitchen staff. Customers place and customize orders, administrators manage the system and records, cashiers confirm payments, and kitchen staff monitor and prepare paid orders.",
    goals: [
      "Develop an efficient ordering system with a digital menu, meal customization, shopping cart, checkout, and receipt generation",
      "Provide role-based access and order monitoring",
      "Maintain organized digital transaction records",
      "Keep transaction records organized digitally",
    ],
    process: [
      {
        title: "Planning & objectives",
        text: "The team identified restaurant workflow problems, gathered requirements, and set the project scope, timeline, and responsibilities. Waterfall methodology organized the work into sequential development phases.",
      },
      {
        title: "User flow & design",
        text: "The customer flow covers menu browsing, meal customization, cart management, dine-in or pickup selection, and order confirmation. Separate interfaces were designed around the responsibilities of administrators, cashiers, and kitchen staff.",
      },
      {
        title: "Development & implementation",
        text: "HTML, CSS, and JavaScript power the frontend, PHP handles server-side processing, and MySQL manages data. XAMPP provides the local environment. Features include menu browsing, ordering, checkout, staff login, order monitoring, and receipt generation.",
      },
      {
        title: "Testing & usability",
        text: "Unit, integration, system, and User Acceptance Testing evaluated functionality and usability. Interface reviews and feedback helped identify areas for improvement.",
      },
    ],
    solution: [
      "Digital menu and customizable orders",
      "Cart, checkout, and receipt generation",
      "Dine-in and pickup ordering",
      "Role-based administrator, cashier, and kitchen interfaces",
      "Payment confirmation and kitchen order monitoring",
      "Organized digital transaction records",
    ],
    learned:
      "Developing Tsong-Mex Taqueria: An Ordering System helped me understand how information systems are planned, designed, and developed to address actual business problems. Throughout the project, I gained experience in understanding user requirements, designing system workflows, understanding database structures, and identifying the relationship between frontend and backend development. I also learned the importance of designing interfaces based on the needs of different users, implementing role-based access, and considering system reliability, usability, and security throughout the development process. One of my biggest takeaways was that developing a system is not only about making its features work but also about understanding the users, identifying their difficulties, and creating a solution that makes their tasks easier and more efficient.",
  },
  {
    id: 4,
    painting: p6,
    title: "BAMICOURT: Badminton Court Booking System",
    category: "Badminton Court Booking System",
    role: "Full-Stack Developer",
    type: "Web-Based Booking System",
    description:
      "A web-based badminton court booking system for user authentication, court discovery, reservation management, and booking status tracking, with a Gemini AI policy assistant.",
    tags: ["React.js", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Zod", "Google Gemini API"],
    liveUrl: "#",
    githubUrl: "#",
    gallery: [bm1, bm2, bm3, bm4, bm5, bm6],
    overview:
      "BAMICOURT is a badminton court booking system designed to simplify court reservations. It allows players to browse available courts, check schedules, submit booking requests, and track their reservation statuses. It provides a centralized platform for organizing court information and managing reservations.",
    problem:
      "Players may experience difficulties finding available courts, securing preferred schedules, and receiving timely booking confirmations. These processes can also result in scheduling conflicts and difficulties keeping track of reservations. Such challenges make the booking experience less convenient and efficient for players.",
    users:
      "The system is designed for badminton players, including casual and regular athletes, who want to browse available courts, check schedules, submit booking requests, and monitor their reservation statuses. It provides an easier way to manage court reservations without relying on traditional manual booking methods.",
    goals: [
      "Provide an accessible online platform where players can browse badminton courts and check available schedules.",
      "Simplify the reservation process through an organized booking system with guided steps.",
      "Minimize scheduling conflicts through date-based court availability checking.",
      "Allow players to track their booking requests and receive clear reservation status updates.",
    ],
    process: [
      {
        title: "Planning & objectives",
        text: "The project started by identifying common problems in badminton court reservations, defining system requirements, and establishing the main components, including users, courts, and bookings, along with booking statuses and required functionalities.",
      },
      {
        title: "User flow & design",
        text: "The player journey covers account registration, login, court browsing, schedule selection, booking confirmation, and reservation tracking. The interface follows a sporty badminton-inspired design with responsive layouts, deep blue and emerald green colors, and dark mode support.",
      },
      {
        title: "Development & implementation",
        text: "React.js, TypeScript, and Tailwind CSS were used for frontend development, while Node.js and Express.js handled backend operations. MongoDB and Mongoose managed user, court, and booking records. JWT authentication secured user sessions and protected application routes. The system also integrated the Google Gemini API to provide AI-assisted evaluations and recommendations through the AI Review Assistant.",
      },
      {
        title: "Testing & usability",
        text: "Postman was used to test backend API endpoints and verify request and response handling, while Vitest and React Testing Library were used to test frontend components, form validation, and custom hooks. Zod schemas helped ensure that user inputs followed the required validation rules. The system's functions were also manually tested to check whether each feature worked as expected.",
      },
    ],
    solution: [
      "User authentication",
      "Court discovery and reservations",
      "Booking status tracking",
      "Gemini AI policy assistant",
    ],
    learned:
      "Developing BAMICOURT gave me a better understanding of how full-stack web applications are planned, designed, and developed. Throughout the project, I gained experience working with React.js and TypeScript, understanding how frontend components communicate with backend APIs, and managing data using MongoDB and Mongoose. Through the development process, I became more familiar with connecting different technologies, organizing application features, and making sure that the system works as intended. I also realized the importance of testing, input validation, and usability improvements in making a system reliable and easier to use. One of my biggest takeaways was that developing a functional system involves more than simply implementing features. It requires combining technical knowledge, thoughtful design, problem-solving, and an understanding of user needs to create an application where every part works together smoothly and efficiently.",
  },
];

const Section = ({ num, label, children }) => (
  <section className="cs-section">
    <h4 className="cs-section-title">
      <span className="cs-num">{num}</span>
      {label}
    </h4>
    {children}
  </section>
);

const Painting = ({ src, alt, className = "", loading = "eager" }) =>
  ADD_GOLD_FRAME ? (
    <span className="gal-frame">
      <img src={src} {...getResponsiveImageProps(src, "(max-width: 700px) 92vw, (max-width: 1100px) 72vw, 820px")} alt={alt} className={`gal-img ${className}`} loading={loading} decoding="async" draggable="false" />
    </span>
  ) : (
    <img src={src} {...getResponsiveImageProps(src, "(max-width: 700px) 92vw, (max-width: 1100px) 72vw, 820px")} alt={alt} className={`gal-img gal-img-bare ${className}`} loading={loading} decoding="async" draggable="false" />
  );

const mod = (n, m) => ((n % m) + m) % m;
const SLOTS_DESKTOP = [-2, -1, 0, 1, 2];
const SLOTS_MOBILE = [-1, 0, 1];

const Projects = () => {
  const total = projectsData.length;
  const stageRef = useRef(null);
  const slots = typeof window !== "undefined" && window.matchMedia("(max-width: 768px), (pointer: coarse)").matches
    ? SLOTS_MOBILE
    : SLOTS_DESKTOP;

  // `pos` is an ever-growing counter: the strip glides one slot per step, forever, in either direction
  const [pos, setPos] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [hover, setHover] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [reduced] = useState(
    () => typeof window !== "undefined" && !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [openProject, setOpenProject] = useState(null);
  const [sectionVisible, setSectionVisible] = useState(false);
  const [lb, setLb] = useState(null); // gallery lightbox: index of the picture shown large
  const lbRef = useRef(null);
  lbRef.current = lb;

  const gesture = useRef({ active: false, startX: 0, dx: 0, moved: false, off: NaN });

  const activeIndex = mod(pos, total);
  const active = projectsData[activeIndex];
  const shots = openProject ? (openProject.gallery && openProject.gallery.length ? openProject.gallery : [openProject.painting]) : [];
  const lbStep = (d) => setLb((i) => (i + d + shots.length) % shots.length);
  useEffect(() => {
    if (lb === null) return undefined;
    const onKey = (e) => {
      if (e.key === "ArrowRight") lbStep(1);
      if (e.key === "ArrowLeft") lbStep(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lb, shots.length]);
  const paused = hover || isDragging || !!openProject || tabHidden || reduced || !sectionVisible;

  useEffect(() => {
    const section = document.getElementById("projects");
    if (!section || !("IntersectionObserver" in window)) {
      setSectionVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => setSectionVisible(entry.isIntersecting), { rootMargin: "120px" });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  /* ---------- navigation ---------- */
  const step = (d) => setPos((p) => p + d);

  const goTo = (idx) => {
    let d = mod(idx - activeIndex, total);
    if (d > total / 2) d -= total;
    if (d !== 0) setPos((p) => p + d);
  };

  const navigateProject = (direction) => {
    const currentIndex = projectsData.findIndex((project) => project.id === openProject?.id);
    setLb(null);
    setOpenProject(projectsData[mod(currentIndex + direction, total)]);
  };

  const openCase = (project) => {
    setOpenProject(project);
  };

  /* ---------- autoplay (like a game menu that keeps cycling) ---------- */
  useEffect(() => {
    if (paused) return undefined;
    const t = setTimeout(() => setPos((p) => p + 1), AUTO_MS);
    return () => clearTimeout(t);
  }, [pos, paused]);

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  /* ---------- drag / swipe the whole strip ---------- */
  const setStageDragX = (dx) => {
    if (stageRef.current) {
      stageRef.current.style.setProperty("--dx", `${dx}px`);
    }
  };

  const onPointerDown = (e) => {
    if (openProject || e.target.closest("button")) return;
    const slide = e.target.closest("[data-off]");
    gesture.current = { active: true, startX: e.clientX, dx: 0, moved: false, off: slide ? Number(slide.dataset.off) : NaN };
    setStageDragX(0);
    setIsDragging(true);
  };

  const onPointerMove = (e) => {
    if (!gesture.current.active) return;
    const dx = e.clientX - gesture.current.startX;
    gesture.current.dx = dx;
    if (!gesture.current.moved && Math.abs(dx) > 6) {
      gesture.current.moved = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch (_) {
        /* ignore */
      }
    }
    setStageDragX(dx);
  };

  const onPointerUp = () => {
    if (!gesture.current.active) return;
    const { dx, moved, off } = gesture.current;
    gesture.current.active = false;
    gesture.current.dx = 0;
    setStageDragX(0);
    setIsDragging(false); // the strip glides from where it was released
    if (moved && Math.abs(dx) > SWIPE_PX) {
      step(dx < 0 ? 1 : -1);
    } else if (!moved) {
      if (off === 0) openCase(active);
      else if (off === 1 || off === -1) step(off);
    }
  };

  const onPointerCancel = () => {
    gesture.current.active = false;
    gesture.current.dx = 0;
    setStageDragX(0);
    setIsDragging(false);
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openCase(active);
    } else if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
  };

  /* ---------- modal: Esc to close + lock page scroll ---------- */
  useEffect(() => {
    if (!openProject) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        if (lbRef.current !== null) setLb(null);
        else setOpenProject(null);
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow === "hidden" ? "" : document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [openProject]);

  return (
    <section className="psp-projects-section gal-section" id="projects">
      {/* the room: crown molding, raised walnut panels, light pool, wainscot */}
      <div className="gal-panels" aria-hidden="true">
        <i /><i /><i />
      </div>
      <div className="gal-beam" aria-hidden="true" />
      <div className="gal-glow" aria-hidden="true" />
      <div className="gal-crown" aria-hidden="true" />
      <div className="gal-wainscot" aria-hidden="true" />

      <div className="psp-header-container">
        <div className="section-title-wrapper psp-title-wrapper">
          <h2 className="section-header">FEATURED PROJECTS</h2>
        </div>
      </div>

      {/* ===== THE STRIP OF PAINTINGS (game-select style) ===== */}
      <div
        ref={stageRef}
        className={`gal-stage${isDragging && gesture.current.moved ? " is-dragging" : ""}`}
        style={{ "--dx": "0px" }}
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label="Featured projects. Arrow keys change painting, Enter opens the case study"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        onKeyDown={onKeyDown}
      >
        {/* brass picture light, centred over the selected painting */}
        <div className="gal-lamp" aria-hidden="true">
          <span className="gal-lamp-arm" />
          <span className="gal-lamp-head" />
        </div>

        {slots.map((k) => {
          const base = pos + k;
          const p = projectsData[mod(base, total)];
          const abs = Math.abs(k);
          return (
            <div
              key={base}
              data-off={k}
              className={`gal-slide${k === 0 ? " is-active" : ""}${abs >= 2 ? " is-far" : ""}`}
              style={{ "--off": k, "--abs": abs, zIndex: 10 - abs }}
              aria-hidden={k !== 0}
            >
              <Painting src={p.painting} alt={k === 0 ? p.title : ""} className="gal-img-main" />
            </div>
          );
        })}

        <button type="button" className="gal-arrow gal-arrow-left" onClick={() => step(-1)} aria-label="Previous painting">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="20" height="20">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <button type="button" className="gal-arrow gal-arrow-right" onClick={() => step(1)} aria-label="Next painting">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="20" height="20">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      {/* caption on the wainscot: nameplate · dots with autoplay timer · hint */}
      <div className="gal-caption-row">
        <div key={active.id} className="gal-nameplate gal-name-in">
          <span className="gal-nameplate-num">
            0{activeIndex + 1} / 0{total}
          </span>
          <span className="gal-nameplate-title">{active.title}</span>
        </div>

        <div className="gal-dots-wrap">
          <div className="psp-dots gal-dots">
            {projectsData.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                className={`psp-dot ${idx === activeIndex ? "active" : ""}`}
                onClick={() => goTo(idx)}
                aria-label={`Painting ${idx + 1}: ${p.title}`}
              />
            ))}
          </div>
        </div>

        <span className="gal-plain-instruction">Click the painting to view the details</span>
      </div>

      <div className="gal-floor" aria-hidden="true" />

      {/* ===== CASE STUDY CONTAINER (opens when a painting is clicked) ===== */}
      {openProject && createPortal(
        <div className="cs-overlay" onClick={() => { setLb(null); setOpenProject(null); }} role="presentation">
          <div
            className="cs-modal"
            role="dialog"
            aria-modal="true"
            aria-label={openProject.title}
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="cs-close" onClick={() => { setLb(null); setOpenProject(null); }} aria-label="Close">
              ×
            </button>

            <div className="cs-grid">
              <div className="cs-left">
                <div className="cs-painting">
                  <Painting src={openProject.painting} alt={openProject.title} />
                </div>

                <dl className="cs-facts">
                  <div>
                    <dt>Role</dt>
                    <dd>{openProject.role}</dd>
                  </div>
                  <div>
                    <dt>Project type</dt>
                    <dd>{openProject.type}</dd>
                  </div>
                </dl>

                <dl className="cs-facts cs-facts-stack">
                  <div>
                    <dt>Stack</dt>
                  </div>
                </dl>
                <div className="psp-detail-tags">
                  {openProject.tags.map((t) => (
                    <span key={t} className="psp-detail-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="cs-right">
                <span className="psp-detail-category">{openProject.category}</span>
                <h3 className="cs-title">{openProject.title}</h3>

                <Section num="01" label="Overview">
                  <p>{openProject.overview}</p>
                </Section>

                {openProject.problem && (
                  <Section num="02" label="The problem">
                    <p>{openProject.problem}</p>
                  </Section>
                )}

                {openProject.users && (
                  <Section num="03" label="Target users">
                    <p>{openProject.users}</p>
                  </Section>
                )}

                {openProject.goals && (
                  <Section num="04" label="Goals">
                    <ul className="cs-list">
                      {openProject.goals.map((g) => (
                        <li key={g}>{g}</li>
                      ))}
                    </ul>
                  </Section>
                )}

                {openProject.process && (
                  <Section num="05" label="Process">
                    <ol className="cs-steps">
                      {openProject.process.map((s, i) => (
                        <li key={s.title}>
                          <span className="cs-step-num">{i + 1}</span>
                          <div>
                            <strong>{s.title}</strong>
                            <p>{s.text}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </Section>
                )}
                {openProject.learned && (
                  <Section num="06" label="What I learned">
                    <p>{openProject.learned}</p>
                  </Section>
                )}

                <Section num="07" label="Gallery">
                  <div className="cs-gallery">
                    {shots.map((src, i) => (
                      <button key={i} type="button" className="cs-thumb" onClick={() => setLb(i)} aria-label={`Open picture ${i + 1}`}>
                        <img src={src} {...getResponsiveImageProps(src, "(max-width: 700px) 44vw, (max-width: 1100px) 32vw, 320px")} alt={`${openProject.title} ${i + 1}`} loading="lazy" decoding="async" />
                      </button>
                    ))}
                  </div>
                </Section>

                <div className="cs-project-nav" aria-label="Project navigation">
                  <button type="button" onClick={() => navigateProject(-1)}>
                    <span aria-hidden="true">←</span> Previous Project
                  </button>
                  <button type="button" onClick={() => navigateProject(1)}>
                    Next Project <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {lb !== null && (
            <div className="cs-lightbox" onClick={(e) => { e.stopPropagation(); setLb(null); }} role="dialog" aria-label="Gallery">
              <img src={shots[lb]} {...getResponsiveImageProps(shots[lb], "(max-width: 700px) 94vw, 900px")} alt="" decoding="async" onClick={(e) => e.stopPropagation()} />
              {shots.length > 1 && (
                <>
                  <button type="button" className="cs-lb-nav cs-lb-prev" onClick={(e) => { e.stopPropagation(); lbStep(-1); }} aria-label="Previous picture">‹</button>
                  <button type="button" className="cs-lb-nav cs-lb-next" onClick={(e) => { e.stopPropagation(); lbStep(1); }} aria-label="Next picture">›</button>
                </>
              )}
              <span className="cs-lb-count">{lb + 1} / {shots.length}</span>
              <button type="button" className="cs-lb-close" onClick={(e) => { e.stopPropagation(); setLb(null); }} aria-label="Close picture">×</button>
            </div>
          )}
        </div>,
        document.body
      )}
    </section>
  );
};

export default Projects;




