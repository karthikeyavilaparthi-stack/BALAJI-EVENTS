import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Phone, Sparkles } from 'lucide-react';
import { BUSINESS } from '../data/business';
import heroStageImg from '../assets/images/hero-grand-wedding.jpg';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section id="home" className="hero" aria-label="Hero showcase">
      <div className="hero-bg-layer" aria-hidden="true">
        <img
          src={heroStageImg}
          alt="Royal Indian wedding stage with crystal chandeliers and golden floral mandap designed by BALAJI EVENTS"
          className="hero-bg-img"
        />
      </div>

      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-vignette-frame" aria-hidden="true" />

      <motion.div
        className="container hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="hero-crest-badge">
          <Sparkles size={13} />
          <span>{BUSINESS.brandStatement}</span>
          <Sparkles size={13} />
        </motion.div>

        <motion.h1 variants={itemVariants} className="hero-title gold-text">
          {BUSINESS.name}
        </motion.h1>

        <motion.p variants={itemVariants} className="hero-quote">
          &ldquo;{BUSINESS.heroSubheading}&rdquo;
        </motion.p>

        <motion.p variants={itemVariants} className="hero-experience">
          {BUSINESS.heroExperience}
        </motion.p>

        <motion.div variants={itemVariants} className="hero-cta-group">
          <a href="#services" className="btn-gold">
            <span>Explore Our Events</span>
            <ArrowRight size={16} />
          </a>
          <a href="#contact" className="btn-outline-gold">
            <span>Contact Us</span>
          </a>
        </motion.div>

        <motion.div variants={itemVariants} className="hero-meta-strip">
          <div className="hero-meta-item">
            <MapPin size={14} color="#D4AF62" />
            <span>{BUSINESS.locationShort}</span>
          </div>
          <div className="hero-meta-item">
            <Phone size={14} color="#D4AF62" />
            <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>
          </div>
          <div className="hero-meta-item">
            <Sparkles size={14} color="#D4AF62" />
            <span>Led by {BUSINESS.founder}</span>
          </div>
        </motion.div>
      </motion.div>

      <a href="#signature-showcase" className="hero-scroll-indicator" aria-label="Scroll to 3D showcase">
        <span>Scroll</span>
        <span className="hero-scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}
