import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, Crown, HeartHandshake, Sparkles } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { ABOUT_IMAGE } from '../data/media';

const PILLARS = [
  { icon: Award, label: '15+ Years Experience' },
  { icon: Crown, label: 'Creative Luxury Designs' },
  { icon: Sparkles, label: 'Professional Event Planning' },
  { icon: CheckCircle2, label: 'Complete Event Management' },
  { icon: HeartHandshake, label: 'Customer Satisfaction' },
];

export default function About() {
  return (
    <section id="about" className="section section-royal" aria-labelledby="about-heading">
      <div className="container">
        <div className="about-grid">
          <motion.div
            className="about-media-frame"
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="about-media-border" aria-hidden="true" />
            <div className="about-img-wrap">
              <img
                src={ABOUT_IMAGE.src}
                alt={ABOUT_IMAGE.alt}
                loading="lazy"
              />
            </div>
            <div className="about-exp-badge">
              <span className="about-exp-number gold-text">15+</span>
              <span className="about-exp-label">Years of Legacy</span>
            </div>
          </motion.div>

          <motion.div
            className="about-copy"
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow eyebrow-left">Our Story &amp; Craft</span>
            <h2 id="about-heading" className="section-heading">
              ABOUT <span className="gold-text">{BUSINESS.name}</span>
            </h2>

            <p>
              Welcome to BALAJI EVENTS, where creativity meets perfection. Led by experienced
              event planner P. Srinu, we bring over 15 years of experience in creating
              extraordinary celebrations.
            </p>
            <p>
              From grand weddings and traditional ceremonies to birthdays, corporate events and
              special occasions, we transform your ideas into unforgettable experiences.
            </p>
            <p>
              Our passion for luxury designs, creative decorations and professional event
              management makes every celebration special.
            </p>

            <div className="about-pillars">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.label} className="about-pillar">
                    <Icon size={18} className="about-pillar-icon" />
                    <span>{pillar.label}</span>
                  </div>
                );
              })}
            </div>

            <a href="#contact" className="btn-gold">
              <span>Plan Your Celebration</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
