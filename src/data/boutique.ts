export type BridalCategory =
  | 'All'
  | 'Bridal Gowns'
  | 'Luxury Wedding Dresses'
  | 'Reception Dresses'
  | 'Engagement Dresses'
  | 'Designer Dresses'
  | 'Traditional Wedding Dresses';

export interface BridalProduct {
  id: string;
  name: string;
  category: Exclude<BridalCategory, 'All'>;
  shortDescription: string;
  fullDescription: string;
  priceINR: number;
  image: string;
  imagePosition?: string;
  isNewArrival?: boolean;
  fabric: string;
  silhouette: string;
  embroidery: string;
  color: string;
  leadTime: string;
  sizes: string[];
}

export interface EditorialStory {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  detailLine: string;
  image: string;
  imagePosition?: string;
  linkedProductId: string;
  layout: 'left' | 'right';
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  icon: 'sparkles' | 'gem' | 'scissors' | 'crown';
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  image: string;
  imagePosition?: string;
  aspectClass: string;
  zoomClass?: string;
}

export interface TestimonialItem {
  id: string;
  brideName: string;
  ceremony: string;
  rating: number;
  quote: string;
  gownWorn: string;
}

/**
 * Replace HERO_VIDEO_URL with your own hosted MP4 runway/bridal video URL at any time.
 * By default it plays the locally bundled cinematic bridal reel from /public/videos/bridal-film.mp4.
 */
export const HERO_VIDEO_URL = '/videos/bridal-film.mp4';
export const HERO_POSTER_URL = '/src/assets/images/hero_poster_bridal_1797952008570.jpg';

export const BOUTIQUE_INFO = {
  brandName: 'Maison Meher',
  tagline: 'Luxury Bridal Couture',
  address: 'Balaguda, Chandrayangutta, Hyderabad, Telangana, India',
  shortLocation: 'Chandrayangutta, Hyderabad',
  phoneDisplay: '+91 99903 46156',
  phoneRaw: '9990346156',
  email: 'appointments@maisonmeher.in',
  hours: 'Tuesday – Sunday · 11:00 AM to 8:30 PM',
  hoursNote: 'Private bridal trials by appointment',
  instagramUrl: 'https://instagram.com',
  facebookUrl: 'https://facebook.com',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Balaguda,+Chandrayangutta,+Hyderabad,+Telangana,+India&output=embed',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Balaguda+Chandrayangutta+Hyderabad+Telangana+India',
};

export const CATEGORIES: BridalCategory[] = [
  'All',
  'Bridal Gowns',
  'Luxury Wedding Dresses',
  'Reception Dresses',
  'Engagement Dresses',
  'Designer Dresses',
  'Traditional Wedding Dresses',
];

export const ASSETS = {
  heroPoster: '/src/assets/images/hero_poster_bridal_1797952008570.jpg',
  bridalIvory: '/src/assets/images/gown_bridal_ivory_1797952009051.jpg',
  luxuryMermaid: '/src/assets/images/gown_luxury_mermaid_1797952007399.jpg',
  receptionChampagne: '/src/assets/images/gown_reception_champagne_1797952009125.jpg',
  traditionalBridal: '/src/assets/images/gown_traditional_bridal_1797952010643.jpg',
  atelierDetail: '/src/assets/images/boutique_atelier_detail_1797952010907.jpg',
};

/**
 * Easy-to-update product catalogue. All prices are in Indian Rupees (INR).
 */
