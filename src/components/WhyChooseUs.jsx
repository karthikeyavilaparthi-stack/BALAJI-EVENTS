import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  CalendarHeart,
  Crown,
  Gem,
  Palette,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';

const REASONS = [
  {
    icon: Award,
    title: '15+ Years of Professional Experience',
    desc: 'Decades of refined event orchestration across Gajuwaka, Visakhapatnam, and destination venues.',
  },
  {
    icon: Crown,
    title: 'Luxury and Creative Decorations',
    desc: 'Royal mandaps, sculptural floral installations, and custom lighting designed for visual majesty.',
  },
  {
    icon: CalendarHeart,
    title: 'All Types of Event Planning',
    desc: 'Seamless execution for weddings, traditional rituals, birthdays, anniversaries, and corporate galas.',
  },
  {
    icon: Palette,
    title: 'Customized Event Designs',
    desc: 'Every concept is tailored to your family traditions, venue architecture, and color vision.',
  },
  {
    icon: Users,
    title: 'Professional Team',
    desc: 'Experienced designers, florists, technicians, and coordinators ensuring effortless harmony.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Service',
    desc: 'Premium fresh blooms, architectural framing, and dependable on-schedule delivery every time.',
  },
  {
    icon: Gem,
    title: 'Attention to Detail',
    desc: 'From brass deepam placement to chandelier balance, every nuance receives obsessive care.',
  },
  {
    icon: Sparkles,
    title: 'Memorable Celebrations',
    desc: 'Timeless atmospheres crafted so you and your guests cherish every photograph forever.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section section-deep" aria-labelledby="why-heading">
      <div className="container">
        <motion.div
          className="section-header-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
        >
          <span className="eyebrow">The Balaji Distinction</span>
          <h2 id="why-heading" className="section-heading">
            Why Choose <span className="gold-text">BALAJI EVENTS?</span>
          </h2>
          <p className="section-subtitle">
            Every celebration deserves royalty — backed by artistry, discipline, and genuine warmth.
          </p>
          <div className="ornament-line" aria-hidden="true">
            <span className="ornament-diamond" />
          </div>
        </motion.div>

        <div className="why-grid">
          {REASONS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                className="why-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: (index % 4) * 0.08 }}
              >
                <div className="why-icon-wrap" aria-hidden="true">
                  <Icon size={24} strokeWidth={1.6} />
                </div>
                <h3 className="why-title">{item.title}</h3>
                <p className="why-desc">{item.desc}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
