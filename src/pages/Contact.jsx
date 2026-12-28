import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { FiInstagram, FiFacebook } from 'react-icons/fi';
import { BUSINESS } from '../data/menuData';
import { PAGE_BANNERS } from '../utils/menuImages';
import './Contact.css';

function XLogo({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Contact() {
  return (
    <div className="contact-page">
      <header
        className="page-hero-banner"
        style={{ backgroundImage: `url(${PAGE_BANNERS.contact})` }}
      >
        <span className="eyebrow eyebrow-light">Find Us</span>
        <h1>Contact Us</h1>
        <p>Visit us at {BUSINESS.location}, {BUSINESS.city}.</p>
      </header>

      <div className="contact-container">
        <div className="info-section">
          <div className="contact-info-card">
            <span className="contact-icon-wrap">
              <MapPin size={18} strokeWidth={2} />
            </span>
            <div>
              <h3>Location</h3>
              <p>{BUSINESS.location}</p>
              <p className="small">{BUSINESS.city}</p>
            </div>
          </div>
          <div className="contact-info-card">
            <span className="contact-icon-wrap">
              <Clock size={18} strokeWidth={2} />
            </span>
            <div>
              <h3>Opening Hours</h3>
              <p>{BUSINESS.hours}</p>
              <p className="small">Breakfast served all day</p>
            </div>
          </div>
          <div className="contact-info-card">
            <span className="contact-icon-wrap">
              <Phone size={18} strokeWidth={2} />
            </span>
            <div>
              <h3>Phone</h3>
              <a href={`tel:${BUSINESS.phone.replace(/\s+/g, '')}`}>{BUSINESS.phone}</a>
            </div>
          </div>
          <div className="contact-info-card">
            <span className="contact-icon-wrap">
              <Mail size={18} strokeWidth={2} />
            </span>
            <div>
              <h3>Email</h3>
              <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
              <p className="small">General &amp; recruitment enquiries</p>
            </div>
          </div>
        </div>

        <div className="map-section">
          <div className="map-placeholder">
            <div className="map-pin-pulse" />
            <div className="map-pin">
              <MapPin size={22} strokeWidth={2.2} />
            </div>
            <div className="map-label-card">
              <strong>Cafe Bistro</strong>
              <span>{BUSINESS.location}</span>
            </div>
          </div>
        </div>
      </div>

      <section className="social-section">
        <span className="eyebrow">Stay Connected</span>
        <h2>Follow Us</h2>
        <div className="contact-social-links">
          <a href="https://instagram.com/cafebistro.nrb" target="_blank" rel="noopener noreferrer" className="contact-social-link">
            <FiInstagram size={20} />
            <span>Instagram</span>
          </a>
          <a href="https://facebook.com/cafebistro.nrb" target="_blank" rel="noopener noreferrer" className="contact-social-link">
            <FiFacebook size={20} />
            <span>Facebook</span>
          </a>
          <a href="https://x.com/cafebistronai" target="_blank" rel="noopener noreferrer" className="contact-social-link">
            <XLogo size={18} />
            <span>X</span>
          </a>
        </div>
      </section>
    </div>
  );
}