export const PRODUCTS: BridalProduct[] = [
  {
    id: 'celeste-chantilly-ballgown',
    name: 'Celeste Chantilly Ballgown',
    category: 'Bridal Gowns',
    shortDescription:
      'Ivory silk-tulle ballgown with hand-appliquéd French Chantilly lace bodice and pearl-edged straps.',
    fullDescription:
      'Crafted over 180 hours in our atelier, the Celeste silhouette balances timeless romance with featherlight structure. Softly boned ivory lace gives way to layered silk tulle that catches every ray of light as you walk down the aisle.',
    priceINR: 89500,
    image: ASSETS.bridalIvory,
    imagePosition: 'object-top',
    isNewArrival: true,
    fabric: 'French Chantilly Lace & Silk Tulle',
    silhouette: 'Classic Cathedral Ballgown',
    embroidery: 'Freshwater pearl & tonal threadwork',
    color: 'Warm Ivory',
    leadTime: '4–6 weeks made to measure',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom'],
  },
  {
    id: 'aurelia-pearl-mermaid',
    name: 'Aurelia Botanical Mermaid',
    category: 'Luxury Wedding Dresses',
    shortDescription:
      'Sculpted champagne-nude mermaid gown featuring sheer illusion back buttons and cascading floral lace train.',
    fullDescription:
      'Designed for the bride who seeks quiet drama and architectural grace. Hand-placed botanical appliqués contour the bodice before flowing into a cathedral-length tulle train fastened with delicate silk-covered buttons.',
    priceINR: 124000,
    image: ASSETS.luxuryMermaid,
    imagePosition: 'object-top',
    isNewArrival: true,
    fabric: 'Illusion Tulle & Botanical Alençon Lace',
    silhouette: 'Fitted Mermaid with Sweeping Train',
    embroidery: 'Hand-sewn micro beads & relief lace',
    color: 'Champagne Nude / Ivory',
    leadTime: '6–8 weeks bespoke couture',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom'],
  },
  {
    id: 'seraphina-draped-satin',
    name: 'Seraphina Liquid Satin Gown',
    category: 'Reception Dresses',
    shortDescription:
      'Luminous champagne silk-satin reception gown with softly draped off-shoulder neckline and fluid sweep train.',
    fullDescription:
      'Effortless evening opulence inspired by old-world glamour. Bias-cut liquid satin glides seamlessly along the body while hand-ruched off-shoulder sleeves frame the collarbone under chandelier and candlelight.',
    priceINR: 72000,
    image: ASSETS.receptionChampagne,
    imagePosition: 'object-top',
    isNewArrival: true,
    fabric: 'Heavyweight Mulberry Silk Satin',
    silhouette: 'Draped Column with Side Sweep',
    embroidery: 'Pure sculptural draping',
    color: 'Soft Champagne Gold',
    leadTime: '3–5 weeks custom fitted',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom'],
  },
  {
    id: 'zoya-zardozi-heirloom',
    name: 'Zoya Ivory Zardozi Ensemble',
    category: 'Traditional Wedding Dresses',
    shortDescription:
      'Heirloom ivory and antique-gold zardozi bridal lehenga gown paired with a scalloped organza veil.',
    fullDescription:
      'Honouring Hyderabad’s royal craftsmanship through a refined ivory palette. Artisans hand-embroider intricate antique gold zardozi, dabka, and pearl motifs across silk organza, finished with a whisper-sheer scalloped dupatta.',
    priceINR: 165000,
    image: ASSETS.traditionalBridal,
    imagePosition: 'object-top',
    isNewArrival: true,
    fabric: 'Handloom Silk & Sheer Organza',
    silhouette: 'Regal Traditional Flared Lehenga',
    embroidery: 'Antique gold zardozi, dabka & pearls',
    color: 'Antique Ivory & Muted Gold',
    leadTime: '8–10 weeks artisanal heirloom',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom'],
  },
  {
    id: 'elodie-pearl-bodice-gown',
    name: 'Elodie Atelier Lace Dress',
    category: 'Engagement Dresses',
    shortDescription:
      'Refined champagne engagement dress with sculpted sweetheart corset, scattered freshwater pearls, and flowing skirt.',
    fullDescription:
      'Created for intimate engagement celebrations and sangeet evenings. Delicate pearl clusters shimmer softly against warm ivory lace, paired with a fluid skirt designed for graceful movement.',
    priceINR: 54500,
    image: ASSETS.atelierDetail,
    imagePosition: 'object-center',
    isNewArrival: true,
    fabric: 'Embroidered Tulle & Silk Crepe Lining',
    silhouette: 'Soft A-Line Engagement Silhouette',
    embroidery: 'Hand-stitched freshwater pearl clusters',
    color: 'Warm Cream & Pearl',
    leadTime: '3–4 weeks made to order',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom'],
  },
  {
    id: 'camille-organza-cathedral',
    name: 'Camille Cathedral Organza',
    category: 'Designer Dresses',
    shortDescription:
      'Ethereal silk-organza designer wedding dress finished with a flowing chapel veil and softly pleated waist.',
    fullDescription:
      'A study in luminous lightness and architectural motion. Sheer silk organza billows effortlessly with every step, complemented by delicate pearl trim along the veil edge for unforgettable outdoor photography.',
    priceINR: 142000,
    image: ASSETS.heroPoster,
    imagePosition: 'object-center',
    isNewArrival: false,
    fabric: 'Italian Silk Organza & Soft Net',
    silhouette: 'Flowing A-Line with Cathedral Veil',
    embroidery: 'Minimal couture hand-finished hems',
    color: 'Pure Warm Ivory',
    leadTime: '5–7 weeks bespoke tailoring',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom'],
  },
  {
    id: 'noor-illusion-train-gown',
    name: 'Noor Illusion Lace Couture',
    category: 'Luxury Wedding Dresses',
    shortDescription:
      'Delicate backless bridal couture gown with shimmering leaf appliqué and detachable sheer overskirt.',
    fullDescription:
      'Transition gracefully from ceremony grandeur to evening elegance with a whisper-light detachable organza overskirt layered over a hand-embroidered botanical lace silhouette.',
    priceINR: 138000,
    image: ASSETS.luxuryMermaid,
    imagePosition: 'object-[50%_75%]',
    isNewArrival: false,
    fabric: 'French Tulle & Silk Chiffon Overskirt',
    silhouette: 'Two-Piece Convertible Mermaid',
    embroidery: 'Pearl buttons & botanical lace',
    color: 'Soft Nude & Ivory',
    leadTime: '6–8 weeks made to measure',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom'],
  },
  {
    id: 'mahira-champagne-corset',
    name: 'Mahira Evening Satin Gown',
    category: 'Reception Dresses',
    shortDescription:
      'Sculpted reception dress in warm champagne satin featuring soft corsetry and subtle draped sleeves.',
    fullDescription:
      'Tailored to flatter with couture internal corsetry and silky matte sheen. An understated choice for modern black-tie receptions and twilight courtyard celebrations.',
    priceINR: 68500,
    image: ASSETS.receptionChampagne,
    imagePosition: 'object-[50%_22%]',
    isNewArrival: false,
    fabric: 'Duchess Silk Satin',
    silhouette: 'Corseted Draped Gown',
    embroidery: 'Hand-pleated artisanal bodice',
    color: 'Champagne Beige',
    leadTime: '3–5 weeks custom tailored',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom'],
  },
  {
    id: 'inaya-velvet-pearl-bridal',
    name: 'Inaya Royal Nikah Couture',
    category: 'Traditional Wedding Dresses',
    shortDescription:
      'Graceful traditional wedding attire blending ivory silk, delicate hand-knotted pearls, and antique gold border.',
    fullDescription:
      'Inspired by Hyderabadi heirloom elegance, this refined ivory ensemble balances airy comfort for day ceremonies with opulent handwork that shines warmly under evening lights.',
    priceINR: 152000,
    image: ASSETS.traditionalBridal,
    imagePosition: 'object-[50%_38%]',
    isNewArrival: true,
    fabric: 'Chanderi Silk & Tissue Organza',
    silhouette: 'Traditional Royal Bridal Ensemble',
    embroidery: 'Fine zardozi, resham & pearl edging',
    color: 'Ivory & Antique Gold',
    leadTime: '7–9 weeks bespoke couture',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom'],
  },
];

