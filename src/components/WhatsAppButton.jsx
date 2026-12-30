import React from 'react';
import { MessageCircle } from 'lucide-react';
import { GENERAL_WHATSAPP_URL } from '../data/business';

export default function WhatsAppButton() {
  return (
    <a
      href={GENERAL_WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat with BALAJI EVENTS on WhatsApp"
    >
      <MessageCircle size={22} />
      <span className="whatsapp-float-label">WhatsApp</span>
    </a>
  );
}
