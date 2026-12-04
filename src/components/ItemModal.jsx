import React, { useEffect } from "react";
import { getResponsiveImageProps } from "../imageAssets";

const ItemModal = ({ item, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (item) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const isLandscapeProfile = item.type === "hero-profile" || item.aspect === "1b1";

  return (
    <div className="modal-overlay" onClick={onClose}>
      {isLandscapeProfile ? (
        /* LANDSCAPE MODAL WINDOW WITH 1:1 PICTURE */
        <div className="modal-content modal-landscape-container" onClick={(e) => e.stopPropagation()}>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close modal">
            ×
          </button>

          {/* LEFT: 1:1 SQUARE PICTURE */}
          <div className="modal-1b1-img-wrapper">
            <img src={item.image} {...getResponsiveImageProps(item.image, "(max-width: 700px) 92vw, 480px")} alt={item.title} className="modal-1b1-img" decoding="async" />
          </div>

          {/* RIGHT: DETAILED PROFILE INFORMATION */}
          <div className="modal-landscape-info">
            <span className="modal-category">{item.category}</span>
            <h3 className="modal-profile-title">{item.title}</h3>
            <p className="modal-desc">{item.description}</p>

            {/* Details Key-Value Grid */}
            {item.details && (
              <div className="modal-details-grid">
                {item.details.map((dt, idx) => (
                  <div key={idx} className="detail-grid-item">
                    <span className="detail-label">{dt.label}:</span>
                    <span className="detail-value">{dt.value}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Skills Badges Tag Row */}
            {item.skills && (
              <div className="modal-skills-row">
                {item.skills.map((sk, idx) => (
                  <span key={idx} className="modal-skill-tag">
                    {sk}
                  </span>
                ))}
              </div>
            )}

            <div className="modal-action-row">
              <a href="#contact" className="modal-cta-btn" onClick={onClose}>
                <span>Get in Touch</span>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </a>
              {item.type === "hero-profile" && (
                <>
                  <a href="#about" className="modal-cta-btn" onClick={onClose}>About Me</a>
                  <a href="/Resume_Arriola_A.pdf" className="modal-cta-btn modal-cta-secondary" download="Resume_Arriola_A.pdf" onClick={onClose}>
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 17v3h14v-3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>Resume</span>
                  </a>
                </>
              )}
              <button type="button" className="modal-close-btn" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* STANDARD MODAL WINDOW */
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close modal">
            ×
          </button>
          <img src={item.image} {...getResponsiveImageProps(item.image, "(max-width: 700px) 92vw, 760px")} alt={item.title} className="modal-img" decoding="async" />
          <span className="modal-category">{item.category}</span>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>
      )}
    </div>
  );
};

export default ItemModal;



