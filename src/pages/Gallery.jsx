import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/menuData';
import { GALLERY_MEDIA, PAGE_BANNERS } from '../utils/menuImages';
import './Gallery.css';

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  const selectedMedia = selected ? GALLERY_MEDIA[selected.id] : null;

  return (
    <div className="gallery-page">
      <header
        className="page-hero-banner"
        style={{ backgroundImage: `url(${PAGE_BANNERS.gallery})` }}
      >
        <span className="eyebrow eyebrow-light">Atmosphere &amp; Craft</span>
        <h1>Gallery</h1>
        <p>Food, interiors and everyday moments at Cafe Bistro, Nairobi.</p>
      </header>

      <div className="gallery-grid">
        {GALLERY_ITEMS.map((item) => {
          const media = GALLERY_MEDIA[item.id] || GALLERY_MEDIA['gallery-6'];
          return (
            <article
              key={item.id}
              className="gallery-card"
              onClick={() => setSelected(item)}
            >
              <img
                src={media.src}
                alt={item.label}
                className="gallery-photo"
                loading="lazy"
              />
              <div className="gallery-card-overlay">
                <span className="card-label">{item.label}</span>
                <span className="card-sub">{media.caption}</span>
              </div>
            </article>
          );
        })}
      </div>

      {selected && (
        <div className="gallery-modal-overlay" onClick={() => setSelected(null)}>
          <div
            className="gallery-modal"
            role="dialog"
            aria-modal="true"
            aria-label={selected.label}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="gallery-modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close gallery preview"
            >
              <X size={20} strokeWidth={2.2} />
            </button>
            <div className="gallery-modal-image">
              <img
                src={selectedMedia?.src}
                alt={selected.label}
                className="gallery-modal-photo"
              />
            </div>
            <div className="gallery-modal-body">
              <h2>{selected.label}</h2>
              <p>{selectedMedia?.caption || 'A glimpse of Cafe Bistro in Nairobi.'}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
