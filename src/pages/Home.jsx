import { Link } from 'react-router-dom';
import { MapPin, Clock, Phone, ArrowRight, Plus, Sparkles } from 'lucide-react';
import { BUSINESS, HERO, FEATURED_DISHES, MENU_DATA } from '../data/menuData';
import { HERO_IMAGE, CATEGORY_FALLBACK_IMAGES, getMenuItemImage } from '../utils/menuImages';
import './Home.css';

const HOME_CATEGORIES = [
  { name: 'All Day Breakfast', label: 'Breakfast', desc: 'All day, every day' },
  { name: 'Burgers', label: 'Burgers', desc: 'Handcrafted patties' },
  { name: 'Main Courses', label: 'Main Courses', desc: 'Chicken, beef & fish' },
  { name: 'Pizza', label: 'Pizza', desc: 'Fresh from 12:30 PM' },
  { name: 'Pasta & Comfort Food', label: 'Pasta', desc: 'Rich comfort classics' },
  { name: 'Coffee & Hot Beverages', label: 'Coffee & Drinks', desc: 'Espresso, juices & shakes' },
];

export default function Home({ addToCart }) {
  const featured = FEATURED_DISHES.map((id) => {
    for (const items of Object.values(MENU_DATA)) {
      const found = items.find((i) => i.id === id);
      if (found) return found;
    }
    return null;
  }).filter(Boolean);

  return (
    <div className="home-page">
      <section className="hero" style={{ backgroundImage: `url(${HERO_IMAGE})` }}>
        <div className="hero-scrim" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-content">
            <span className="hero-eyebrow">
              <Sparkles size={13} strokeWidth={2.2} />
              All Day Breakfast · Est. {BUSINESS.established}
            </span>
            <h1>{HERO.headline}</h1>
            <p className="hero-subhead">{HERO.subhead}</p>
            <p className="hero-body">{HERO.body}</p>
            <div className="hero-actions">
              <Link to="/menu" className="hero-btn-primary">
                {HERO.cta1}
                <ArrowRight size={17} strokeWidth={2.2} />
              </Link>
              <Link to="/reservations" className="hero-btn-outline">
                Reserve a Table
              </Link>
            </div>
            <ul className="hero-highlights">
              {HERO.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="info-bar">
        <div className="info-bar-inner">
          <div className="info-item">
            <span className="info-icon-circle">
              <Clock size={18} strokeWidth={2} />
            </span>
            <div>
              <span className="info-label">Open Daily</span>
              <span className="info-value">{BUSINESS.hours}</span>
            </div>
          </div>
          <div className="info-item">
            <span className="info-icon-circle">
              <Phone size={18} strokeWidth={2} />
            </span>
            <div>
              <span className="info-label">Call Us</span>
              <a href={`tel:${BUSINESS.phone.replace(/\s+/g, '')}`} className="info-value info-link">
                {BUSINESS.phone}
              </a>
            </div>
          </div>
          <div className="info-item">
            <span className="info-icon-circle">
              <MapPin size={18} strokeWidth={2} />
            </span>
            <div>
              <span className="info-label">Location</span>
              <span className="info-value">{BUSINESS.location}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="section-inner">
          <div className="section-heading">
            <span className="eyebrow">Kitchen Favourites</span>
            <h2 className="section-title">Popular Dishes</h2>
            <p className="section-subtitle">Most-loved plates ordered by our guests every day</p>
          </div>
          <div className="home-dish-grid">
            {featured.map((dish) => (
              <article key={dish.id} className="home-dish-card">
                <div className="home-dish-visual">
                  <img
                    src={getMenuItemImage(dish)}
                    alt={dish.name}
                    className="home-dish-img"
                    loading="lazy"
                  />
                  <span className="badge">Featured</span>
                </div>
                <div className="home-dish-body">
                  <span className="card-category">{dish.category}</span>
                  <h3 className="card-title">{dish.name}</h3>
                  <div className="home-dish-footer">
                    <span className="card-price">KES {dish.price.toLocaleString()}</span>
                    <button
                      type="button"
                      className="quick-add-btn"
                      onClick={() => addToCart?.(dish)}
                      aria-label={`Add ${dish.name} to cart`}
                    >
                      <Plus size={15} strokeWidth={2.5} />
                      Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="section-cta-row">
            <Link to="/menu" className="btn-outline">
              Browse Full Menu
              <ArrowRight size={16} strokeWidth={2.2} />
            </Link>
          </div>
        </div>
      </section>

      <section className="home-section categories-band">
        <div className="section-inner">
          <div className="section-heading">
            <span className="eyebrow">Something For Everyone</span>
            <h2 className="section-title">Menu Categories</h2>
            <p className="section-subtitle">Jump straight into what you are craving</p>
          </div>
          <div className="category-grid">
            {HOME_CATEGORIES.map((cat) => (
              <Link
                key={cat.name}
                to={`/menu?category=${encodeURIComponent(cat.name)}`}
                className="category-card"
              >
                <div className="category-thumb-wrap">
                  <img
                    src={CATEGORY_FALLBACK_IMAGES[cat.name]}
                    alt={cat.label}
                    className="category-thumb"
                    loading="lazy"
                  />
                </div>
                <div className="category-content">
                  <h3>{cat.label}</h3>
                  <p>{cat.desc}</p>
                </div>
                <ArrowRight size={17} strokeWidth={2} className="category-arrow" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="story-preview">
        <div className="story-inner">
          <div className="story-content">
            <span className="story-eyebrow">Since {BUSINESS.established}</span>
            <h2>Our Story</h2>
            <p>
              Cafe Bistro began in 2015 with the ambition of redefining the cafe experience. Since then, we have expanded our menu, introduced sustainability initiatives and grown into a warm, community-oriented cafe in Nairobi.
            </p>
            <div>
              <Link to="/our-story" className="story-link-btn">
                Read Our Journey
                <ArrowRight size={16} strokeWidth={2.2} />
              </Link>
            </div>
          </div>
          <div className="story-badge-panel">
            <div className="story-year-card">
              <span className="year-num">10+</span>
              <span className="year-label">Years serving Nairobi</span>
            </div>
            <div className="story-year-card">
              <span className="year-num">All Day</span>
              <span className="year-label">Breakfast menu</span>
            </div>
            <div className="story-year-card wide">
              <span className="year-num">100%</span>
              <span className="year-label">Freshly prepared to order with quality ingredients</span>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-card">
          <span className="eyebrow">Visit Us Today</span>
          <h2>Ready for Great Coffee &amp; Comfort Food?</h2>
          <p>{BUSINESS.location}, {BUSINESS.city}</p>
          <div className="cta-actions">
            <Link to="/order-online" className="btn-primary">
              Order Online
              <ArrowRight size={16} strokeWidth={2.2} />
            </Link>
            <Link to="/reservations" className="btn-outline">Reserve a Table</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
