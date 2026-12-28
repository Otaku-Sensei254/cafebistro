import { Clock, MapPin, Coffee } from 'lucide-react';
import { BUSINESS, ABOUT } from '../data/menuData';
import { MENU_HERO_IMAGE, PAGE_BANNERS } from '../utils/menuImages';
import './OurStory.css';

export default function OurStory() {
  return (
    <div className="story-page">
      <header
        className="page-hero-banner"
        style={{ backgroundImage: `url(${PAGE_BANNERS.ourStory})` }}
      >
        <span className="eyebrow eyebrow-light">Since {BUSINESS.established}</span>
        <h1>Our Story</h1>
        <p>Since 2015, Cafe Bistro has been a gathering place for great food, coffee and conversation in Nairobi.</p>
      </header>

      <section className="timeline">
        <h2 className="story-section-title">Our Journey</h2>
        <div className="timeline-list">
          {ABOUT.timeline.map((milestone) => (
            <div key={milestone.year} className="timeline-item">
              <div className="timeline-marker">
                {milestone.year === 'Present' ? 'Now' : milestone.year}
              </div>
              <div className="timeline-content">
                <h3>{milestone.year === 'Present' ? 'Today' : milestone.year.toString()}</h3>
                <p>{milestone.event}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="summary-section">
        <div className="summary-inner">
          <div className="summary-content">
            <span className="eyebrow">Hospitality First</span>
            <h2>Our Promise</h2>
            <p>{ABOUT.summary}</p>
            <div className="highlight-list">
              <div className="highlight-item">
                <span className="highlight-icon-wrap">
                  <Coffee size={17} strokeWidth={2} />
                </span>
                <span>Quality ingredients sourced with care</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-icon-wrap">
                  <Clock size={17} strokeWidth={2} />
                </span>
                <span>Open daily, {BUSINESS.hours}</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-icon-wrap">
                  <MapPin size={17} strokeWidth={2} />
                </span>
                <span>{BUSINESS.location}, {BUSINESS.city}</span>
              </div>
            </div>
          </div>

          <div className="summary-photo-card">
            <img
              src={MENU_HERO_IMAGE}
              alt="Inside Cafe Bistro dining room and bakery counter"
              className="summary-photo"
              loading="lazy"
            />
            <div className="summary-photo-overlay">
              <strong>Crafted Every Morning</strong>
              <p>
                From our first espresso shot at 6:00 AM to late dinner plates, every dish is made fresh in a warm, welcoming space.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
