import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_PHOTOS } from '../data/media';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((i) => (i + 1) % filteredPhotos.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((i) => (i - 1 + filteredPhotos.length) % filteredPhotos.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, filteredPhotos.length]);

  const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <section id="gallery" className="section section-royal" aria-labelledby="gallery-heading">
      <div className="container">
        <motion.div
          className="section-header-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <span className="eyebrow">Luxury Event Gallery</span>
          <h2 id="gallery-heading" className="section-heading">
            Portfolio of <span className="gold-text">Timeless</span> Celebrations
          </h2>
          <p className="section-subtitle">
            Every photograph below is uniquely curated for our gallery &mdash; distinct from our
            homepage 3D showcase. Click any frame to view in full detail.
          </p>
          <div className="ornament-line" aria-hidden="true">
            <span className="ornament-diamond" />
          </div>
        </motion.div>

        <div className="gallery-filters" role="tablist" aria-label="Filter gallery by event type">
          {GALLERY_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`gallery-filter-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => {
                setActiveCategory(category);
                setLightboxIndex(null);
              }}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div layout className="gallery-grid">
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo, index) => (
              <motion.button
                key={photo.id}
                type="button"
                layout
                className={`gallery-item ${activeCategory === 'All' ? photo.layoutClass || '' : ''}`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.24) }}
                onClick={() => setLightboxIndex(index)}
                aria-label={`Open full view of ${photo.title}`}
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" />
                <div className="gallery-overlay-gold-tint" aria-hidden="true" />
                <div className="gallery-overlay">
                  <span className="gallery-zoom-icon" aria-hidden="true">
                    <Maximize2 size={17} />
                  </span>
                  <div style={{ textAlign: 'left' }}>
                    <span className="gallery-cat">{photo.category}</span>
                    <h3 className="gallery-title">{photo.title}</h3>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {activePhoto && (
          <motion.div
            className="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close image preview"
            >
              <X size={22} />
            </button>

            {filteredPhotos.length > 1 && (
              <>
                <button
                  type="button"
                  className="lightbox-nav lightbox-prev"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((i) => (i - 1 + filteredPhotos.length) % filteredPhotos.length);
                  }}
                  aria-label="Previous gallery photograph"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  type="button"
                  className="lightbox-nav lightbox-next"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((i) => (i + 1) % filteredPhotos.length);
                  }}
                  aria-label="Next gallery photograph"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}

            <motion.div
              className="lightbox-frame"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={activePhoto.src} alt={activePhoto.alt} className="lightbox-img" />
              <div className="lightbox-footer">
                <div>
                  <span className="gallery-cat">{activePhoto.category}</span>
                  <h3 className="gallery-title">{activePhoto.title}</h3>
                </div>
                <span style={{ fontSize: '0.78rem', color: '#D4AF62', letterSpacing: '0.18em' }}>
                  {String(lightboxIndex + 1).padStart(2, '0')} / {String(filteredPhotos.length).padStart(2, '0')}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
