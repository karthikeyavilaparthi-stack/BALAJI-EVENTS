import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, GENERAL_WHATSAPP_URL } from '../data/business';
import { FOUNDER_EDITORIAL_IMAGE } from '../data/media';

export default function Founder() {
  return (
    <section id="founder" className="section section-royal" aria-labelledby="founder-heading">
      <div className="container">
        <motion.div
          className="founder-grid"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="founder-visual-col">
            <div className="founder-portrait-slot">
              <img
                src={FOUNDER_EDITORIAL_IMAGE.src}
                alt={FOUNDER_EDITORIAL_IMAGE.alt}
                loading="lazy"
              />
              <div className="founder-slot-badge">
                <div className="founder-monogram" aria-hidden="true">PS</div>
                <div>
                  <span className="founder-slot-label">Founder Portrait Space</span>
                  <span className="founder-slot-note">
                    Editorial décor preview &mdash; actual portrait can be added anytime
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="founder-copy-col">
            <span className="eyebrow eyebrow-left">Leadership &amp; Vision</span>
            <h2 id="founder-heading" className="founder-name gold-text">
              {BUSINESS.founder}
            </h2>
            <p className="founder-role">{BUSINESS.role}</p>

            <blockquote className="founder-quote">
              &ldquo;With over 15 years of experience, P. Srinu is dedicated to transforming
              celebrations into beautiful memories through creativity, planning and extraordinary
              event designs.&rdquo;
            </blockquote>

            <div className="founder-stats">
              <div>
                <div className="founder-stat-value gold-text">15+</div>
                <div className="founder-stat-label">Years Active</div>
              </div>
              <div>
                <div className="founder-stat-value gold-text">12</div>
                <div className="founder-stat-label">Event Verticals</div>
              </div>
              <div>
                <div className="founder-stat-value gold-text">100%</div>
                <div className="founder-stat-label">Bespoke Craft</div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              <a href={BUSINESS.phoneHref} className="btn-gold">
                <Phone size={16} />
                <span>Speak With P. Srinu</span>
              </a>
              <a
                href={GENERAL_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold"
              >
                <MessageCircle size={16} />
                <span>WhatsApp Direct</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
