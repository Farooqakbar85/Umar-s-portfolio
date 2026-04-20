import { useState } from "react";
import "./Footer.css";

export default function Footer() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // In production, wire up to an email service like EmailJS or Formspree
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-left">
          <span className="section-label" style={{ color: "var(--gold)" }}>Contact</span>
          <h2 className="footer-title">Let's Connect</h2>
          <p className="footer-desc">
            Interested in collaboration, data sharing, or research discussions? 
            I welcome connections with fellow researchers and practitioners.
          </p>

          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <div>
                <div className="contact-label">Address</div>
                <div className="contact-value">391 Agricultural Hall<br />Stillwater, OK 74078, USA</div>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📧</span>
              <div>
                <div className="contact-label">Email</div>
                <a href="mailto:umar.akbar@okstate.edu" className="contact-value contact-link">
                  umar.akbar@okstate.edu
                </a>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">🏛️</span>
              <div>
                <div className="contact-label">Department</div>
                <div className="contact-value">Biosystems &amp; Agricultural Engineering<br />Oklahoma State University</div>
              </div>
            </div>
          </div>

          <div className="social-links">
            <a href="https://scholar.google.com/citations?user=jVmsQrQAAAAJ&hl=en" target="_blank" rel="noreferrer" className="social-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M5.242 13.769 0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z"/></svg>
              Scholar
            </a>
            <a href="https://orcid.org/0009-0001-4540-2682" target="_blank" rel="noreferrer" className="social-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.016-5.325 5.016h-3.919V7.416zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722 0-2.016-1.284-3.722-4.097-3.722h-2.222z"/></svg>
              ORCID
            </a>
            <a href="https://www.linkedin.com/in/mumar-akbar" target="_blank" rel="noreferrer" className="social-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              LinkedIn
            </a>
          </div>
        </div>

        <div className="footer-right">
          <form className="contact-form" onSubmit={handleSubmit}>
            <h3 className="form-title">Send a Message</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Name</label>
                <input type="text" placeholder="Your name" required
                  value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="your@email.com" required
                  value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
              </div>
            </div>
            <div className="form-group">
              <label>Subject</label>
              <input type="text" placeholder="Research collaboration, data request..."
                value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea rows="5" placeholder="Tell me about your research or inquiry..." required
                value={form.message} onChange={e => setForm({...form, message: e.target.value})} />
            </div>
            <button type="submit" className="form-submit">
              {sent ? "✓ Message Sent!" : "Send Message →"}
            </button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <span>© 2025 Muhammad Umar Akbar, Ph.D. · Oklahoma State University</span>
          <span>Built with React · Stillwater, OK</span>
        </div>
      </div>
    </footer>
  );
}
