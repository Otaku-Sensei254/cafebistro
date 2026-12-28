import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Phone, Clock, MapPin } from 'lucide-react';
import { BUSINESS } from '../data/menuData';
import { LOGO_IMAGE } from '../utils/menuImages';
import StaggeredMenu from './StaggeredMenu';
import './Navbar.css';

const NAV_LINKS = [
  { to: '/', label: 'Home', ariaLabel: 'Go to home page' },
  { to: '/menu', label: 'Menu', ariaLabel: 'Explore our menu' },
  { to: '/order-online', label: 'Order Online', ariaLabel: 'Order online' },
  { to: '/reservations', label: 'Reservations', ariaLabel: 'Reserve a table' },
  { to: '/our-story', label: 'Our Story', ariaLabel: 'Read our story' },
  { to: '/gallery', label: 'Gallery', ariaLabel: 'View photo gallery' },
  { to: '/our-team', label: 'Our Team', ariaLabel: 'Meet our team' },
  { to: '/contact', label: 'Contact', ariaLabel: 'Contact us' },
  { to: '/careers', label: 'Careers', ariaLabel: 'Explore careers' },
];

const STAGGERED_ITEMS = NAV_LINKS.map((link) => ({
  label: link.label,
  ariaLabel: link.ariaLabel,
  link: link.to,
}));

const SOCIAL_ITEMS = [
  { label: 'Instagram', link: 'https://instagram.com/cafebistro.nrb' },
  { label: 'Facebook', link: 'https://facebook.com/cafebistro.nrb' },
  { label: 'X', link: 'https://x.com/cafebistronai' },
];

function BrandMark() {
  return (
    <Link to="/" className="brand" aria-label="Cafe Bistro home">
      <img src={LOGO_IMAGE} alt="Cafe Bistro logo" className="brand-logo-img" />
      <span className="brand-name">Cafe Bistro</span>
    </Link>
  );
}

export function Navbar({ cartCount, onCartToggle }) {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav
        className={`navbar-desktop${scrolled ? ' scrolled' : ''}`}
        aria-label="Primary navigation"
      >
        <div className="navbar-content">
          <BrandMark />

          <div className="nav-links">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`nav-link${location.pathname === link.to ? ' active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="nav-actions">
            <a href={`tel:${BUSINESS.phone.replace(/\s+/g, '')}`} className="contact-chip">
              <Phone size={13} strokeWidth={2.2} />
              <span>{BUSINESS.phone}</span>
            </a>
            <button
              type="button"
              className="cart-button"
              onClick={onCartToggle}
              aria-label={`Open order cart (${cartCount} items)`}
            >
              <ShoppingCart size={17} strokeWidth={2.2} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
          </div>
        </div>
      </nav>

      <div className="navbar-mobile">
        <StaggeredMenu
          position="right"
          items={STAGGERED_ITEMS}
          socialItems={SOCIAL_ITEMS}
          displaySocials
          displayItemNumbering
          scrolled={scrolled}
          menuButtonColor="#faf8f5"
          openMenuButtonColor="#2f2218"
          changeMenuColorOnOpen
          colors={['#e6dfd4', '#b5651d', '#5a3e2b']}
          accentColor="#b5651d"
          logoContent={<BrandMark />}
          headerActions={
            <button
              type="button"
              className="cart-button mobile-cart-btn"
              onClick={onCartToggle}
              aria-label={`Open order cart (${cartCount} items)`}
            >
              <ShoppingCart size={17} strokeWidth={2.2} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
          }
          panelFooter={
            <div className="sm-visit-meta">
              <a href={`tel:${BUSINESS.phone.replace(/\s+/g, '')}`} className="sm-meta-row">
                <Phone size={15} strokeWidth={2} />
                <span>{BUSINESS.phone}</span>
              </a>
              <div className="sm-meta-row">
                <Clock size={15} strokeWidth={2} />
                <span>{BUSINESS.hours}</span>
              </div>
              <div className="sm-meta-row">
                <MapPin size={15} strokeWidth={2} />
                <span>{BUSINESS.location}</span>
              </div>
            </div>
          }
        />
      </div>
    </>
  );
}

export default Navbar;
