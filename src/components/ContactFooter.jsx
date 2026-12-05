import React, { useState } from "react";
import GoldGlitterBackdrop from "./GoldGlitterBackdrop";

const ContactFooter = () => {
  const currentYear = new Date().getFullYear();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();
    const honeyValue = e.currentTarget.elements.namedItem("botcheck")?.checked ? "true" : "";

    if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError("Enter your name, a valid email address, and a message.");
      return;
    }

    setFormError("");
    const savedData = { name, email, message };
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    const accessKey = process.env.REACT_APP_WEB3FORMS_ACCESS_KEY;
    const sendMessage = async () => {
      let response;
      if (accessKey) {
        const payload = new FormData();
        payload.append("access_key", accessKey);
        payload.append("name", name);
        payload.append("email", email);
        payload.append("message", message);
        payload.append("subject", `Portfolio message from ${name}`);
        if (honeyValue) payload.append("botcheck", honeyValue);
        response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { Accept: "application/json" },
          body: payload,
          signal: controller.signal
        });
      } else {
        // Keep the existing form working until the Web3Forms key is added in Vercel.
        const payload = new URLSearchParams({
          name,
          email,
          message,
          _subject: `Portfolio message from ${name}`,
          _template: "table",
          _url: `${window.location.origin}${window.location.pathname}`,
          _captcha: "false",
          _honey: honeyValue
        });
        response = await fetch("https://formsubmit.co/ajax/arriolaanafranczesca@gmail.com", {
          method: "POST",
          headers: { Accept: "application/json" },
          body: payload,
          signal: controller.signal
        });
      }

      const result = await response.json().catch(() => ({}));
      if (!response.ok || (result.success !== true && result.success !== "true")) {
        throw new Error(result.body?.message || result.message || `Email service error (${response.status}).`);
      }
    };

    sendMessage()
      .catch((error) => {
        setSubmitted(false);
        setFormData(savedData);
        const reason = error.name === "AbortError"
          ? "The email service timed out. Please try again."
          : error.message || "The email service rejected the message.";
        setFormError(`${reason} You can also email arriolaanafranczesca@gmail.com directly.`);
      })
      .finally(() => clearTimeout(timeout));
  };

  return (
    <footer className="contact-footer" id="contact">
      <GoldGlitterBackdrop />
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-subtitle">CONNECT WITH ME</span>
          <h2 className="section-header">GET IN TOUCH</h2>
        </div>

        {/* ── Contact Form ── */}
        <div className="contact-form-wrapper">
          {submitted ? (
            <div className="contact-success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <p>Your message has been sent. Thank you for reaching out! I will get back to you soon.</p>
              <button
                className="contact-form-btn"
                onClick={() => setSubmitted(false)}
              >
                Send Another
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <input type="checkbox" name="botcheck" tabIndex="-1" aria-hidden="true" style={{ display: "none" }} />
              <div className="contact-form-row">
                <div className="contact-form-group">
                  <label htmlFor="cf-name">Name</label>
                  <input
                    id="cf-name"
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="contact-form-group">
                  <label htmlFor="cf-email">Email</label>
                  <input
                    id="cf-email"
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="contact-form-group">
                <label htmlFor="cf-message">Message</label>
                <textarea
                  id="cf-message"
                  name="message"
                  rows="4"
                  placeholder="What would you like to say?"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>
              {formError && <p className="contact-form-error" role="alert">{formError}</p>}
              <button type="submit" className="contact-form-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
                Send Message
              </button>
            </form>
          )}
        </div>

        <div className="contact-divider">
          <span>or reach me directly</span>
        </div>

        <div className="contact-links">
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=arriolaanafranczesca%40gmail.com"
            className="contact-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Email Ana"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            <span>arriolaanafranczesca@gmail.com</span>
          </a>

          <a
            href="tel:+639927400293"
            className="contact-link"
            aria-label="Call Chesca"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
            <span>+63 992 740 0293</span>
          </a>
          <a
            href="https://www.linkedin.com/in/ana-franczesca-arriola-053733408/"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
            aria-label="LinkedIn Profile"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M5 3.5A1.5 1.5 0 1 1 5 6.5a1.5 1.5 0 0 1 0-3ZM3.8 9h2.4v11H3.8zm5 0h2.3v1.5h.1a3.5 3.5 0 0 1 3.2-1.8c3.4 0 4 2.2 4 5V20H16v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V20H8.8z" />
            </svg>
            <span>LinkedIn Profile</span>
          </a>
        </div>

        <p className="copyright">
          © {currentYear} Ana Franczesca Arriola. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default ContactFooter;




