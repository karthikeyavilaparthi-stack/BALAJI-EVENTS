import React from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, GENERAL_WHATSAPP_URL } from '../data/business';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <a href="#home" className="brand-mark" aria-label="Back to top">
              <span className="brand-logo-wrap">
                <img src="/logo.png" alt="BALAJI EVENTS logo" className="brand-logo-img" />
              </span>
              <span className="brand-text">
                <span className="brand-name">{BUSINESS.name}</span>
                <span className="brand-sub">Luxury Event Management</span>
              </span>
            </a>
            <p className="footer-tagline">&ldquo;{BUSINESS.tagline}&rdquo;</p>
            <p className="footer-desc">
              15+ Years of Experience in Creating Memorable Events. Designing royal weddings,
              bespoke receptions, and unforgettable celebrations across Visakhapatnam.
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Navigation</h3>
            <ul className="footer-links">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Connect</h3>
            <ul className="footer-links">
              <li>
                <a href={BUSINESS.phoneHref} className="footer-link" style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                  <Phone size={15} color="#D4AF62" />
                  <span>Phone: {BUSINESS.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={GENERAL_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}
                >
                  <MessageCircle size={15} color="#D4AF62" />
                  <span>WhatsApp: {BUSINESS.whatsappDisplay}</span>
                </a>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: 10, color: 'rgba(247,244,236,0.72)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                <MapPin size={15} color="#D4AF62" style={{ marginTop: 4, flexShrink: 0 }} />
                <span>{BUSINESS.locationShort}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {year} {BUSINESS.name}. All rights reserved.
          </span>
          <span>
            {BUSINESS.brandStatement} &bull; Crafted for {BUSINESS.founder}
          </span>
        </div>
      </div>
    </footer>
  );
}
