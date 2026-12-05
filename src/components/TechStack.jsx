import React, { useState, useEffect, useCallback, useRef } from "react";

import GoldButterflies from "./GoldButterflies";
import GoldGlitterBackdrop from "./GoldGlitterBackdrop";
import SectionCorners from "./SectionCorners";

const OrnateMouseCrest = () => (
  <svg className="mouse-crest" viewBox="0 0 40 40" aria-hidden="true">
    <path d="M20 4l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="currentColor" />
    <path d="M20 24c-6 0-10 4-10 9m10-9c6 0 10 4 10 9M20 24v12" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round" />
  </svg>
);

export const techSkillsData = [
  // Programming Languages
  {
    id: "js",
    key: "J",
    name: "JavaScript",
    category: "Programming Languages",
    level: 92,
    bg: "#f7df1e",
    darkBg: "#b39c00",
    textColor: "#000000",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 3h18v18H3V3zm10.7 13.9c.7.4 1.5.7 2.4.7 1.4 0 2.2-.7 2.2-1.7 0-1-.6-1.5-2.1-2.1-1.8-.7-3-1.6-3-3.3 0-1.7 1.3-3 3.3-3 1 0 1.8.3 2.4.6l-.6 1.7c-.5-.3-1.1-.5-1.8-.5-1 0-1.6.6-1.6 1.3 0 .9.6 1.3 2.1 2 1.9.8 3 1.7 3 3.4 0 1.9-1.4 3.2-3.8 3.2-1.2 0-2.2-.3-2.9-.8l.5-1.5zm-5.4.1c.5.3 1.1.5 1.7.5.9 0 1.6-.4 1.6-1.7V8.5H13v7.4c0 2.1-1.2 3-3.1 3-1 0-1.8-.3-2.3-.6l.7-1.4z" />
      </svg>
    ),
    label: "JS",
    desc: "Basic to intermediate programming, DOM manipulation, event handling, and asynchronous programming."
  },
  {
    id: "ts",
    key: "T",
    name: "TypeScript",
    category: "Programming Languages",
    level: 88,
    bg: "#3178c6",
    darkBg: "#1d4e89",
    textColor: "#ffffff",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 3h18v18H3V3zm8.7 11.7h-2.1v-5.2H7.7V7.8h5.9v1.7h-1.9v5.2zm7.1-1.3c0 1.8-1.3 2.8-3.2 2.8-1.5 0-2.7-.6-3.4-1.7l1.4-1.1c.5.8 1.2 1.2 2 1.2.8 0 1.3-.4 1.3-.9 0-.6-.8-.8-1.7-1.1-1.7-.5-2.6-1.1-2.6-2.6 0-1.6 1.3-2.6 3-2.6 1.3 0 2.3.5 3 1.4l-1.3 1.1c-.4-.6-1-.9-1.7-.9-.7 0-1.1.3-1.1.8 0 .5.5.7 1.6 1 1.8.5 2.7 1.2 2.7 2.6z" />
      </svg>
    ),
    label: "TS",
    desc: "Basic programming, type annotations, interfaces, and type-safe coding."
  },
  {
    id: "python",
    key: "P",
    name: "Python",
    category: "Programming Languages",
    level: 85,
    bg: "#3776ab",
    darkBg: "#1e415f",
    textColor: "#ffffff",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.9 1a5.9 5.9 0 00-5.9 5.9v1.8h5.9v.9H4.1A4.1 4.1 0 000 13.7a4.1 4.1 0 004.1 4.1h2.3v-2.3a3.6 3.6 0 013.6-3.6h5.9a3.6 3.6 0 003.6-3.6V6.9A5.9 5.9 0 0013.6 1h-1.7zm-1.8 2.3a1.1 1.1 0 110 2.3 1.1 1.1 0 010-2.3zm1.8 19.7a5.9 5.9 0 005.9-5.9v-1.8h-5.9v-.9h7.8a4.1 4.1 0 004.1-4.1 4.1 4.1 0 00-4.1-4.1h-2.3v2.3a3.6 3.6 0 01-3.6 3.6h-5.9a3.6 3.6 0 00-3.6 3.6v1.4a5.9 5.9 0 005.9 5.9h1.7zm1.8-2.3a1.1 1.1 0 110-2.3 1.1 1.1 0 010 2.3z" />
      </svg>
    ),
    label: "Py",
    desc: "Basic to intermediate programming, scripting, data processing, and backend development."
  },
  {
    id: "cpp",
    key: "C",
    name: "C++",
    category: "Programming Languages",
    level: 80,
    bg: "#00599c",
    darkBg: "#003865",
    textColor: "#ffffff",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.5 3a9.5 9.5 0 0 0-8.2 14.3l2.2-1.3A7 7 0 1 1 11.5 19a6.9 6.9 0 0 1-5.1-2.3l-2.1 1.4A9.5 9.5 0 1 0 11.5 3zm4.5 7v1.5h-1.5v1.5H16v1.5h1.5V13H19v-1.5h-1.5V10H16zm4 0v1.5h-1.5v1.5H20v1.5h1.5V13H23v-1.5h-1.5V10H20z" />
      </svg>
    ),
    label: "C++",
    desc: "Basic programming, object-oriented programming, data structures, and problem-solving."
  },
  {
    id: "sql",
    key: "S",
    name: "SQL",
    category: "Programming Languages",
    level: 86,
    bg: "#e48e00",
    darkBg: "#995f00",
    textColor: "#ffffff",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 3.79 2 6v12c0 2.21 4.48 4 10 4s10-1.79 10-4V6c0-2.21-4.48-4-10-4zm0 2c4.42 0 8 1.34 8 2s-3.58 2-8 2-8-1.34-8-2 3.58-2 8-2zm8 6c0 .66-3.58 2-8 2s-8-1.34-8-2V7.8c1.86 1.16 4.75 1.85 8 1.85s6.14-.69 8-1.85V10zm0 5c0 .66-3.58 2-8 2s-8-1.34-8-2v-2.2c1.86 1.16 4.75 1.85 8 1.85s6.14-.69 8-1.85V15zm0 3c0 .66-3.58 2-8 2s-8-1.34-8-2v-2.2c1.86 1.16 4.75 1.85 8 1.85s6.14-.69 8-1.85V18z" />
      </svg>
    ),
    label: "SQL",
    desc: "Database queries, CRUD operations, data manipulation, and relational database management."
  },
  {
    id: "html",
    key: "H",
    name: "HTML",
    category: "Programming Languages",
    level: 95,
    bg: "#e34f26",
    darkBg: "#a83010",
    textColor: "#ffffff",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M1.5 0h21l-1.91 21.563L11.97 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718h10.059l.236-2.68H5.418l.707 8.078h8.498l-.357 3.977-2.3.621-2.302-.621-.148-1.659H6.845l.288 3.228 4.834 1.34 4.839-1.34.664-7.425H8.531z" />
      </svg>
    ),
    label: "HTML",
    desc: "Webpage structuring, semantic markup, forms, and content organization."
  },
  {
    id: "css",
    key: "K",
    name: "CSS",
    category: "Programming Languages",
    level: 92,
    bg: "#1572b6",
    darkBg: "#0c4672",
    textColor: "#ffffff",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M1.5 0h21l-1.91 21.563L11.97 24l-8.564-2.438L1.5 0zm14.37 7.031H5.73l.233 2.718h9.673l-.707 8.079-3.003.811-3.004-.811-.192-2.16H6.046l.37 4.15 5.51 1.488 5.51-1.488 1.11-12.787z" />
      </svg>
    ),
    label: "CSS",
    desc: "Web styling, responsive layouts, Flexbox, Grid, and animations."
  },

  {
    id: "php",
    key: "D",
    name: "PHP",
    category: "Programming Languages",
    level: 75,
    bg: "#777bb4",
    darkBg: "#4f5280",
    textColor: "#ffffff",
    svg: <svg viewBox="0 0 24 24" fill="currentColor"><ellipse cx="12" cy="12" rx="11" ry="6.5" /><text x="12" y="14" textAnchor="middle" fontSize="6" fill="white">PHP</text></svg>,
    label: "PHP",
    desc: "Basic server-side scripting, form handling, and dynamic web page development."
  },

  // Frameworks & Libraries
  {
    id: "react",
    key: "R",
    name: "React.js",
    category: "Frameworks & Libraries",
    level: 92,
    bg: "#00d8ff",
    darkBg: "#008ca8",
    textColor: "#030712",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z" /></svg>
    ),
    label: "React",
    desc: "Component-based development, React Hooks, state management, and interactive user interfaces."
  },
  {
    id: "express",
    key: "Y",
    name: "Express.js",
    category: "Frameworks & Libraries",
    level: 82,
    bg: "#303030",
    darkBg: "#171717",
    textColor: "#ffffff",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-label="Express.js logo">
        <text x="12" y="16" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fontWeight="700">ex</text>
      </svg>
    ),
    label: "Express",
    desc: "REST API development, routing, middleware, and request handling."
  },
  {
    id: "flask",
    key: "F",
    name: "Flask",
    category: "Frameworks & Libraries",
    level: 80,
    bg: "#333333",
    darkBg: "#1a1a1a",
    textColor: "#ffffff",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M10.773 2.878c-.013 1.434.322 4.624.445 5.734l-8.558 3.83c-.56-.959-.98-2.304-1.237-3.38l-.06.027c-.205.09-.406.053-.494-.088l-.011-.018-.82-1.506c-.058-.105-.05-.252.024-.392a.78.78 0 0 1 .358-.331l9.824-4.207c.146-.064.299-.063.4.004.106.062.127.128.13.327Zm.68 7c.523 1.97.675 2.412.832 2.818l-7.263 3.7a19.35 19.35 0 0 1-1.81-2.83l8.24-3.689Zm12.432 8.786h.003c.283.402-.047.657-.153.698l-.947.37c.037.125.035.319-.217.414l-.736.287c-.229.09-.398-.059-.42-.2l-.025-.125c-4.427 1.784-7.94 1.685-10.696.647-1.981-.745-3.576-1.983-4.846-3.379l6.948-3.54c.721 1.431 1.586 2.454 2.509 3.178 2.086 1.638 4.415 1.712 5.793 1.563l-.047-.233c-.015-.077.007-.135.086-.165l.734-.288a.302.302 0 0 1 .342.086l.748-.288a.306.306 0 0 1 .341.086l.583.89Z" /></svg>
    ),
    label: "Flask",
    desc: "Backend development, API integration, routing, and application logic."
  },
  {
    id: "fastapi",
    key: "A",
    name: "FastAPI",
    category: "Frameworks & Libraries",
    level: 84,
    bg: "#059669",
    darkBg: "#047857",
    textColor: "#ffffff",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .0387C5.3729.0384.0003 5.3931 0 11.9988c-.001 6.6066 5.372 11.9628 12 11.9625 6.628.0003 12.001-5.3559 12-11.9625-.0003-6.6057-5.3729-11.9604-12-11.96m-.829 5.4153h7.55l-7.5805 5.3284h5.1828L5.279 18.5436q2.9466-6.5444 5.892-13.0896" /></svg>
    ),
    label: "FastAPI",
    desc: "REST API development, request handling, data validation, and backend integration."
  },
  {
    id: "tailwind",
    key: "W",
    name: "Tailwind CSS",
    category: "Frameworks & Libraries",
    level: 90,
    bg: "#06b6d4",
    darkBg: "#0284c7",
    textColor: "#ffffff",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19.2 12.001 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" />
      </svg>
    ),
    label: "Tailwind",
    desc: "Utility-first styling, responsive layouts, and UI customization."
  },

  // Databases
  {
    id: "mysql",
    key: "M",
    name: "MySQL",
    category: "Databases",
    level: 86,
    bg: "#00758f",
    darkBg: "#004d5e",
    textColor: "#ffffff",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.405 5.501c-.115 0-.193.014-.274.033v.013h.014c.054.104.146.18.214.273.054.107.1.214.154.32l.014-.015c.094-.066.14-.172.14-.333-.04-.047-.046-.094-.08-.14-.04-.067-.126-.1-.18-.153zM5.77 18.695h-.927a50.854 50.854 0 00-.27-4.41h-.008l-1.41 4.41H2.45l-1.4-4.41h-.01a72.892 72.892 0 00-.195 4.41H0c.055-1.966.192-3.81.41-5.53h1.15l1.335 4.064h.008l1.347-4.064h1.095c.242 2.015.384 3.86.428 5.53zm4.017-4.08c-.378 2.045-.876 3.533-1.492 4.46-.482.716-1.01 1.073-1.583 1.073-.153 0-.34-.046-.566-.138v-.494c.11.017.24.026.386.026.268 0 .483-.075.647-.222.197-.18.295-.382.295-.605 0-.155-.077-.47-.23-.944L6.23 14.615h.91l.727 2.36c.164.536.233.91.205 1.123.4-1.064.678-2.227.835-3.483zm12.325 4.08h-2.63v-5.53h.885v4.85h1.745zm-3.32.135l-1.016-.5c.09-.076.177-.158.255-.25.433-.506.648-1.258.648-2.253 0-1.83-.718-2.746-2.155-2.746-.704 0-1.254.232-1.65.697-.43.508-.646 1.256-.646 2.245 0 .972.19 1.686.574 2.14.35.41.877.615 1.583.615.264 0 .506-.033.725-.098l1.325.772.36-.622zM15.5 17.588c-.225-.36-.337-.94-.337-1.736 0-1.393.424-2.09 1.27-2.09.443 0 .77.167.977.5.224.362.336.936.336 1.723 0 1.404-.424 2.108-1.27 2.108-.445 0-.77-.167-.978-.5zm-1.658-.425c0 .47-.172.856-.516 1.156-.344.3-.803.45-1.384.45-.543 0-1.064-.172-1.573-.515l.237-.476c.438.22.833.328 1.19.328.332 0 .593-.073.783-.22a.754.754 0 00.3-.615c0-.33-.23-.61-.648-.845-.388-.213-1.163-.657-1.163-.657-.422-.307-.632-.636-.632-1.177 0-.45.157-.81.47-1.085.315-.278.72-.415 1.22-.415.512 0 .98.136 1.4.41l-.213.476a2.726 2.726 0 00-1.064-.23c-.283 0-.502.068-.654.206a.685.685 0 00-.248.524c0 .328.234.61.666.85.393.215 1.187.67 1.187.67.433.305.648.63.648 1.168zm9.382-5.852c-.535-.014-.95.04-1.297.188-.1.04-.26.04-.274.167.055.053.063.14.11.214.08.134.218.313.346.407.14.11.28.216.427.31.26.16.555.255.81.416.145.094.293.213.44.313.073.05.12.14.214.172v-.02c-.046-.06-.06-.147-.105-.214-.067-.067-.134-.127-.2-.193a3.223 3.223 0 00-.695-.675c-.214-.146-.682-.35-.77-.595l-.013-.014c.146-.013.32-.066.46-.106.227-.06.435-.047.67-.106.106-.027.213-.06.32-.094v-.06c-.12-.12-.21-.283-.334-.395a8.867 8.867 0 00-1.104-.823c-.21-.134-.476-.22-.697-.334-.08-.04-.214-.06-.26-.127-.12-.146-.19-.34-.275-.514a17.69 17.69 0 01-.547-1.163c-.12-.262-.193-.523-.34-.763-.69-1.137-1.437-1.826-2.586-2.5-.247-.14-.543-.2-.856-.274-.167-.008-.334-.02-.5-.027-.11-.047-.216-.174-.31-.235-.38-.24-1.364-.76-1.644-.072-.18.434.267.862.422 1.082.115.153.26.328.34.5.047.116.06.235.107.356.106.294.207.622.347.897.073.14.153.287.247.413.054.073.146.107.167.227-.094.136-.1.334-.154.5-.24.757-.146 1.693.194 2.25.107.166.362.534.703.393.3-.12.234-.5.32-.835.02-.08.007-.133.048-.187v.015c.094.188.188.367.274.555.206.328.566.668.867.895.16.12.287.328.487.402v-.02h-.015c-.043-.058-.1-.086-.154-.133a3.445 3.445 0 01-.35-.4 8.76 8.76 0 01-.747-1.218c-.11-.21-.202-.436-.29-.643-.04-.08-.04-.2-.107-.24-.1.146-.247.273-.32.453-.127.288-.14.642-.188 1.01-.027.007-.014 0-.027.014-.214-.052-.287-.274-.367-.46-.2-.475-.233-1.238-.06-1.785.047-.14.247-.582.167-.716-.042-.127-.174-.2-.247-.303a2.478 2.478 0 01-.24-.427c-.16-.374-.24-.788-.414-1.162-.08-.173-.22-.354-.334-.513-.127-.18-.267-.307-.368-.52-.033-.073-.08-.194-.027-.274.014-.054.042-.075.094-.09.088-.072.335.022.422.062.247.1.455.194.662.334.094.066.195.193.315.226h.14c.214.047.455.014.655.073.355.114.675.28.962.46a5.953 5.953 0 012.085 2.286c.08.154.115.295.188.455.14.33.313.663.455.982.14.315.275.636.476.897.1.14.502.213.682.286.133.06.34.115.46.188.23.14.454.3.67.454.11.076.443.243.463.378z" /></svg>
    ),
    label: "MySQL",
    desc: "Relational database design, CRUD operations, SQL queries, and table relationships."
  },
  {
    id: "postgres",
    key: "G",
    name: "PostgreSQL",
    category: "Databases",
    level: 82,
    bg: "#336791",
    darkBg: "#1d3e58",
    textColor: "#ffffff",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5594 14.7228a.5269.5269 0 0 0-.0563-.1191c-.139-.2632-.4768-.3418-1.0074-.2321-1.6533.3411-2.2935.1312-2.5256-.0191 1.342-2.0482 2.445-4.522 3.0411-6.8297.2714-1.0507.7982-3.5237.1222-4.7316a1.5641 1.5641 0 0 0-.1509-.235C21.6931.9086 19.8007.0248 17.5099.0005c-1.4947-.0158-2.7705.3461-3.1161.4794a9.449 9.449 0 0 0-.5159-.0816 8.044 8.044 0 0 0-1.3114-.1278c-1.1822-.0184-2.2038.2642-3.0498.8406-.8573-.3211-4.7888-1.645-7.2219.0788C.9359 2.1526.3086 3.8733.4302 6.3043c.0409.818.5069 3.334 1.2423 5.7436.4598 1.5065.9387 2.7019 1.4334 3.582.553.9942 1.1259 1.5933 1.7143 1.7895.4474.1491 1.1327.1441 1.8581-.7279.8012-.9635 1.5903-1.8258 1.9446-2.2069.4351.2355.9064.3625 1.39.3772a.0569.0569 0 0 0 .0004.0041 11.0312 11.0312 0 0 0-.2472.3054c-.3389.4302-.4094.5197-1.5002.7443-.3102.064-1.1344.2339-1.1464.8115-.0025.1224.0329.2309.0919.3268.2269.4231.9216.6097 1.015.6331 1.3345.3335 2.5044.092 3.3714-.6787-.017 2.231.0775 4.4174.3454 5.0874.2212.5529.7618 1.9045 2.4692 1.9043.2505 0 .5263-.0291.8296-.0941 1.7819-.3821 2.5557-1.1696 2.855-2.9059.1503-.8707.4016-2.8753.5388-4.1012.0169-.0703.0357-.1207.057-.1362.0007-.0005.0697-.0471.4272.0307a.3673.3673 0 0 0 .0443.0068l.2539.0223.0149.001c.8468.0384 1.9114-.1426 2.5312-.4308.6438-.2988 1.8057-1.0323 1.5951-1.6698zM2.371 11.8765c-.7435-2.4358-1.1779-4.8851-1.2123-5.5719-.1086-2.1714.4171-3.6829 1.5623-4.4927 1.8367-1.2986 4.8398-.5408 6.108-.13-.0032.0032-.0066.0061-.0098.0094-2.0238 2.044-1.9758 5.536-1.9708 5.7495-.0002.0823.0066.1989.0162.3593.0348.5873.0996 1.6804-.0735 2.9184-.1609 1.1504.1937 2.2764.9728 3.0892.0806.0841.1648.1631.2518.2374-.3468.3714-1.1004 1.1926-1.9025 2.1576-.5677.6825-.9597.5517-1.0886.5087-.3919-.1307-.813-.5871-1.2381-1.3223-.4796-.839-.9635-2.0317-1.4155-3.5126zm6.0072 5.0871c-.1711-.0428-.3271-.1132-.4322-.1772.0889-.0394.2374-.0902.4833-.1409 1.2833-.2641 1.4815-.4506 1.9143-1.0002.0992-.126.2116-.2687.3673-.4426a.3549.3549 0 0 0 .0737-.1298c.1708-.1513.2724-.1099.4369-.0417.156.0646.3078.26.3695.4752.0291.1016.0619.2945-.0452.4444-.9043 1.2658-2.2216 1.2494-3.1676 1.0128zm2.094-3.988-.0525.141c-.133.3566-.2567.6881-.3334 1.003-.6674-.0021-1.3168-.2872-1.8105-.8024-.6279-.6551-.9131-1.5664-.7825-2.5004.1828-1.3079.1153-2.4468.079-3.0586-.005-.0857-.0095-.1607-.0122-.2199.2957-.2621 1.6659-.9962 2.6429-.7724.4459.1022.7176.4057.8305.928.5846 2.7038.0774 3.8307-.3302 4.7363-.084.1866-.1633.3629-.2311.5454zm7.3637 4.5725c-.0169.1768-.0358.376-.0618.5959l-.146.4383a.3547.3547 0 0 0-.0182.1077c-.0059.4747-.054.6489-.115.8693-.0634.2292-.1353.4891-.1794 1.0575-.11 1.4143-.8782 2.2267-2.4172 2.5565-1.5155.3251-1.7843-.4968-2.0212-1.2217a6.5824 6.5824 0 0 0-.0769-.2266c-.2154-.5858-.1911-1.4119-.1574-2.5551.0165-.5612-.0249-1.9013-.3302-2.6462.0044-.2932.0106-.5909.019-.8918a.3529.3529 0 0 0-.0153-.1126 1.4927 1.4927 0 0 0-.0439-.208c-.1226-.4283-.4213-.7866-.7797-.9351-.1424-.059-.4038-.1672-.7178-.0869.067-.276.1831-.5875.309-.9249l.0529-.142c.0595-.16.134-.3257.213-.5012.4265-.9476 1.0106-2.2453.3766-5.1772-.2374-1.0981-1.0304-1.6343-2.2324-1.5098-.7207.0746-1.3799.3654-1.7088.5321a5.6716 5.6716 0 0 0-.1958.1041c.0918-1.1064.4386-3.1741 1.7357-4.4823a4.0306 4.0306 0 0 1 .3033-.276.3532.3532 0 0 0 .1447-.0644c.7524-.5706 1.6945-.8506 2.802-.8325.4091.0067.8017.0339 1.1742.081 1.939.3544 3.2439 1.4468 4.0359 2.3827.8143.9623 1.2552 1.9315 1.4312 2.4543-1.3232-.1346-2.2234.1268-2.6797.779-.9926 1.4189.543 4.1729 1.2811 5.4964.1353.2426.2522.4522.2889.5413.2403.5825.5515.9713.7787 1.2552.0696.087.1372.1714.1885.245-.4008.1155-1.1208.3825-1.0552 1.717-.0123.1563-.0423.4469-.0834.8148-.0461.2077-.0702.4603-.0994.7662zm.8905-1.6211c-.0405-.8316.2691-.9185.5967-1.0105a2.8566 2.8566 0 0 0 .135-.0406 1.202 1.202 0 0 0 .1342.103c.5703.3765 1.5823.4213 3.0068.1344-.2016.1769-.5189.3994-.9533.6011-.4098.1903-1.0957.333-1.7473.3636-.7197.0336-1.0859-.0807-1.1721-.151zm.5695-9.2712c-.0059.3508-.0542.6692-.1054 1.0017-.055.3576-.112.7274-.1264 1.1762-.0142.4368.0404.8909.0932 1.3301.1066.887.216 1.8003-.2075 2.7014a3.5272 3.5272 0 0 1-.1876-.3856c-.0527-.1276-.1669-.3326-.3251-.6162-.6156-1.1041-2.0574-3.6896-1.3193-4.7446.3795-.5427 1.3408-.5661 2.1781-.463zm.2284 7.0137a12.3762 12.3762 0 0 0-.0853-.1074l-.0355-.0444c.7262-1.1995.5842-2.3862.4578-3.4385-.0519-.4318-.1009-.8396-.0885-1.2226.0129-.4061.0666-.7543.1185-1.0911.0639-.415.1288-.8443.1109-1.3505.0134-.0531.0188-.1158.0118-.1902-.0457-.4855-.5999-1.938-1.7294-3.253-.6076-.7073-1.4896-1.4972-2.6889-2.0395.5251-.1066 1.2328-.2035 2.0244-.1859 2.0515.0456 3.6746.8135 4.8242 2.2824a.908.908 0 0 1 .0667.1002c.7231 1.3556-.2762 6.2751-2.9867 10.5405zm-8.8166-6.1162c-.025.1794-.3089.4225-.6211.4225a.5821.5821 0 0 1-.0809-.0056c-.1873-.026-.3765-.144-.5059-.3156-.0458-.0605-.1203-.178-.1055-.2844.0055-.0401.0261-.0985.0925-.1488.1182-.0894.3518-.1226.6096-.0867.3163.0441.6426.1938.6113.4186zm7.9305-.4114c.0111.0792-.049.201-.1531.3102-.0683.0717-.212.1961-.4079.2232a.5456.5456 0 0 1-.075.0052c-.2935 0-.5414-.2344-.5607-.3717-.024-.1765.2641-.3106.5611-.352.297-.0414.6111.0088.6356.1851z" /></svg>
    ),
    label: "PG",
    desc: "Relational database management, data modeling, SQL queries, and database constraints."
  },
  {
    id: "mongodb",
    key: "O",
    name: "MongoDB",
    category: "Databases",
    level: 80,
    bg: "#13aa52",
    darkBg: "#0b6631",
    textColor: "#ffffff",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0s-6 6.3-6 12.3c0 4.8 3.4 8.7 6 11.7 2.6-3 6-6.9 6-11.7C18 6.3 12 0 12 0zm0 2.6c3.2 4.4 4.5 7.6 4.5 9.7 0 3.5-2.3 6.6-4.5 9.2V2.6z" />
      </svg>
    ),
    label: "Mongo",
    desc: "NoSQL database management, document-based storage, collections, and CRUD operations."
  },

  // Systems & Networking
  {
    id: "hardware-software-troubleshooting",
    key: "6",
    name: "Hardware & Software Troubleshooting",
    category: "Systems & Networking",
    level: 75,
    bg: "#537b83",
    darkBg: "#31535a",
    textColor: "#ffffff",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3v3m8-3v3M5 8h14v11H5zM9 12h6m-6 3h4" /></svg>,
    label: "Troubleshooting",
    desc: "Basic troubleshooting of common hardware, software, and device issues."
  },
  {
    id: "os-software-installation",
    key: "7",
    name: "OS & Software Installation",
    category: "Systems & Networking",
    level: 75,
    bg: "#315b88",
    darkBg: "#1c3858",
    textColor: "#ffffff",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="13" rx="1"/><path d="M8 21h8m-4-4v4m-2-9 2 2 4-4" /></svg>,
    label: "OS & Software",
    desc: "Basic operating system setup, software installation, and configuration."
  },
  {
    id: "basic-networking",
    key: "8",
    name: "Basic Networking",
    category: "Systems & Networking",
    level: 70,
    bg: "#4a7898",
    darkBg: "#294a63",
    textColor: "#ffffff",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 7v5M6.5 17.5l4-4m7 4-4-4" /></svg>,
    label: "Networking",
    desc: "Basic network setup and connectivity troubleshooting."
  },
  {
    id: "peripheral-setup",
    key: "9",
    name: "Peripheral Setup",
    category: "Systems & Networking",
    level: 75,
    bg: "#8b6f47",
    darkBg: "#604b30",
    textColor: "#ffffff",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="3" width="14" height="10" rx="1"/><path d="M8 21h8m-4-8v8M8 7h8" /></svg>,
    label: "Peripherals",
    desc: "Basic connection and setup of printers, displays, and other peripherals."
  },
  {
    id: "user-account-management",
    key: "0",
    name: "User Account Management",
    category: "Systems & Networking",
    level: 70,
    bg: "#61718d",
    darkBg: "#34435e",
    textColor: "#ffffff",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="3"/><path d="M5 20a7 7 0 0 1 14 0m-2-11 1.5 1.5L21 8" /></svg>,
    label: "User Accounts",
    desc: "Basic user account setup, password resets, and access management."
  },

  // Development & Deployment Tools
  {
    id: "vscode",
    key: "V",
    name: "Visual Studio Code",
    category: "Development & Deployment Tools",
    level: 95,
    bg: "#007acc",
    darkBg: "#004f85",
    textColor: "#ffffff",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.12a.999.999 0 0 0-1.41.21L.21 8.21a.999.999 0 0 0 .21 1.41l3.52 2.66-3.52 2.66a.999.999 0 0 0-.21 1.41l1.305 1.72a.999.999 0 0 0 1.41.21l4.12-3.12 9.46 8.63a1.49 1.49 0 0 0 1.705.29l4.94-2.377A1.5 1.5 0 0 0 24 20.31V3.69a1.5 1.5 0 0 0-.85-1.103zM18 17.5L11.5 12 18 6.5v11z" />
      </svg>
    ),
    label: "VSC",
    desc: "Code editing, debugging, extension management, integrated terminal, and project development."
  },
  {
    id: "git",
    key: "I",
    name: "Git",
    category: "Development & Deployment Tools",
    level: 90,
    bg: "#f05032",
    darkBg: "#a82d16",
    textColor: "#ffffff",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M2.6 10.6L10.6 2.6c.8-.8 2.1-.8 2.9 0l8.3 8.3c.8.8.8 2.1 0 2.9l-8.3 8.3c-.8.8-2.1.8-2.9 0L2.6 13.5c-.8-.8-.8-2.1 0-2.9zm10.7 7.2v-2.3c0-.6.4-1.1 1-1.2.6-.1 1.1.3 1.2.9.2.9 1 1.6 1.9 1.6 1.1 0 2-.9 2-2s-.9-2-2-2c-.5 0-1 .2-1.4.5-.4.3-.9.3-1.3 0-.3-.3-.4-.8-.2-1.2.5-.9 1.4-1.5 2.5-1.5 1.7 0 3 1.3 3 3s-1.3 3-3 3c-.8 0-1.5-.3-2.1-.8v1c0 .6-.4 1-1 1s-.5-.4-.5-1z" />
      </svg>
    ),
    label: "Git",
    desc: "Version control, branching, merging, commit management, and change tracking."
  },
  {
    id: "github",
    key: "B",
    name: "GitHub",
    category: "Development & Deployment Tools",
    level: 90,
    bg: "#24292e",
    darkBg: "#131618",
    textColor: "#ffffff",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
    label: "GH",
    desc: "Repository management, source code hosting, collaboration, and pull requests."
  },
  {
    id: "render",
    key: "E",
    name: "Render",
    category: "Development & Deployment Tools",
    level: 82,
    bg: "#46e3b7",
    darkBg: "#1d9e79",
    textColor: "#070b16",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.263.007c-3.121-.147-5.744 2.109-6.192 5.082-.018.138-.045.272-.067.405-.696 3.703-3.936 6.507-7.827 6.507-1.388 0-2.691-.356-3.825-.979a.2024.2024 0 0 0-.302.178V24H12v-8.999c0-1.656 1.338-3 2.987-3h2.988c3.382 0 6.103-2.817 5.97-6.244-.12-3.084-2.61-5.603-5.682-5.75" /></svg>
    ),
    label: "Render",
    desc: "Backend deployment, application hosting, environment variables, and service configuration."
  },
  {
    id: "vercel",
    key: "L",
    name: "Vercel",
    category: "Development & Deployment Tools",
    level: 90,
    bg: "#111111",
    darkBg: "#000000",
    textColor: "#ffffff",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 1L24 22H0L12 1z" />
      </svg>
    ),
    label: "Vercel",
    desc: "Frontend deployment, production builds, hosting, and environment configuration."
  },
  {
    id: "surge",
    key: "U",
    name: "Surge",
    category: "Development & Deployment Tools",
    level: 85,
    bg: "#00e887",
    darkBg: "#008f53",
    textColor: "#070b16",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M13 2L3 14h8l-2 8 10-12h-8l2-8z" />
      </svg>
    ),
    label: "Surge",
    desc: "Static website deployment, hosting, and publishing."
  },

  // Design, Analytics & Automation
  {
    id: "figma",
    key: "X",
    name: "Figma",
    category: "Design, Analytics & Automation",
    level: 88,
    bg: "#f24e1e",
    darkBg: "#a62803",
    textColor: "#ffffff",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M8 24c2.2 0 4-1.8 4-4v-4H8c-2.2 0-4 1.8-4 4s1.8 4 4 4zm0-16h4V0H8C5.8 0 4 1.8 4 4s1.8 4 4 4zm0 4h4v-4H8c-2.2 0-4 1.8-4 4s1.8 4 4 4zm8-8c-2.2 0-4 1.8-4 4s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4zm0 8c-2.2 0-4 1.8-4 4s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4z" />
      </svg>
    ),
    label: "Fig",
    desc: "Wireframing, interactive prototyping, UI/UX design, and interface layouts."
  },
  {
    id: "canva",
    key: "N",
    name: "Canva",
    category: "Design, Analytics & Automation",
    level: 90,
    bg: "#00c4cc",
    darkBg: "#00757a",
    textColor: "#ffffff",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 14.5a4.5 4.5 0 0 1-4.5-4.5c0-2.5 2-4.5 4.5-4.5a4.4 4.4 0 0 1 3.5 1.7l-1.4 1.2a2.6 2.6 0 0 0-2.1-1 2.6 2.6 0 1 0 2.5 3.2h-2.5v-1.8h4.4v.9a4.5 4.5 0 0 1-4.4 4.8z" />
      </svg>
    ),
    label: "Canva",
    desc: "Graphic design, presentation creation, visual content, and layout customization."
  },
  {
    id: "powerbi",
    key: "Q",
    name: "Power BI",
    category: "Design, Analytics & Automation",
    level: 80,
    bg: "#f2c811",
    darkBg: "#9e8100",
    textColor: "#070b16",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M4 14h3v8H4v-8zm5-4h3v12H9V10zm5-5h3v17h-3V5zm5-3h3v20h-3V2z" />
      </svg>
    ),
    label: "P-BI",
    desc: "Data visualization, interactive dashboards, data analysis, and report creation."
  },
  {
    id: "uipath",
    key: "Z",
    name: "UiPath",
    category: "Design, Analytics & Automation",
    level: 78,
    bg: "#fa4616",
    darkBg: "#9e2300",
    textColor: "#ffffff",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M0 7.882v8.235h8.235V7.882H0Zm.852.852h6.53v6.53H.852v-6.53Zm22.268.695c-.514 0-.886.345-.886.873 0 .511.36.878.886.878.518 0 .88-.359.88-.878 0-.521-.359-.873-.88-.873Zm-17.023.055a.501.501 0 0 0-.522.522c0 .302.22.509.522.509.302 0 .522-.206.522-.509a.501.501 0 0 0-.522-.522Zm17.023.102c.437 0 .716.278.716.716 0 .426-.274.712-.716.712-.426 0-.719-.271-.719-.712 0-.44.278-.716.719-.716Zm-.347.213v.988h.197v-.318h.14l.176.318h.22l-.186-.347a.32.32 0 0 0 .206-.311c0-.203-.159-.33-.374-.33h-.379Zm-3.74.002v4.468h.853v-1.774c0-.571.302-.914.804-.914s.763.33.763.838v1.85h.852v-1.946c0-.88-.619-1.45-1.409-1.45-.509 0-.818.192-1.01.515V9.801h-.853Zm3.937.157h.157c.115 0 .193.064.193.171 0 .118-.078.181-.193.181h-.157v-.352Zm-21.375.049v2.495c0 1.141.625 1.808 1.684 1.808 1.079 0 1.718-.681 1.718-1.808v-2.495h-.852v2.495c0 .646-.275 1.004-.846 1.004-.591 0-.852-.378-.852-1.004v-2.495h-.852Zm7.547 0v4.262h.852v-1.375h.77c.928 0 1.533-.543 1.533-1.457 0-.88-.591-1.43-1.533-1.43H9.142Zm7.809 0v.914h-.399v.722h.399v1.45c0 .791.35 1.176 1.161 1.176h.447v-.729h-.337c-.33 0-.419-.144-.419-.44v-1.457h.749v-.722h-.749v-.914h-.852Zm-6.957.687h.681c.488 0 .756.276.756.743 0 .502-.268.776-.756.776h-.681v-1.519Zm4.138.186c-.921 0-1.546.728-1.546 1.718 0 .997.639 1.712 1.546 1.712.537 0 .887-.193 1.086-.516v.475h.853v-3.348h-.853v.523c-.206-.344-.563-.564-1.086-.564Zm-8.461.041v3.348h.852v-3.348h-.852Zm8.661.701c.543 0 .886.399.886.976 0 .585-.364.963-.886.963-.578 0-.88-.406-.88-.963 0-.598.337-.976.88-.976Z" /></svg>
    ),
    label: "UiPath",
    desc: "Basic robotic process automation, workflow design, task automation, and process management."
  },

  // Testing & Documentation
  {
    id: "manual-testing",
    key: "1",
    name: "Manual Testing",
    category: "Testing & Documentation",
    level: 86,
    bg: "#a9791d",
    darkBg: "#74500e",
    textColor: "#ffffff",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="m7.5 12 3 3 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>,
    label: "Manual QA",
    desc: "Functional testing, regression testing, exploratory testing, and application validation."
  },
  {
    id: "test-cases",
    key: "2",
    name: "Test Case Writing",
    category: "Testing & Documentation",
    level: 82,
    bg: "#315b88",
    darkBg: "#1c3858",
    textColor: "#ffffff",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M7 3h8l4 4v14H7z" /><path d="M15 3v5h5M10 13h6m-6 4h6" /></svg>,
    label: "Test Cases",
    desc: "Test scenarios, test steps, expected results, and test documentation."
  },
  {
    id: "api-testing",
    key: "3",
    name: "API Testing (Postman)",
    category: "Testing & Documentation",
    level: 80,
    bg: "#ef6c3b",
    darkBg: "#a43d1a",
    textColor: "#ffffff",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="m9 8 6 8m0-8-6 8" /><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" /></svg>,
    label: "Postman",
    desc: "REST API testing, HTTP methods, request configuration, and response validation."
  },
  {
    id: "uat",
    key: "4",
    name: "User Acceptance Testing",
    category: "Testing & Documentation",
    level: 80,
    bg: "#4a7898",
    darkBg: "#294a63",
    textColor: "#ffffff",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3" /><path d="M3.5 19a5.5 5.5 0 0 1 11 0m2-7 2 2 3.5-4" /></svg>,
    label: "UAT",
    desc: "Requirement validation, feature verification, user feedback, and acceptance testing."
  },
  {
    id: "edge-cases",
    key: "5",
    name: "Edge Case Validation",
    category: "Testing & Documentation",
    level: 80,
    bg: "#9b6d27",
    darkBg: "#694618",
    textColor: "#ffffff",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3 2.8 19h18.4L12 3Z" /><path d="M12 9v4m0 3h.01" /></svg>,
    label: "Edge Cases",
    desc: "Boundary testing, input validation, negative testing, and error handling."
  },
  {
    id: "technical-documentation",
    name: "Technical Documentation",
    category: "Testing & Documentation",
    level: 78,
    bg: "#9b6d27",
    darkBg: "#694618",
    textColor: "#ffffff",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3h8l4 4v14H6zM14 3v5h5M9 12h6m-6 4h6" /></svg>,
    label: "Documentation",
    desc: "Writing clear technical documentation, including setup instructions, user guides, system diagrams, and project notes."
  }
];

