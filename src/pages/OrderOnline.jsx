import { useState } from 'react';
import { ShoppingCart, MapPin, Clock, Plus } from 'lucide-react';
import { MENU_DATA, MENU_CATEGORIES, BUSINESS } from '../data/menuData';
import { MENU_HERO_IMAGE, getMenuItemImage } from '../utils/menuImages';
import './OrderOnline.css';

export default function OrderOnline({ addToCart, cartCount, onCartToggle }) {
  const [selectedCategory, setSelectedCategory] = useState('All Day Breakfast');
  const items = MENU_DATA[selectedCategory] || [];

  return (
    <div className="order-page">
      <header
        className="order-page-header"
        style={{ backgroundImage: `url(${MENU_HERO_IMAGE})` }}
      >
        <div className="order-header-scrim" aria-hidden="true" />
        <div className="order-header-inner">
          <div>
            <span className="eyebrow eyebrow-light">Delivery &amp; Collection</span>
            <h1>Order Online</h1>
            <p>Pick your favourites below and slide to confirm your order at checkout.</p>
          </div>
          <button
            type="button"
            className="header-cart"
            onClick={onCartToggle}
            aria-label={`Open cart with ${cartCount} items`}
          >
            <ShoppingCart size={18} strokeWidth={2.2} />
            <span>View Cart</span>
            <span className="order-cart-count">{cartCount}</span>
          </button>
        </div>
      </header>

      <div className="order-categories-bar">
        <div className="order-categories-inner" role="tablist" aria-label="Order menu categories">
          {MENU_CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat}
              role="tab"
              aria-selected={selectedCategory === cat}
              className={`cat-btn${selectedCategory === cat ? ' active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="order-container">
        <main className="order-menu-list">
          <div className="order-section-title">
            <h2>{selectedCategory}</h2>
            <span>{items.length} item{items.length !== 1 ? 's' : ''}</span>
          </div>

          <div className="item-grid">
            {items.map((item) => (
              <article key={item.id} className="item-card">
                <div className="item-image">
                  <img
                    src={getMenuItemImage(item)}
                    alt={item.name}
                    className="item-photo"
                    loading="lazy"
                  />
                </div>
                <div className="item-content">
                  <span className="item-category">{item.category}</span>
                  <h3 className="item-name">{item.name}</h3>
                  {item.doublePrice && (
                    <span className="item-double">Double: KES {item.doublePrice.toLocaleString()}</span>
                  )}
                  <div className="item-bottom">
                    <span className="item-price">KES {item.price.toLocaleString()}</span>
                    <button
                      type="button"
                      className="add-btn"
                      onClick={() => addToCart(item)}
                      aria-label={`Add ${item.name} to cart`}
                    >
                      <Plus size={14} strokeWidth={2.5} />
                      Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </main>

        <div className="order-info-strip">
          <div className="delivery-info">
            <MapPin size={16} strokeWidth={1.8} className="info-icon" />
            <div>
              <div className="info-label">Pickup / Delivery</div>
              <div className="info-value">{BUSINESS.location}</div>
            </div>
          </div>
          <div className="delivery-info">
            <Clock size={16} strokeWidth={1.8} className="info-icon" />
            <div>
              <div className="info-label">Hours</div>
              <div className="info-value">{BUSINESS.hours}</div>
            </div>
          </div>
          <div className="order-payment-strip">
            <strong>Payment options:</strong> M-Pesa and cash on delivery or pickup available at checkout.
          </div>
        </div>
      </div>

      {cartCount > 0 && (
        <div className="cart-sticky">
          <button type="button" className="checkout-sticky" onClick={onCartToggle}>
            <span>
              {cartCount} item{cartCount !== 1 ? 's' : ''} in cart
            </span>
            <strong>Open Cart &amp; Checkout →</strong>
          </button>
        </div>
      )}
    </div>
  );
}
