import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, MapPin, MessageCircle, Phone, Send, User } from 'lucide-react';
import {
  BUSINESS,
  GENERAL_WHATSAPP_URL,
  buildContactWhatsAppUrl,
} from '../data/business';
import { SERVICES } from '../data/media';

const EVENT_TYPE_OPTIONS = SERVICES.map((s) => s.title);

const INITIAL_FORM = {
  name: '',
  phone: '',
  eventType: EVENT_TYPE_OPTIONS[0],
  eventDate: '',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const cleanPhone = formData.phone.replace(/[^\d]/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!formData.eventType) {
      next.eventType = 'Please select an event type.';
    }
    if (!formData.eventDate) {
      next.eventDate = 'Please choose your preferred event date.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 8) {
      next.message = 'Please share a brief message about your celebration.';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const whatsappUrl = buildContactWhatsAppUrl(formData);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
    setFormData(INITIAL_FORM);
  };

  return (
    <section id="contact" className="section section-deep" aria-labelledby="contact-heading">
      <div className="container">
        <motion.div
          className="section-header-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <span className="eyebrow">Begin Your Celebration</span>
          <h2 id="contact-heading" className="section-heading">
            LET&rsquo;S PLAN YOUR <span className="gold-text">DREAM EVENT</span>
          </h2>
          <p className="section-subtitle">
            Share your vision with us for a personalized consultation and immediate WhatsApp response.
          </p>
          <div className="ornament-line" aria-hidden="true">
            <span className="ornament-diamond" />
          </div>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="contact-info-card"
            initial={{ opacity: 0, x: -26 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
          >
            <div className="contact-brand-head">
              <h3 className="font-display gold-text" style={{ fontSize: '1.65rem', letterSpacing: '0.1em' }}>
                {BUSINESS.name}
              </h3>
              <p className="font-serif" style={{ fontStyle: 'italic', color: 'rgba(247,244,236,0.78)', marginTop: 4 }}>
                &ldquo;{BUSINESS.tagline}&rdquo;
              </p>
            </div>

            <div className="contact-detail-list">
              <div className="contact-detail-item">
                <span className="contact-detail-icon" aria-hidden="true">
                  <User size={19} />
                </span>
                <div>
                  <span className="contact-detail-label">Event Planner</span>
                  <div className="contact-detail-value">{BUSINESS.founder}</div>
                </div>
              </div>

              <div className="contact-detail-item">
                <span className="contact-detail-icon" aria-hidden="true">
                  <Phone size={19} />
                </span>
                <div>
                  <span className="contact-detail-label">Phone</span>
                  <a href={BUSINESS.phoneHref} className="contact-detail-value" style={{ color: '#F5DF9C', fontWeight: 500 }}>
                    {BUSINESS.phone}
                  </a>
                </div>
              </div>

              <div className="contact-detail-item">
                <span className="contact-detail-icon" aria-hidden="true">
                  <MapPin size={19} />
                </span>
                <div>
                  <span className="contact-detail-label">Office Address</span>
                  <address className="contact-detail-value" style={{ fontStyle: 'normal' }}>
                    {BUSINESS.address}
                  </address>
                </div>
              </div>
            </div>

            <div className="contact-action-row">
              <a href={BUSINESS.phoneHref} className="btn-gold" style={{ padding: '14px 18px' }}>
                <Phone size={16} />
                <span>Call Now</span>
              </a>
              <a
                href={GENERAL_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold"
                style={{ padding: '14px 18px' }}
              >
                <MessageCircle size={16} />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="contact-map-wrap">
              <iframe
                title="BALAJI EVENTS Location Map — Gajuwaka, Visakhapatnam"
                src={BUSINESS.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </motion.div>

          <motion.div
            className="contact-form-card"
            initial={{ opacity: 0, x: 26 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
          >
            <h3 className="font-display" style={{ fontSize: '1.35rem', letterSpacing: '0.08em', marginBottom: 8 }}>
              Send a Private Enquiry
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'rgba(247,244,236,0.62)', marginBottom: 28 }}>
              Submitting this form opens WhatsApp with your formatted celebration details ready to send.
            </p>

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid-2">
                <div className="form-group">
                  <label htmlFor="contact-name" className="form-label">
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className={`form-input ${errors.name ? 'has-error' : ''}`}
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                  {errors.name && <span className="form-error-msg">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-phone" className="form-label">
                    Phone Number *
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    className={`form-input ${errors.phone ? 'has-error' : ''}`}
                    placeholder="e.g. 9866902188"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                  {errors.phone && <span className="form-error-msg">{errors.phone}</span>}
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label htmlFor="contact-type" className="form-label">
                    Event Type *
                  </label>
                  <select
                    id="contact-type"
                    name="eventType"
                    className={`form-select ${errors.eventType ? 'has-error' : ''}`}
                    value={formData.eventType}
                    onChange={handleChange}
                    required
                  >
                    {EVENT_TYPE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.eventType && <span className="form-error-msg">{errors.eventType}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-date" className="form-label">
                    Event Date *
                  </label>
                  <input
                    id="contact-date"
                    name="eventDate"
                    type="date"
                    className={`form-input ${errors.eventDate ? 'has-error' : ''}`}
                    value={formData.eventDate}
                    onChange={handleChange}
                    required
                  />
                  {errors.eventDate && <span className="form-error-msg">{errors.eventDate}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className={`form-textarea ${errors.message ? 'has-error' : ''}`}
                  placeholder="Tell us about your venue, expected guests, theme ideas, or special requests..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
                {errors.message && <span className="form-error-msg">{errors.message}</span>}
              </div>

              <button type="submit" className="btn-gold" style={{ width: '100%' }}>
                <Send size={16} />
                <span>Send Enquiry via WhatsApp</span>
              </button>

              {submitted && (
                <div className="form-success-banner" role="status">
                  <CheckCircle2 size={18} style={{ flexShrink: 0 }} />
                  <span>
                    WhatsApp has opened with your enquiry details. Simply tap Send to connect with{' '}
                    <strong>{BUSINESS.name}</strong>!
                  </span>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
