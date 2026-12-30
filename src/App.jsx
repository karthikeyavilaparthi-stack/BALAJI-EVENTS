import React from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Carousel3D from './components/Carousel3D';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import WhyChooseUs from './components/WhyChooseUs';
import Founder from './components/Founder';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import GoldParticles from './components/GoldParticles';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <GoldParticles />
        <Navbar />
        <main className="site-content">
          <Hero />
          <div className="gold-divider" aria-hidden="true" />
          <Carousel3D />
          <div className="gold-divider" aria-hidden="true" />
          <About />
          <div className="gold-divider" aria-hidden="true" />
          <Services />
          <div className="gold-divider" aria-hidden="true" />
          <Gallery />
          <div className="gold-divider" aria-hidden="true" />
          <WhyChooseUs />
          <div className="gold-divider" aria-hidden="true" />
          <Founder />
          <div className="gold-divider" aria-hidden="true" />
          <Contact />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </MotionConfig>
  );
}
