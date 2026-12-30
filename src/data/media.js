// Centralized ES module imports for all 31 strictly unique images across the website.
// ZERO images are duplicated anywhere — carousel photos are never repeated in the gallery.

import carousel01CrimsonMandap from '../assets/images/carousel-01-crimson-mandap.jpg';
import carousel02FloralTunnel from '../assets/images/carousel-02-floral-tunnel.jpg';
import carousel03PalaceCorridor from '../assets/images/carousel-03-palace-corridor.jpg';
import carousel04FrescoBallroom from '../assets/images/carousel-04-fresco-ballroom.jpg';
import carousel05GardenFloral from '../assets/images/carousel-05-garden-floral.jpg';
import carousel06ChateauArch from '../assets/images/carousel-06-chateau-arch.jpg';

import aboutIndianDiyas from '../assets/images/about-indian-diyas.jpg';
import founderEditorialCandles from '../assets/images/founder-editorial-candles.jpg';

import svcWeddingPlanning from '../assets/images/svc-wedding-planning.jpg';
import svcWeddingStage from '../assets/images/svc-wedding-stage.jpg';
import svcEngagement from '../assets/images/svc-engagement.jpg';
import svcBirthday from '../assets/images/svc-birthday.jpg';
import svcReception from '../assets/images/svc-reception.jpg';
import svcHaldiMehendi from '../assets/images/svc-haldi-mehendi.jpg';
import svcBabyShower from '../assets/images/svc-baby-shower.jpg';
import svcCorporate from '../assets/images/svc-corporate.jpg';
import svcAnniversary from '../assets/images/svc-anniversary.jpg';
import svcTraditional from '../assets/images/svc-traditional.jpg';
import svcOutdoorLuxury from '../assets/images/svc-outdoor-luxury.jpg';
import svcCustomOccasion from '../assets/images/svc-custom-occasion.jpg';

import gal01PalaceMandap from '../assets/images/gal-01-palace-mandap.jpg';
import gal02BallroomLong from '../assets/images/gal-02-ballroom-long.jpg';
import gal03FloralStage from '../assets/images/gal-03-floral-stage.jpg';
import gal04ReceptionAisle from '../assets/images/gal-04-reception-aisle.jpg';
import gal05ChandelierFoyer from '../assets/images/gal-05-chandelier-foyer.jpg';
import gal06TaperCandles from '../assets/images/gal-06-taper-candles.jpg';
import gal07IndianMandap from '../assets/images/gal-07-indian-mandap.jpg';
import gal08OutdoorSeating from '../assets/images/gal-08-outdoor-seating.jpg';
import gal09OutdoorSunset from '../assets/images/gal-09-outdoor-sunset.jpg';
import gal10FloralEntrance from '../assets/images/gal-10-floral-entrance.jpg';

export const ABOUT_IMAGE = {
  src: aboutIndianDiyas,
  alt: 'Glowing traditional Indian terracotta diyas surrounded by marigold petals representing BALAJI EVENTS luxury hospitality',
};

export const FOUNDER_EDITORIAL_IMAGE = {
  src: founderEditorialCandles,
  alt: 'Luxury candlelit floral event styling still-life representing the design ethos of P. Srinu at BALAJI EVENTS',
};

// 6 strictly unique photographs for the circular 3D carousel
export const CAROUSEL_PHOTOS = [
  {
    id: 'carousel-1',
    title: 'Royal Crimson Mandap',
    src: carousel01CrimsonMandap,
    alt: 'Grand crimson velvet and antique gold Indian wedding mandap glowing with lanterns',
  },
  {
    id: 'carousel-2',
    title: 'Floral Chandelier Tunnel',
    src: carousel02FloralTunnel,
    alt: 'Luxury blush and ivory floral wedding entrance archway with crystal chandelier',
  },
  {
    id: 'carousel-3',
    title: 'Grand Crystal Corridor',
    src: carousel03PalaceCorridor,
    alt: 'Palatial gilded corridor illuminated by cascading crystal chandeliers',
  },
  {
    id: 'carousel-4',
    title: 'Opulent Banquet Hall',
    src: carousel04FrescoBallroom,
    alt: 'Grand reception ballroom with ornate golden ceiling and sweeping crystal chandeliers',
  },
  {
    id: 'carousel-5',
    title: 'Cascading Floral Arch',
    src: carousel05GardenFloral,
    alt: 'Luxe white floral garden arch installation framed with cascading greenery',
  },
  {
    id: 'carousel-6',
    title: 'Heritage Ceremony Walk',
    src: carousel06ChateauArch,
    alt: 'Elegant floral ceremony archway lining an ivory carpeted wedding aisle',
  },
];

