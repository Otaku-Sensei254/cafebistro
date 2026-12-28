import { useState } from 'react';
import { Coffee, Briefcase, CheckCircle2 } from 'lucide-react';
import { CAREERS } from '../data/menuData';
import { PAGE_BANNERS } from '../utils/menuImages';
import './Careers.css';

export default function Careers() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="careers-page">
        <header
          className="page-hero-banner"
          style={{ backgroundImage: `url(${PAGE_BANNERS.careers})` }}
        >
          <span className="eyebrow eyebrow-light">Join Our Team</span>
          <h1>Careers</h1>
          <p>Build your hospitality career at Cafe Bistro.</p>
        </header>
        <div className="careers-confirmation">
          <div className="careers-success-mark">
            <CheckCircle2 size={38} strokeWidth={2.2} />
          </div>
          <h2>Application Received</h2>
          <p>Thank you for your interest in joining Cafe Bistro. We will review your application and get in touch.</p>
          <button type="button" className="btn-primary" onClick={() => setSubmitted(false)}>
            Submit Another Application
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="careers-page">
      <header
        className="page-hero-banner"
        style={{ backgroundImage: `url(${PAGE_BANNERS.careers})` }}
      >
        <span className="eyebrow eyebrow-light">Join Our Team</span>
        <h1>Careers</h1>
        <p>{CAREERS.intro}</p>
      </header>

      <div className="careers-container">
        <div className="positions-section">
          <h2>Open Positions</h2>
          <div className="position-list">
            {CAREERS.positions.map((pos) => (
              <div key={pos} className="position-item">
                <div className="position-left">
                  <span className="position-icon">
                    <Briefcase size={16} strokeWidth={2} />
                  </span>
                  <span className="position-name">{pos}</span>
                </div>
                <span className="position-status">Nairobi, Kenya</span>
              </div>
            ))}
          </div>
          <div className="apply-note">
            <p>Interested candidates can also send their CV and cover letter directly to:</p>
            <a href={`mailto:${CAREERS.email}`} className="email-link">{CAREERS.email}</a>
          </div>
        </div>

        <div className="apply-card">
          <div className="apply-icon">
            <Coffee size={20} strokeWidth={2} />
          </div>
          <h2>Apply Now</h2>
          <p>Tell us about yourself and the role you are interested in.</p>

          <form
            className="apply-form"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <div className="form-group">
              <label htmlFor="career-name">Full Name</label>
              <input id="career-name" type="text" placeholder="Your name" required />
            </div>
            <div className="form-group">
              <label htmlFor="career-email">Email Address</label>
              <input id="career-email" type="email" placeholder="you@example.com" required />
            </div>
            <div className="form-group">
              <label htmlFor="career-phone">Phone Number</label>
              <input id="career-phone" type="tel" placeholder="07XX XXX XXX" required />
            </div>
            <div className="form-group">
              <label htmlFor="career-role">Position Applying For</label>
              <select id="career-role" required defaultValue="">
                <option value="" disabled>Select a position</option>
                {CAREERS.positions.map((pos) => (
                  <option key={pos} value={pos}>{pos}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="career-cover">Message / Cover Letter</label>
              <textarea id="career-cover" rows={4} placeholder="Share your experience and availability..." required />
            </div>
            <button type="submit" className="btn-primary btn-full">Send Application</button>
          </form>

          <p className="careers-form-note">
            Applications are simulated in this demo. Send your CV directly to {CAREERS.email}.
          </p>
        </div>
      </div>
    </div>
  );
}
