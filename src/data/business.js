// Centralized business configuration and contact utilities for BALAJI EVENTS

export const BUSINESS = {
  name: 'BALAJI EVENTS',
  founder: 'P. SRINU',
  role: 'Founder & Event Planner – BALAJI EVENTS',
  experience: '15+ Years',
  phone: '9866902188',
  phoneHref: 'tel:9866902188',
  whatsappNumber: '919866902188',
  whatsappDisplay: '+91 9866902188',
  locationShort: 'Gajuwaka, Visakhapatnam',
  address:
    'Near Oak Valley International School, VUDA Colony, Gajuwaka, Visakhapatnam, Andhra Pradesh, India.',
  tagline: 'Your Dreams, Our Grand Celebrations.',
  brandStatement: 'Every Celebration Deserves Royalty.',
  heroSubheading:
    'Creating Unforgettable Moments, Designing Extraordinary Celebrations.',
  heroExperience: '15+ Years of Excellence in Luxury Event Planning',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Oak+Valley+International+School+VUDA+Colony+Gajuwaka+Visakhapatnam+Andhra+Pradesh+India&output=embed',
  mapDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Oak+Valley+International+School+VUDA+Colony+Gajuwaka+Visakhapatnam+Andhra+Pradesh+India',
};

/**
 * Builds a properly URL-encoded WhatsApp click-to-chat URL.
 */
export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encoded}`;
}

/**
 * Builds a WhatsApp enquiry URL pre-filled for a specific event service.
 */
export function buildServiceWhatsAppUrl(serviceName) {
  const message =
    `Hello BALAJI EVENTS,\n\n` +
    `I would like to enquire about your *${serviceName}* service.\n` +
    `Please share availability, packages, and consultation details.\n\n` +
    `Thank you!`;
  return buildWhatsAppUrl(message);
}

/**
 * Builds a formatted WhatsApp message from the contact enquiry form.
 */
export function buildContactWhatsAppUrl({ name, phone, eventType, eventDate, message }) {
  const formatted =
    `Hello BALAJI EVENTS (P. Srinu),\n\n` +
    `I have submitted a new event enquiry:\n` +
    `• Name: ${name.trim()}\n` +
    `• Phone: ${phone.trim()}\n` +
    `• Event Type: ${eventType}\n` +
    `• Event Date: ${eventDate}\n` +
    `• Message: ${message.trim()}\n\n` +
    `Looking forward to planning our grand celebration with you!`;
  return buildWhatsAppUrl(formatted);
}

export const GENERAL_WHATSAPP_URL = buildWhatsAppUrl(
  `Hello BALAJI EVENTS,\n\nI would like to plan a celebration and discuss your luxury event services. Please share more details.`
);
