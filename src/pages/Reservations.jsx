import { useState } from 'react';
import { Clock, MapPin, Phone, CheckCircle2, AlertCircle } from 'lucide-react';
import { BUSINESS } from '../data/menuData';
import { PAGE_BANNERS } from '../utils/menuImages';
import SlideCommit from '../components/SlideCommit';
import './Reservations.css';

export default function Reservations() {
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    guests: '2',
    occasion: 'casual',
    requests: '',
  });

  const todayStr = new Date().toISOString().split('T')[0];

  const handleChange = (key) => (e) => {
    setFormError('');
    setFormData((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const handleConfirmBooking = () => {
    if (!formData.name.trim() || !formData.phone.trim() || !formData.date || !formData.time) {
      const msg = 'Please enter your name, phone number, date, and preferred time before sliding to confirm.';
      setFormError(msg);
      return Promise.reject(new Error(msg));
    }
    setFormError('');
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, 850);
    });
  };

  const handleBookingDone = () => {
    setTimeout(() => {
      setSubmitted(true);
    }, 650);
  };

  if (submitted) {
    return (
      <div className="reservation-page">
        <header
          className="page-hero-banner"
          style={{ backgroundImage: `url(${PAGE_BANNERS.reservations})` }}
        >
          <span className="eyebrow eyebrow-light">Table Booking</span>
          <h1>Reservation Request</h1>
          <p>We will review your request and confirm shortly.</p>
        </header>
        <div className="res-confirmation">
          <div className="res-success-mark">
            <CheckCircle2 size={38} strokeWidth={2.2} />
          </div>
          <h2>Request Received</h2>
          <p>
            Thank you, <strong>{formData.name}</strong>. Your table request for{' '}
            <strong>{formData.guests} guest{formData.guests === '1' ? '' : 's'}</strong> on{' '}
            <strong>{formData.date}</strong> at <strong>{formData.time}</strong> has been submitted.
          </p>
          <p className="status-note">Status: Pending confirmation from Cafe Bistro staff.</p>
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              setSubmitted(false);
              setFormData({
                name: '',
                phone: '',
                email: '',
                date: '',
                time: '',
                guests: '2',
                occasion: 'casual',
                requests: '',
              });
            }}
          >
            Make Another Reservation
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="reservation-page">
      <header
        className="page-hero-banner"
        style={{ backgroundImage: `url(${PAGE_BANNERS.reservations})` }}
      >
        <span className="eyebrow eyebrow-light">Book Your Table</span>
        <h1>Reserve a Table</h1>
        <p>Request a table at Cafe Bistro. Slide to confirm and our team will respond promptly.</p>
      </header>

      <div className="reservation-container">
        <div className="info-panel">
          <div className="info-card">
            <span className="info-icon-wrap">
              <Clock size={18} strokeWidth={2} />
            </span>
            <div>
              <h3>Opening Hours</h3>
              <p>{BUSINESS.hours}</p>
              <p className="small">Breakfast served all day</p>
            </div>
          </div>
          <div className="info-card">
            <span className="info-icon-wrap">
              <MapPin size={18} strokeWidth={2} />
            </span>
            <div>
              <h3>Location</h3>
              <p>{BUSINESS.location}</p>
              <p className="small">{BUSINESS.city}</p>
            </div>
          </div>
          <div className="info-card">
            <span className="info-icon-wrap">
              <Phone size={18} strokeWidth={2} />
            </span>
            <div>
              <h3>Call Us</h3>
              <p>{BUSINESS.phone}</p>
              <p className="small">Prefer to call? We are happy to book by phone.</p>
            </div>
          </div>
          <div className="proposed-badge">
            <p>
              <strong>Proposed feature:</strong> Table reservations are demonstrated here as a concept. Actual booking is subject to confirmation by the restaurant.
            </p>
          </div>
        </div>

        <form className="reservation-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="res-name">Full Name *</label>
              <input
                id="res-name"
                type="text"
                value={formData.name}
                onChange={handleChange('name')}
                placeholder="Your name"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="res-phone">Phone Number *</label>
              <input
                id="res-phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange('phone')}
                placeholder="07XX XXX XXX"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="res-email">Email (optional)</label>
            <input
              id="res-email"
              type="email"
              value={formData.email}
              onChange={handleChange('email')}
              placeholder="you@example.com"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="res-date">Date *</label>
              <input
                id="res-date"
                type="date"
                min={todayStr}
                value={formData.date}
                onChange={handleChange('date')}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="res-time">Time *</label>
              <input
                id="res-time"
                type="time"
                value={formData.time}
                onChange={handleChange('time')}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="res-guests">Number of Guests</label>
              <select id="res-guests" value={formData.guests} onChange={handleChange('guests')}>
                <option value="1">1 guest</option>
                <option value="2">2 guests</option>
                <option value="4">4 guests</option>
                <option value="6">6 guests</option>
                <option value="8">8 guests</option>
                <option value="10+">10+ guests</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="res-occasion">Occasion</label>
              <select id="res-occasion" value={formData.occasion} onChange={handleChange('occasion')}>
                <option value="casual">Casual dining</option>
                <option value="birthday">Birthday</option>
                <option value="business">Business meeting</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="res-requests">Special Requests</label>
            <textarea
              id="res-requests"
              value={formData.requests}
              onChange={handleChange('requests')}
              rows={3}
              placeholder="Dietary requirements, seating preference, etc."
            />
          </div>

          {formError && (
            <div className="res-error" role="alert">
              <AlertCircle size={16} strokeWidth={2} />
              <span>{formError}</span>
            </div>
          )}

          <div className="res-slide-wrap">
            <SlideCommit
              label="Slide to confirm booking"
              doneLabel="Booking requested"
              errorLabel="Complete required fields"
              onConfirm={handleConfirmBooking}
              onDone={handleBookingDone}
              trackColor="#2f2218"
              handleColor="#faf8f5"
              successColor="#3d7a23"
              dangerColor="#c94038"
              width="100%"
              height={56}
              radius={28}
              holdMs={1200}
            />
          </div>

          <p className="form-note">
            Slide right to send your reservation request. You will receive confirmation once Cafe Bistro accepts your booking.
          </p>
        </form>
      </div>
    </div>
  );
}