const softSkillIcons = {
  "critical-thinking": <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6m-5 3h4m-5-6a6 6 0 1 1 6 0c-.8.6-1 1.2-1 2H10c0-.8-.2-1.4-1-2Z" /><path d="M12 2v2m8 6h2M2 10h2" /></svg>,
  "problem-solving": <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5m-12-10 1.5 1.5 3-3" /></svg>,
  creativity: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z" /><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" /></svg>,
  leadership: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m3 7 5 4 4-7 4 7 5-4-2 12H5L3 7Z" /><path d="M5 22h14" /></svg>,
  teamwork: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0m2-9a3 3 0 1 0-1-5.8M17 14a5 5 0 0 1 4 5" /></svg>,
  attention: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" /><circle cx="12" cy="12" r="2.5" /><path d="m17 17 1.5 1.5" /></svg>,
  "time-management": <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></svg>
};
const softSkillsData = [
  { id: "critical-thinking", name: "Critical Thinking", category: "Soft Skills", bg: "#61718d", darkBg: "#34435e", textColor: "#ffffff", svg: softSkillIcons["critical-thinking"], desc: "Analyzing situations, evaluating information, and making logical decisions." },
  { id: "problem-solving", name: "Problem-Solving", category: "Soft Skills", bg: "#315b88", darkBg: "#1c3858", textColor: "#ffffff", svg: softSkillIcons["problem-solving"], desc: "Identifying issues, weighing possible solutions, and resolving challenges." },
  { id: "creativity", name: "Creativity", category: "Soft Skills", bg: "#9a638c", darkBg: "#69405f", textColor: "#ffffff", svg: softSkillIcons["creativity"], desc: "Developing ideas, exploring approaches, and creating practical solutions." },
  { id: "leadership", name: "Leadership", category: "Soft Skills", bg: "#a9791d", darkBg: "#74500e", textColor: "#ffffff", svg: softSkillIcons["leadership"], desc: "Guiding team members, coordinating tasks, and contributing to team goals." },
  { id: "teamwork", name: "Teamwork", category: "Soft Skills", bg: "#537b83", darkBg: "#31535a", textColor: "#ffffff", svg: softSkillIcons["teamwork"], desc: "Collaborating with team members and contributing to shared objectives." },
  { id: "attention", name: "Attention to Detail", category: "Soft Skills", bg: "#8b6f47", darkBg: "#604b30", textColor: "#ffffff", svg: softSkillIcons["attention"], desc: "Maintaining accuracy, reviewing work, and identifying inconsistencies." },
  { id: "time-management", name: "Time Management", category: "Soft Skills", bg: "#537b83", darkBg: "#31535a", textColor: "#ffffff", svg: softSkillIcons["time-management"], desc: "Organizing tasks, prioritizing responsibilities, and meeting deadlines." }
];