export const FEATURED_EDITORIAL: EditorialStory[] = [
  {
    id: 'art-veil',
    number: '01',
    eyebrow: 'Signature Bridal Gown',
    title: 'Whispers of Ivory Silk & Light',
    description:
      'Engineered to move like morning mist, our signature silk-tulle silhouettes pair delicate Chantilly corsetry with whisper-light cathedral veils for effortless poise from your first step to your final dance.',
    detailLine: 'French Chantilly Lace · Hand-finished Cathedral Veil',
    image: ASSETS.bridalIvory,
    imagePosition: 'object-top',
    linkedProductId: 'celeste-chantilly-ballgown',
    layout: 'left',
  },
  {
    id: 'art-back',
    number: '02',
    eyebrow: 'Couture Craftsmanship',
    title: 'Poetry in Every Hand-Stitched Detail',
    description:
      'From thirty-two silk-covered illusion buttons tracing the spine to botanical lace appliqués anchored entirely by hand, every gown reveals new artistry with every turn.',
    detailLine: '180+ Hours of Artisan Handwork · Bespoke Fit',
    image: ASSETS.luxuryMermaid,
    imagePosition: 'object-top',
    linkedProductId: 'aurelia-pearl-mermaid',
    layout: 'right',
  },
  {
    id: 'art-heritage',
    number: '03',
    eyebrow: 'Modern Heritage',
    title: 'Royal Tradition, Quietly Refined',
    description:
      'Our traditional bridal line marries time-honoured antique gold zardozi and delicate pearl edging with luminous ivory palettes tailored for contemporary celebrations.',
    detailLine: 'Antique Gold Zardozi · Sheer Scalloped Organza',
    image: ASSETS.traditionalBridal,
    imagePosition: 'object-top',
    linkedProductId: 'zoya-zardozi-heirloom',
    layout: 'left',
  },
];

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    id: 'exclusive-designs',
    title: 'Exclusive Bridal Designs',
    description:
      'Limited-edition silhouettes curated and drafted in-house so every bride wears something unmistakably personal.',
    icon: 'sparkles',
  },
  {
    id: 'premium-quality',
    title: 'Premium Quality',
    description:
      'Pure silk satins, French Chantilly lace, Italian organza, and hand-stitched pearls sourced for luminous drape and longevity.',
    icon: 'gem',
  },
  {
    id: 'personalized-styling',
    title: 'Personalized Styling',
    description:
      'Dedicated one-on-one consultations covering silhouette selection, veil pairing, jewellery balance, and custom alterations.',
    icon: 'scissors',
  },
  {
    id: 'wedding-collections',
    title: 'Beautiful Wedding Collections',
    description:
      'Thoughtfully composed ensembles spanning engagement, bridal ceremony, traditional celebrations, and evening receptions.',
    icon: 'crown',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Cathedral Veil Study',
    caption: 'Silk-organza veil catching late afternoon light inside our lookbook hall.',
    category: 'Bridal Lookbook',
    image: ASSETS.heroPoster,
    imagePosition: 'object-center',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-2',
    title: 'Chantilly Lace & Tulle',
    caption: 'Full-length ivory ballgown framed beneath warm limewash plaster arches.',
    category: 'Bridal Gowns',
    image: ASSETS.bridalIvory,
    imagePosition: 'object-top',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-3',
    title: 'Pearls & Atelier Craft',
    caption: 'Hand-sewn freshwater pearls, antique brass shears, and champagne silk swatches.',
    category: 'Embroidery Details',
    image: ASSETS.atelierDetail,
    imagePosition: 'object-center',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'gal-4',
    title: 'Twilight Champagne Satin',
    caption: 'Liquid silk evening gown designed for graceful reception celebrations.',
    category: 'Reception Couture',
    image: ASSETS.receptionChampagne,
    imagePosition: 'object-top',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-5',
    title: 'Antique Gold Zardozi',
    caption: 'Heirloom ivory bridal ensemble beneath hand-carved sandstone arches.',
    category: 'Traditional Bridal',
    image: ASSETS.traditionalBridal,
    imagePosition: 'object-top',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-6',
    title: 'Botanical Back Silhouette',
    caption: 'Sheer illusion back buttons dissolving into a sculpted lace train.',
    category: 'Silhouettes',
    image: ASSETS.luxuryMermaid,
    imagePosition: 'object-top',
    aspectClass: 'aspect-[4/5]',
  },
];

