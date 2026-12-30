import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { buildServiceWhatsAppUrl } from '../data/business';
import { SERVICES } from '../data/media';

export default function Services() {
  return (
    <section id="services" className="section section-deep" aria-labelledby="services-heading">
      <div className="container">
        <motion.div
          className="section-header-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <span className="eyebrow">Our Event Services</span>
          <h2 id="services-heading" className="section-heading">
            Whatever the Occasion, We Make It <span className="gold-text">Extraordinary.</span>
          </h2>
          <p className="section-subtitle">
            Twelve bespoke event experiences tailored with floral artistry, architectural lighting,
            and seamless hospitality.
          </p>
          <div className="ornament-line" aria-hidden="true">
            <span className="ornament-diamond" />
          </div>
        </motion.div>

        <div className="services-grid">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              className="service-card"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.68, delay: (index % 3) * 0.08 }}
            >
              <div className="service-img-box">
                <img src={service.image} alt={service.alt} loading="lazy" />
                <div className="service-img-overlay" aria-hidden="true" />
                <span className="service-number">{String(index + 1).padStart(2, '0')}</span>
              </div>

              <div className="service-body">
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
                <a
                  href={buildServiceWhatsAppUrl(service.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="service-enquire-btn"
                  aria-label={`Enquire on WhatsApp about ${service.title}`}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <MessageCircle size={15} />
                    Enquire Now
                  </span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