const allSkillsData = techSkillsData;
const categoryList = [
  "All",
  "Programming Languages",
  "Frameworks & Libraries",
  "Databases",
  "Development & Deployment Tools",
  "Design, Analytics & Automation",
  "Systems & Networking",
  "Testing & Documentation"
];

const keycapInitialsById = {
  js: "JS",
  ts: "TS",
  react: "RJ",
  cpp: "C++",
  canva: "C",
  postgres: "PS",
  "manual-testing": "MT",
  "api-testing": "AT",
  "edge-cases": "EV"
};
const profileTextMarks = { cpp: "C++", ts: "TS", js: "JS", canva: "C" };
const getSkillInitials = (name) => {
  const parts = name.trim().split(/\s+/);
  return (parts.length > 1 ? parts.slice(0, 2).map((part) => part[0]).join("") : parts[0].slice(0, 2)).toUpperCase();
};
const TechStack = () => {
  const [selectedTech, setSelectedTech] = useState(() => techSkillsData.find((skill) => skill.id === "mongodb") || null);
  const [pressedKey, setPressedKey] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedSoftIndex, setSelectedSoftIndex] = useState(0);
  const [pressedMouse, setPressedMouse] = useState("");
  const [screenNonce, setScreenNonce] = useState(0);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  // Trigger entrance transitions when the section scrolls into view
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

  // Keyboard width follows the number of keys
  const keyCount = (activeCategory === "All" ? allSkillsData : allSkillsData.filter((item) => item.category === activeCategory)).length;
  // Keep the keyboard comfortably wide and let larger skill groups wrap into additional rows.
  const keyCols = keyCount <= 8 ? keyCount : Math.min(12, Math.ceil(keyCount / 2));

  // Filter keys according to active category tab
  const displayedKeys = activeCategory === "All"
    ? allSkillsData
    : allSkillsData.filter((item) => item.category === activeCategory);

  // Antique typewriter "clack": one shared AudioContext (browsers cap how many can exist)
  const audioCtxRef = useRef(null);
  const pressTimerRef = useRef(null);
  const mouseTimerRef = useRef(null);

  const playKeySound = useCallback(() => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") ctx.resume();
      const t = ctx.currentTime;

      // low thud
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(260, t);
      osc.frequency.exponentialRampToValueAtTime(70, t + 0.05);
      oscGain.gain.setValueAtTime(0.16, t);
      oscGain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
      osc.connect(oscGain);
      oscGain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.07);

      // bright metallic click
      const len = Math.floor(ctx.sampleRate * 0.03);
      const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const noise = ctx.createBufferSource();
      const filter = ctx.createBiquadFilter();
      const noiseGain = ctx.createGain();
      noise.buffer = buffer;
      filter.type = "highpass";
      filter.frequency.value = 2200;
      noiseGain.gain.value = 0.12;
      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      noise.start(t);
    } catch (err) {
      // Audio unavailable: fail silently
    }
  }, []);

  const handleKeyClick = useCallback((tech) => {
    setSelectedTech(tech);
    setScreenNonce((nonce) => nonce + 1);
    setPressedKey(tech.id);
    playKeySound();

    clearTimeout(pressTimerRef.current);
    pressTimerRef.current = setTimeout(() => {
      setPressedKey(null);
    }, 180);
  }, [playKeySound]);

  const handleSoftSkillClick = useCallback((direction) => {
    const nextIndex = (selectedSoftIndex + direction + softSkillsData.length) % softSkillsData.length;
    setSelectedSoftIndex(nextIndex);
    setSelectedTech(softSkillsData[nextIndex]);
    setScreenNonce((nonce) => nonce + 1);
    setPressedMouse(direction < 0 ? "left" : "right");
    clearTimeout(mouseTimerRef.current);
    mouseTimerRef.current = window.setTimeout(() => setPressedMouse(""), 180);
  }, [selectedSoftIndex]);

  const handleSkillNavigation = useCallback((direction) => {
    if (!selectedTech) return;
    const isSoftSkill = selectedTech.category === "Soft Skills";
    const skillList = isSoftSkill ? softSkillsData : allSkillsData;
    const currentIndex = skillList.findIndex((skill) => skill.id === selectedTech.id);
    if (currentIndex < 0) return;
    const nextIndex = (currentIndex + direction + skillList.length) % skillList.length;
    setSelectedTech(skillList[nextIndex]);
    if (isSoftSkill) setSelectedSoftIndex(nextIndex);
    setScreenNonce((nonce) => nonce + 1);
  }, [selectedTech]);
  // Clear timers and close audio on unmount
  useEffect(() => () => {
    clearTimeout(pressTimerRef.current);
    clearTimeout(mouseTimerRef.current);
    if (audioCtxRef.current) {
      audioCtxRef.current.close();
      audioCtxRef.current = null; // StrictMode remounts: make sure a fresh context is created
    }
  }, []);

  // Physical keyboard listener
  useEffect(() => {
    const handlePhysicalKeyPress = (e) => {
      if (e.target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      const char = e.key.toUpperCase();
      const matchedTech = allSkillsData.find((item) => item.key === char);

      if (matchedTech) {
        handleKeyClick(matchedTech);
      }
    };

    window.addEventListener("keydown", handlePhysicalKeyPress);
    return () => window.removeEventListener("keydown", handlePhysicalKeyPress);
  }, [handleKeyClick]);

  return (
    <section ref={sectionRef} className={"techstack-section-wrapper" + (visible ? " is-visible" : "")} id="skills">
      <GoldButterflies />
      {/* DAMASK WALLPAPER + FLOATING GOLD DUST */}
      <GoldGlitterBackdrop />
      <SectionCorners />
      <div className="mansion-decor" aria-hidden="true">
        <div className="mansion-curtain left" />
        <div className="mansion-curtain right" />
        <div className="mansion-valance" />
      </div>

      <div className="container techstack-inner-container">
        {/* CENTERED SECTION HEADER */}
        <div className="section-title-wrapper centered-tech-header reveal reveal-1">
          <h2 className="section-header">MY SKILLS</h2>
          <span className="keyboard-hint-badge">Choose a technical skill on the keyboard or use the mouse to browse soft skills.</span>
        </div>

        {/* CATEGORY FILTER PILLS */}
        <div className="tech-category-pills reveal reveal-2">
          {categoryList.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`category-pill-btn vintage-tab ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="workstation-stage reveal reveal-3">
          <div className="skill-screen-slot">
            {!selectedTech && <div className="skill-screen-placeholder">Select a skill to reveal its details</div>}
            {selectedTech && (
              <div key={screenNonce} className="skill-screen-display glitch-screen" role="status" aria-live="polite">
                <div className="skill-screen-topline"><span>SKILL PROFILE</span><button type="button" className="skill-screen-close" onClick={() => setSelectedTech(null)} aria-label="Close skill details">×</button></div>
                <div className="skill-screen-content">
                  <div className="skill-screen-icon" style={{ backgroundColor: selectedTech.bg || "#315b88", color: selectedTech.textColor || "#f4d98c" }}>{profileTextMarks[selectedTech.id] ? <span className="skill-profile-text-mark">{profileTextMarks[selectedTech.id]}</span> : selectedTech.svg || selectedTech.icon}</div>
                  <div><span className="monitor-category">{selectedTech.category}</span><h3 className="monitor-tech-name">{selectedTech.name}</h3><p className="monitor-tech-desc">{selectedTech.desc}</p></div>
                </div>
                <div className="skill-screen-navigation"><button type="button" className="skill-screen-nav-button" onClick={() => handleSkillNavigation(-1)} aria-label="Previous skill">‹ Previous</button><button type="button" className="skill-screen-nav-button" onClick={() => handleSkillNavigation(1)} aria-label="Next skill">Next ›</button></div><div className="skill-screen-footer"><span>CHESCA/SKILLS</span><span>{selectedTech.key ? "KEY [" + selectedTech.key + "]" : "SOFT SKILL"}</span></div>
              </div>
            )}
          </div>
          <div className="workspace-tech-container">
            <div className="keyboard-side-wrapper">
              <div className="keyboard-frame-3d-isometric">
                <div className="keyboard-base-plate">
                  <span className="plate-rivet r1" /><span className="plate-rivet r2" /><span className="plate-rivet r3" /><span className="plate-rivet r4" />
                  <div className="typewriter-head">
                    <span className="platen-knob left" />
                    <div className="paper-slot">
                      <div className="paper-sheet">
                        <span key={screenNonce} className="paper-typed" style={{ "--ch": (selectedTech ? selectedTech.name : "Select a skill").length }}>
                          {selectedTech ? selectedTech.name : "Select a skill"}
                        </span>
                      </div>
                    </div>
                    <span className="platen-knob right" />
                  </div>
                  <div className="keycaps-grid" style={{ "--cols": keyCols }}>
                    {displayedKeys.map((tech, idx) => {
                      const isPressed = pressedKey === tech.id;
                      const isSelected = selectedTech?.id === tech.id;
                      return (
                        <button key={tech.id} type="button" className={"keycap-3d " + (isPressed ? "pressed " : "") + (isSelected ? "selected" : "")} style={{ "--i": idx, "--key-color": tech.bg, "--key-dark-color": tech.darkBg, "--text-color": tech.textColor }} onClick={() => handleKeyClick(tech)} aria-label={"View details for " + tech.name} title={tech.name}>
                          <span className="keycap-tooltip">{tech.name}</span>
                          <div className="keycap-top"><span className="keycap-svg-label">{profileTextMarks[tech.id] ? <span className="keycap-initials">{profileTextMarks[tech.id]}</span> : tech.svg || tech.icon || <span className="keycap-initials">{keycapInitialsById[tech.id] || getSkillInitials(tech.name)}</span>}</span></div>
                        </button>
                      );
                    })}
                  </div>
                  <div className="maker-plaque" aria-hidden="true">Technical &middot; Skills &middot;</div>
                </div>
              </div>
            </div>
            <div className="workstation-mouse-wrap">
              <span className="mouse-hover-label">Soft Skills</span>
              <div className="workstation-mouse" aria-label="Soft skills navigation">
                <button type="button" className={"mouse-button mouse-button-left " + (pressedMouse === "left" ? "pressed" : "")} onClick={() => handleSoftSkillClick(-1)} aria-label="Previous soft skill"><span>‹</span></button>
                <span className="mouse-wheel"></span>
                <button type="button" className={"mouse-button mouse-button-right " + (pressedMouse === "right" ? "pressed" : "")} onClick={() => handleSoftSkillClick(1)} aria-label="Next soft skill"><span>›</span></button>
                <span className="mouse-logo"><OrnateMouseCrest /></span>
              </div>
              <span className="mouse-caption">SOFT SKILLS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
