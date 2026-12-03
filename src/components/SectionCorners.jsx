import React from "react";

const positions = ["tl", "tr", "bl", "br"];

const SectionCorners = () => (
  <div className="section-corners" aria-hidden="true">
    {positions.map((position) => (
      <svg className={`section-corner ${position}`} viewBox="0 0 100 100" key={position}>
        <path d="M4 96V32C4 15 15 4 32 4h64" fill="none" stroke="currentColor" strokeWidth="2.4" />
        <path d="M14 96V38c0-13 11-24 24-24h58" fill="none" stroke="currentColor" strokeWidth="1" />
        <path d="M26 26c16 0 24 9 24 24-16 0-24-9-24-24z" fill="currentColor" />
        <path d="M52 22c10-4 20 0 26 9M22 52c-4 10 0 20 9 26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="82" cy="34" r="3" fill="currentColor" />
        <circle cx="34" cy="82" r="3" fill="currentColor" />
        <path d="M8 8h8l-8 8z" fill="currentColor" />
      </svg>
    ))}
  </div>
);

export default SectionCorners;