/**
 * Sample testimonials clearly marked as editable placeholders for the boutique owner.
 */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    brideName: 'Aisha Rahman',
    ceremony: 'Nikah & Reception · Hyderabad',
    rating: 5,
    quote:
      'Walking into the boutique felt calm and deeply personal. My ivory zardozi gown fitted like a dream without a single hurried alteration, and the sheer veil looked extraordinary in every photograph.',
    gownWorn: 'Zoya Ivory Zardozi Ensemble',
  },
  {
    id: 'test-2',
    brideName: 'Meera Krishnan',
    ceremony: 'Garden Ceremony · Jubilee Hills',
    rating: 5,
    quote:
      'I had searched across three cities for a gown with understated luxury rather than heavy stiffness. The Chantilly ballgown was featherlight, luminous, and crafted with remarkable care.',
    gownWorn: 'Celeste Chantilly Ballgown',
  },
  {
    id: 'test-3',
    brideName: 'Sana Siddiqui',
    ceremony: 'Evening Reception · Banjara Hills',
    rating: 5,
    quote:
      'From our first WhatsApp enquiry to the final trial in Chandrayangutta, the styling team listened patiently to every detail. My champagne satin gown drew compliments all evening.',
    gownWorn: 'Seraphina Liquid Satin Gown',
  },
];
