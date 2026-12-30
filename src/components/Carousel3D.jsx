import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { CAROUSEL_PHOTOS } from '../data/media';

/**
 * Circular 3D Rotating Photo Carousel (6 strictly unique photographs).
 * Uses hardware-accelerated CSS 3D transforms with continuous smooth Y-axis rotation,
 * pause-on-hover, keyboard controls, and touch/pointer drag support.
 */
export default function Carousel3D() {
  const count = CAROUSEL_PHOTOS.length; // 6 unique photos
  const stepAngle = 360 / count;

  const [radius, setRadius] = useState(400);
  const [cardSize, setCardSize] = useState({ w: 280, h: 356 });
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const ringRef = useRef(null);
  const angleRef = useRef(0);
  const targetOffsetRef = useRef(null);
  const dragStateRef = useRef({ active: false, startX: 0, startAngle: 0 });
  const lastIndexRef = useRef(0);

  // Responsive cylinder geometry
  useEffect(() => {
    const updateGeometry = () => {
      const vw = window.innerWidth;
      if (vw < 520) {
        setCardSize({ w: 185, h: 245 });
        setRadius(210);
      } else if (vw < 860) {
        setCardSize({ w: 228, h: 295 });
        setRadius(295);
      } else if (vw < 1200) {
        setCardSize({ w: 262, h: 336 });
        setRadius(365);
      } else {
        setCardSize({ w: 286, h: 368 });
        setRadius(430);
      }
    };

    updateGeometry();
    window.addEventListener('resize', updateGeometry);
    return () => window.removeEventListener('resize', updateGeometry);
  }, []);

  // Continuous smooth animation loop respecting prefers-reduced-motion
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId;
    let lastTime = performance.now();
    const degPerSecond = prefersReduced ? 0 : 12;

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (targetOffsetRef.current !== null) {
        const diff = targetOffsetRef.current - angleRef.current;
        if (Math.abs(diff) < 0.15) {
          angleRef.current = targetOffsetRef.current;
          targetOffsetRef.current = null;
        } else {
          angleRef.current += diff * Math.min(1, dt * 7);
        }
      } else if (!isPaused && !isHovered && !dragStateRef.current.active) {
        angleRef.current -= degPerSecond * dt;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `rotateY(${angleRef.current}deg)`;
      }

      // Compute front-most slide index cleanly
      const normalized = ((-angleRef.current % 360) + 360) % 360;
      const idx = Math.round(normalized / stepAngle) % count;
      if (idx !== lastIndexRef.current) {
        lastIndexRef.current = idx;
        setActiveIndex(idx);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPaused, isHovered, count, stepAngle]);

  const rotateToIndex = (index) => {
    const desiredMod = (-index * stepAngle) % 360;
    const current = angleRef.current;
    const currentMod = current % 360;
    let delta = desiredMod - currentMod;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    targetOffsetRef.current = current + delta;
  };

  const handleStep = (direction) => {
    // direction: -1 prev, +1 next
    const base = Math.round(angleRef.current / stepAngle) * stepAngle;
    targetOffsetRef.current = base - direction * stepAngle;
  };

  const handlePointerDown = (e) => {
    targetOffsetRef.current = null;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startAngle: angleRef.current,
    };
    if (e.currentTarget.setPointerCapture) {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Safe fallback for synthetic events
      }
    }
  };

  const handlePointerMove = (e) => {
    if (!dragStateRef.current.active) return;
    const dx = e.clientX - dragStateRef.current.startX;
    angleRef.current = dragStateRef.current.startAngle + dx * 0.28;
  };

  const handlePointerUp = () => {
    dragStateRef.current.active = false;
  };

  return (
    <section
      id="signature-showcase"
      className="carousel-section"
      aria-label="3D rotating luxury event showcase"
    >
      <div className="container">
        <motion.div
          className="section-header-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
        >
          <span className="eyebrow">Signature Showcase</span>
          <h2 className="section-heading">
            Crafted in <span className="gold-text">Grandeur</span>
          </h2>
          <p className="section-subtitle">
            Step inside our world of opulent mandaps, crystal chandeliers, and luminous stages.
            Hover to pause or drag gently to rotate.
          </p>
          <div className="ornament-line" aria-hidden="true">
            <span className="ornament-diamond" />
          </div>
        </motion.div>
      </div>

      <div
        className="carousel-stage-wrapper"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="region"
        aria-roledescription="carousel"
        aria-label="Six unique luxury event photographs rotating in 3D"
      >
        <div
          ref={ringRef}
          className="carousel-ring"
          style={{
            '--card-w': `${cardSize.w}px`,
            '--card-h': `${cardSize.h}px`,
          }}
        >
          {CAROUSEL_PHOTOS.map((photo, index) => {
            const angle = index * stepAngle;
            return (
              <div
                key={photo.id}
                className="carousel-card-3d"
                style={{
                  transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                }}
                aria-hidden={activeIndex !== index}
              >
                <div className="carousel-card-inner">
                  <img src={photo.src} alt={photo.alt} draggable={false} />
                  <div className="carousel-card-caption">
                    <span className="carousel-card-index">
                      0{index + 1} / 0{count}
                    </span>
                    <h3 className="carousel-card-title">{photo.title}</h3>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="carousel-floor-glow" aria-hidden="true" />
      </div>

      <div className="container carousel-controls">
        <div className="carousel-btn-row">
          <button
            type="button"
            className="carousel-ctrl-btn"
            onClick={() => handleStep(-1)}
            aria-label="Previous showcase photograph"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            className="carousel-ctrl-btn"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? 'Resume carousel rotation' : 'Pause carousel rotation'}
          >
            {isPaused ? <Play size={17} /> : <Pause size={17} />}
          </button>

          <button
            type="button"
            className="carousel-ctrl-btn"
            onClick={() => handleStep(1)}
            aria-label="Next showcase photograph"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="carousel-dots" role="tablist" aria-label="Choose showcase slide">
          {CAROUSEL_PHOTOS.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              role="tab"
              aria-selected={activeIndex === index}
              aria-label={`View ${photo.title}`}
              className={`carousel-dot ${activeIndex === index ? 'active' : ''}`}
              onClick={() => rotateToIndex(index)}
            />
          ))}
        </div>

        <span className="carousel-hint">
          {CAROUSEL_PHOTOS[activeIndex]?.title} &bull; Hover or drag to explore
        </span>
      </div>
    </section>
  );
}
