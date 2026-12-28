import { Link } from 'react-router-dom';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';
import { FiInstagram, FiFacebook } from 'react-icons/fi';
import { BUSINESS } from '../data/menuData';
import { LOGO_IMAGE } from '../utils/menuImages';
import './Footer.css';

function XLogo({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <div className="footer-brand-row">
            <img src={LOGO_IMAGE} alt="Cafe Bistro logo" className="footer-logo-img" />
            <span className="footer-brand-name">Cafe Bistro</span>
          </div>
          <p className="brand-note">
            Good food. Great moments. Always welcoming. Crafting freshly prepared favourites and specialty coffee in Nairobi since {BUSINESS.established}.
          </p>
        </div>

        <div className="footer-section">
          <h3>Visit Us</h3>
          <p className="footer-contact-row">
            <MapPin size={15} strokeWidth={1.8} className="footer-icon" />
            <span>{BUSINESS.location}, {BUSINESS.city}</span>
          </p>
          <p className="footer-contact-row">
            <Clock size={15} strokeWidth={1.8} className="footer-icon" />
            <span>{BUSINESS.hours}</span>
          </p>
          <p className="footer-contact-row">
            <Phone size={15} strokeWidth={1.8} className="footer-icon" />
            <a href={`tel:${BUSINESS.phone.replace(/\s+/g, '')}`}>{BUSINESS.phone}</a>
          </p>
          <p className="footer-contact-row">
            <Mail size={15} strokeWidth={1.8} className="footer-icon" />
            <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul className="link-list">
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/order-online">Order Online</Link></li>
            <li><Link to="/reservations">Reservations</Link></li>
            <li><Link to="/our-story">Our Story</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/our-team">Our Team</Link></li>
            <li><Link to="/careers">Careers</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Follow</h3>
          <p className="footer-social-note">Stay up to date with seasonal dishes and daily brews.</p>
          <div className="social-links">
            <a
              href="https://instagram.com/cafebistro.nrb"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Cafe Bistro on Instagram"
            >
              <FiInstagram size={18} />
            </a>
            <a
              href="https://facebook.com/cafebistro.nrb"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Cafe Bistro on Facebook"
            >
              <FiFacebook size={18} />
            </a>
            <a
              href="https://x.com/cafebistronai"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Cafe Bistro on X"
            >
              <XLogo size={16} />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Cafe Bistro. All rights reserved.</p>
        <p className="disclaimer">
          Demonstration website — menu prices and availability are reference values subject to confirmation.
        </p>
      </div>
    </footer>
  );
}
