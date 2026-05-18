import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <p className="footer-copy">© {new Date().getFullYear()} StudySync AI. Empowering student focus and productivity.</p>
        <div className="footer-links">
          <span className="footer-link-item">Privacy Policy</span>
          <span className="footer-link-item">Terms of Service</span>
          <span className="footer-link-item">Help Center</span>
        </div>
      </div>
    </footer>
  );
}