// 12 strictly unique image-based event services
export const SERVICES = [
  {
    id: 'luxury-wedding-planning',
    title: 'Luxury Wedding Planning',
    description:
      'End-to-end royal wedding choreography — from concept mood-boards and venue styling to seamless guest hospitality.',
    image: svcWeddingPlanning,
    alt: 'Symmetrical luxury wedding reception ballroom with gold-linened tables and chandeliers',
  },
  {
    id: 'wedding-stage-decoration',
    title: 'Wedding Stage Decoration',
    description:
      'Architectural gilded stages draped in champagne silks, overflowing white hydrangeas, and dramatic amber lighting.',
    image: svcWeddingStage,
    alt: 'Royal gold arched Indian wedding stage adorned with ivory roses and velvet loveseat',
  },
  {
    id: 'engagement-ceremonies',
    title: 'Engagement Ceremonies',
    description:
      'Sculptural halo arches, blush floral clouds, floating tea-light orbs, and mirror aisles crafted for your ring ceremony.',
    image: svcEngagement,
    alt: 'Luxury engagement stage featuring golden circular floral arch and candlelight aisle',
  },
  {
    id: 'birthday-celebrations',
    title: 'Birthday Celebrations',
    description:
      'Refined milestone soirées styled with bespoke cakes, ambient candlelight, themed lounges, and elegant floral backdrops.',
    image: svcBirthday,
    alt: 'Warm glowing candlelit celebration birthday cake with festive bokeh backdrop',
  },
  {
    id: 'reception-events',
    title: 'Reception Events',
    description:
      'Sophisticated grand receptions featuring curated floral canopies, crystal lighting, and unforgettable dining experiences.',
    image: svcReception,
    alt: 'Floral luxury reception dining table decorated with tall blossom centerpieces',
  },
  {
    id: 'haldi-mehendi-functions',
    title: 'Haldi and Mehendi Functions',
    description:
      'Vibrant marigold, turmeric silk drapery, brass urlis, and handcrafted hangings celebrating joyous pre-wedding rituals.',
    image: svcHaldiMehendi,
    alt: 'Traditional yellow Haldi celebration backdrop with tasseled circular hangings',
  },
  {
    id: 'baby-shower-celebrations',
    title: 'Baby Shower Celebrations',
    description:
      'Warm, culturally rich Seemantham and baby shower décor blending soft floral palettes, golden accents, and festive backdrops.',
    image: svcBabyShower,
    alt: 'Authentic Indian baby shower celebration setup with pastel gold balloon arch and floral styling',
  },
  {
    id: 'corporate-events',
    title: 'Corporate Events',
    description:
      'Polished galas, product launches, award nights, and executive dinners executed with architectural lighting and precision.',
    image: svcCorporate,
    alt: 'Refined dark-and-amber corporate gala dinner ballroom with warm pendant lighting',
  },
  {
    id: 'anniversary-celebrations',
    title: 'Anniversary Celebrations',
    description:
      'Romantic milestone stages framed with dense white-and-blush floral rings, golden loveseats, and fairy-lit drapery.',
    image: svcAnniversary,
    alt: 'Circular floral anniversary stage arch with gold sofa and silk backdrop',
  },
  {
    id: 'traditional-cultural-events',
    title: 'Traditional and Cultural Events',
    description:
      'Sacred South Indian temple-inspired mandaps, heritage floral canopies, and ceremonial décor honoring timeless traditions.',
    image: svcTraditional,
    alt: 'Grand red rose mandap set inside a heritage sandstone palace courtyard',
  },
  {
    id: 'outdoor-events',
    title: 'Outdoor Events',
    description:
      'Lush open-air wedding lawns dressed with draped silk canopies, hanging chandeliers, and candlelit garden pathways.',
    image: svcOutdoorLuxury,
    alt: 'Luxury outdoor lawn event under draped white silk canopies and glowing chandeliers',
  },
  {
    id: 'customized-special-occasions',
    title: 'Customized Special Occasions',
    description:
      'Intimate private dinners, housewarmings, and bespoke celebrations designed completely around your personal story.',
    image: svcCustomOccasion,
    alt: 'Candlelit luxury celebration head table with deep crimson roses and fairy light curtain',
  },
];

