import { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Plus, X, ArrowRight } from 'lucide-react';
import { MENU_DATA, MENU_CATEGORIES, BUSINESS } from '../data/menuData';
import { MENU_HERO_IMAGE, getMenuItemImage } from '../utils/menuImages';
import './Menu.css';

export default function Menu({ addToCart }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramCategory = searchParams.get('category');
  const selectedCategory =
    paramCategory && MENU_CATEGORIES.includes(paramCategory) ? paramCategory : 'All';
  const [search, setSearch] = useState('');
  const [openItem, setOpenItem] = useState(null);

  useEffect(() => {
    if (!openItem) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openItem]);

  const allItems = useMemo(() => {
    const items = [];
    for (const category of Object.keys(MENU_DATA)) {
      for (const item of MENU_DATA[category]) {
        items.push(item);
      }
    }
    return items;
  }, []);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allItems.filter((item) => {
      const matchCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchSearch = !q || item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
      return matchCategory && matchSearch;
    });
  }, [search, selectedCategory, allItems]);

  const selectCategory = (cat) => {
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  return (
    <div className="menu-page">
      <header
        className="menu-page-header has-photo"
        style={{ backgroundImage: `url(${MENU_HERO_IMAGE})` }}
      >
        <div className="menu-header-scrim" aria-hidden="true" />
        <div className="header-content">
          <span className="eyebrow eyebrow-light">Freshly Prepared Daily</span>
          <h1>Our Menu</h1>
          <p>Freshly prepared favourites, exceptional coffee and warm hospitality.</p>
          <p className="allergen-note">{BUSINESS.allergenNote}</p>
        </div>
        <Link to="/order-online" className="btn-primary menu-header-cta">
          Order Online
          <ArrowRight size={16} strokeWidth={2.2} />
        </Link>
      </header>

      <div className="menu-controls-wrap">
        <div className="menu-controls">
          <div className="search-box">
            <Search size={18} strokeWidth={2} className="search-icon" />
            <input
              type="text"
              placeholder="Search dishes, coffee, burgers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
              aria-label="Search menu"
            />
            {search && (
              <button
                type="button"
                className="search-clear"
                onClick={() => setSearch('')}
                aria-label="Clear search"
              >
                <X size={15} strokeWidth={2.4} />
              </button>
            )}
          </div>

          <div className="category-scroll" role="tablist" aria-label="Menu categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'All'}
              className={`category-chip${selectedCategory === 'All' ? ' active' : ''}`}
              onClick={() => selectCategory('All')}
            >
              All
            </button>
            {MENU_CATEGORIES.map((cat) => (
              <button
                type="button"
                key={cat}
                role="tab"
                aria-selected={selectedCategory === cat}
                className={`category-chip${selectedCategory === cat ? ' active' : ''}`}
                onClick={() => selectCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="menu-body">
        <div className="results-info">
          Showing <strong>{filteredItems.length}</strong> dish{filteredItems.length !== 1 ? 'es' : ''}
          {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
        </div>

        <div className="menu-grid">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className={`menu-card${item.featured ? ' featured' : ''}`}
              onClick={() => setOpenItem(item)}
            >
              <div className="card-image">
                <img
                  src={getMenuItemImage(item)}
                  alt={item.name}
                  className="card-photo"
                  loading="lazy"
                />
                {item.featured && <span className="badge">Featured</span>}
              </div>
              <div className="card-content">
                <div className="card-header">
                  <span className="card-category">{item.category}</span>
                  {item.dietaryTags.includes('vegetarian') && (
                    <span className="diet-tag">Vegetarian</span>
                  )}
                  {item.dietaryTags.includes('keto') && (
                    <span className="diet-tag">Keto</span>
                  )}
                </div>
                <h3 className="card-title">{item.name}</h3>
                {item.doublePrice && (
                  <span className="card-price-double">Double: KES {item.doublePrice.toLocaleString()}</span>
                )}
                <div className="card-footer">
                  <span className="card-price">KES {item.price.toLocaleString()}</span>
                  <button
                    type="button"
                    className="card-add-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart?.(item);
                    }}
                    aria-label={`Add ${item.name} to cart`}
                  >
                    <Plus size={15} strokeWidth={2.5} />
                    Add
                  </button>
                </div>
              </div>
            </article>
          ))}
          {filteredItems.length === 0 && (
            <div className="no-results">
              <p>No dishes found matching your search.</p>
              <button type="button" className="btn-outline" onClick={() => { setSearch(''); selectCategory('All'); }}>
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {openItem && (
        <div className="modal-overlay" onClick={() => setOpenItem(null)}>
          <div className="modal" role="dialog" aria-modal="true" aria-label={openItem.name} onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setOpenItem(null)} aria-label="Close dish details">
              <X size={20} strokeWidth={2.2} />
            </button>
            <div className="modal-image">
              <img
                src={getMenuItemImage(openItem)}
                alt={openItem.name}
                className="modal-photo"
              />
            </div>
            <div className="modal-content">
              <span className="modal-category">{openItem.category}</span>
              <h2 className="modal-title">{openItem.name}</h2>
              <div className="modal-pricing">
                <span className="modal-price">KES {openItem.price.toLocaleString()}</span>
                {openItem.doublePrice && (
                  <span className="modal-price-double">Double: KES {openItem.doublePrice.toLocaleString()}</span>
                )}
              </div>
              {openItem.dietaryTags.length > 0 && (
                <div className="modal-tags">
                  {openItem.dietaryTags.map((tag) => (
                    <span key={tag} className="diet-tag">{tag}</span>
                  ))}
                </div>
              )}
              <p className="modal-desc">
                Freshly prepared to order with quality ingredients at Cafe Bistro, Nairobi.
              </p>
              <button
                type="button"
                className="btn-primary modal-add"
                onClick={() => {
                  addToCart?.(openItem);
                  setOpenItem(null);
                }}
              >
                <Plus size={16} strokeWidth={2.4} />
                Add to Order — KES {openItem.price.toLocaleString()}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
