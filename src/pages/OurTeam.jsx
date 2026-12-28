import { ChefHat, Coffee, Users, Mail, Phone, MapPin, Clock } from 'lucide-react';
import { BUSINESS, TEAM } from '../data/menuData';
import { PAGE_BANNERS } from '../utils/menuImages';
import './OurTeam.css';

const ROLE_ICONS = [ChefHat, Coffee, Users];
const ROLE_GRADIENTS = [
  'linear-gradient(135deg, #f3e4cf 0%, #dfc19a 100%)',
  'linear-gradient(135deg, #e7d9ca 0%, #c8ad93 100%)',
  'linear-gradient(135deg, #e4eadc 0%, #c2cfa8 100%)',
];

export default function OurTeam() {
  return (
    <div className="team-page">
      <header
        className="page-hero-banner"
        style={{ backgroundImage: `url(${PAGE_BANNERS.ourTeam})` }}
      >
        <span className="eyebrow eyebrow-light">People Behind The Craft</span>
        <h1>Our Team</h1>
        <p>The dedicated people behind your favourite meals and coffee at Cafe Bistro.</p>
      </header>

      <div className="team-grid">
        {TEAM.map((member, i) => {
          const Icon = ROLE_ICONS[i % ROLE_ICONS.length];
          return (
            <article key={i} className="team-card">
              <div className="team-image" style={{ background: ROLE_GRADIENTS[i % ROLE_GRADIENTS.length] }}>
                <div className="team-icon-orb">
                  <Icon size={34} strokeWidth={1.6} />
                </div>
              </div>
              <div className="team-content">
                <span className="team-role">{member.role}</span>
                <h3>{member.name}</h3>
                <p>{member.bio}</p>
              </div>
            </article>
          );
        })}
      </div>

      <section className="team-contact-card">
        <span className="eyebrow">Say Hello</span>
        <h2>Get in Touch</h2>
        <p>Have a question, feedback or want to join the team?</p>
        <div className="team-contact-details">
          <div className="team-contact-item">
            <Phone size={17} strokeWidth={2} />
            <a href={`tel:${BUSINESS.phone.replace(/\s+/g, '')}`}>{BUSINESS.phone}</a>
          </div>
          <div className="team-contact-item">
            <Mail size={17} strokeWidth={2} />
            <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
          </div>
          <div className="team-contact-item">
            <MapPin size={17} strokeWidth={2} />
            <span>{BUSINESS.location}, {BUSINESS.city}</span>
          </div>
          <div className="team-contact-item">
            <Clock size={17} strokeWidth={2} />
            <span>{BUSINESS.hours}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
