import React from 'react';
import { Link } from 'react-router-dom';
import { FaSchool, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaHeart } from 'react-icons/fa';
import '../../styles/footer.css';

export default function Footer() {
  return (
    <footer className="glass-footer no-print">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Logo & Slogan */}
          <div className="footer-col brand-col">
            <Link to="/" className="footer-logo">
              <div className="footer-logo-icon">
                <FaSchool />
              </div>
              <span className="logo-text text-white">
                FirstCry <span className="logo-highlight">Intellitots</span>
              </span>
            </Link>
            <p className="footer-desc">
              Fostering creativity, cognitive growth, and lifelong learning in a secure, premium Glassmorphism preschool and daycare environment.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-col Links-col">
            <h4 className="footer-title">Explore</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/centres">Search Centres</Link></li>
              <li><Link to="/booking">Book a Visit</Link></li>
              <li><Link to="/booked-slots">Booked Slots</Link></li>
              <li><Link to="/account">Account</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="footer-col contact-col">
            <h4 className="footer-title">Contact Us</h4>
            <ul className="footer-contact-list">
              <li>
                <FaMapMarkerAlt className="contact-icon" />
                <span>Head Office: Sector 3, HSR Layout, Bangalore, Karnataka - 560102</span>
              </li>
              <li>
                <FaPhoneAlt className="contact-icon" />
                <a href="tel:1800-123-4567">1800 123 4567</a>
              </li>
              <li>
                <FaEnvelope className="contact-icon" />
                <a href="mailto:info.intellitots@firstcry.com">info.intellitots@firstcry.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            &copy; {new Date().getFullYear()} FirstCry Intellitots. All rights reserved.
          </p>
          <p className="made-by">
            Made with <FaHeart className="heart-icon" /> for preschool education.
          </p>
        </div>
      </div>
    </footer>
  );
}