export const GALLERY_CATEGORIES = [
  'All',
  'Wedding Stages',
  'Mandaps',
  'Receptions',
  'Outdoor',
  'Entrances',
];

// 10 strictly unique gallery photographs (ZERO overlap with carousel or services)
export const GALLERY_PHOTOS = [
  {
    id: 'gal-1',
    title: 'Royal Palace Mandap',
    category: 'Wedding Stages',
    layoutClass: 'span-wide span-tall',
    src: gal01PalaceMandap,
    alt: 'Grand Indian palace wedding mandap framed by floral canopy and glowing chandeliers',
  },
  {
    id: 'gal-2',
    title: 'Crystal Ballroom Banquet',
    category: 'Receptions',
    layoutClass: 'span-wide',
    src: gal02BallroomLong,
    alt: 'Opulent long banquet dining room lit by crystal chandeliers and candlelight',
  },
  {
    id: 'gal-3',
    title: 'Waterfront Floral Stage',
    category: 'Outdoor',
    layoutClass: 'span-wide',
    src: gal03FloralStage,
    alt: 'Luxury outdoor waterfront wedding setup with tall floral towers and hanging glass orbs',
  },
  {
    id: 'gal-4',
    title: 'Luminous Reception Aisle',
    category: 'Wedding Stages',
    layoutClass: '',
    src: gal04ReceptionAisle,
    alt: 'Bright ivory wedding reception hall featuring floral arch aisle and chandeliers',
  },
  {
    id: 'gal-5',
    title: 'Golden Chandelier Foyer',
    category: 'Receptions',
    layoutClass: '',
    src: gal05ChandelierFoyer,
    alt: 'Grand marble foyer illuminated by a sculptural tiered golden chandelier',
  },
  {
    id: 'gal-6',
    title: 'Candlelit Table Artistry',
    category: 'Receptions',
    layoutClass: '',
    src: gal06TaperCandles,
    alt: 'Luxury table setting with pastel roses and tall ivory taper candles in brass holders',
  },
  {
    id: 'gal-7',
    title: 'Sacred Indian Wedding Mandap',
    category: 'Mandaps',
    layoutClass: 'span-wide',
    src: gal07IndianMandap,
    alt: 'Traditional Indian wedding mandap ceremony decorated with pink floral canopy',
  },
  {
    id: 'gal-8',
    title: 'Traditional Outdoor Seating',
    category: 'Outdoor',
    layoutClass: 'span-wide',
    src: gal08OutdoorSeating,
    alt: 'Ornate red-and-gold ceremonial wedding chairs framed by outdoor silk drapes',
  },
  {
    id: 'gal-9',
    title: 'Golden Hour Lawn Banquet',
    category: 'Outdoor',
    layoutClass: 'span-wide',
    src: gal09OutdoorSunset,
    alt: 'Warm golden sunset outdoor wedding table overflowing with roses and pillar candles',
  },
  {
    id: 'gal-10',
    title: 'Grand White Floral Entrance',
    category: 'Entrances',
    layoutClass: 'span-wide',
    src: gal10FloralEntrance,
    alt: 'Lush white rose floral tunnel framing a grand luxury wedding entrance walkway',
  },
];
