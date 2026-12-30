import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS } from '../data/business';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const sectionIds = NAV_ITEMS.map((item) => item.href.slice(1));
      const scrollPos = window.scrollY + 180;
      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          <a href="#home" className="brand-mark" aria-label="BALAJI EVENTS Home">
            <span className="brand-logo-wrap">
              <img src="/logo.png" alt="BALAJI EVENTS logo" className="brand-logo-img" />
            </span>
            <span className="brand-text">
              <span className="brand-name">{BUSINESS.name}</span>
              <span className="brand-sub">Visakhapatnam</span>
            </span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`nav-link ${activeSection === item.href.slice(1) ? 'active' : ''}`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <a href={BUSINESS.phoneHref} className="nav-call-btn" aria-label={`Call ${BUSINESS.phone}`}>
              <Phone size={14} />
              <span>{BUSINESS.phone}</span>
            </a>
            <button
              type="button"
              className="mobile-menu-toggle"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            <button
              type="button"
              className="mobile-drawer-close"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
            >
              <X size={24} />
            </button>

            <div className="brand-logo-wrap" style={{ width: 64, height: 64, marginBottom: 6 }}>
              <img src="/logo.png" alt="BALAJI EVENTS emblem" className="brand-logo-img" />
            </div>

            {NAV_ITEMS.map((item, idx) => (
              <motion.a
                key={item.href}
                href={item.href}
                className="mobile-nav-link"
                onClick={handleLinkClick}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * idx, duration: 0.32 }}
              >
                {item.label}
              </motion.a>
            ))}

            <a
              href={BUSINESS.phoneHref}
              className="btn-gold"
              style={{ marginTop: 14 }}
              onClick={handleLinkClick}
            >
              <Phone size={16} />
              <span>Call {BUSINESS.phone}</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
