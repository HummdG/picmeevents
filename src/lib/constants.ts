export const SITE = {
  name: 'Pic Me Events',
  tagline: 'Luxury Event Styling & Experiences',
  description:
    'Bespoke event styling, luxury installations, and unforgettable experiences. Pic Me Events crafts extraordinary moments for weddings, birthdays, and celebrations.',
}

export const WHATSAPP_NUMBER = '447384723167'
export const WHATSAPP_MESSAGE = "Hi, I'd like to enquire about an upcoming event."
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export type ServiceItem =
  | {
      type: 'service'
      icon: string
      title: string
      description: string
    }
  | {
      type: 'package'
      badge: string
      title: string
      subtitle?: string
      description: string
      price: string
      priceNote?: string
      includes: string[]
    }

export const SERVICES: ServiceItem[] = [
  // Real packages
  {
    type: 'package',
    badge: 'Signature Package',
    title: 'A Grandeur Experience',
    subtitle: 'Vintage Edition',
    description:
      'Our most celebrated package: a complete luxury event experience combining iconic photo moments with unforgettable entertainment and sweet indulgence.',
    price: '£799.00',
    priceNote: 'T&Cs Apply',
    includes: ['Vintage Photo Booth', 'Mini Dutch Pancakes', 'Sparklers'],
  },
  {
    type: 'package',
    badge: 'Exclusive Offer',
    title: 'Mirror Photo Booth',
    description:
      'Our signature interactive mirror booth creates a centrepiece moment your guests will never forget. Sleek, modern, and endlessly entertaining.',
    price: 'From £349.00',
    priceNote: 'DM for more info',
    includes: [],
  },
  // General services
  {
    type: 'service',
    icon: 'Sparkles',
    title: 'Luxury Wedding Styling',
    description:
      'From intimate ceremonies to grand receptions, we craft the exact atmosphere your love story deserves, with every detail considered and every moment elevated.',
  },
  {
    type: 'service',
    icon: 'Cake',
    title: 'Bespoke Birthday Experiences',
    description:
      'Milestone birthdays demand more than decoration. We design immersive experiences that celebrate the person as much as the occasion.',
  },
  {
    type: 'service',
    icon: 'Palette',
    title: 'Custom Celebration Design',
    description:
      'No templates, no off-the-shelf packages. Every celebration is designed from scratch around your vision, theme, and story.',
  },
  {
    type: 'service',
    icon: 'Heart',
    title: 'Intimate Gathering Styling',
    description:
      'Small gatherings deserve the same craft and attention as grand affairs. We bring luxury to every scale of event.',
  },
]

export const GALLERY_IMAGES = [
  {
    src: '/gallery/pic1.png',
    alt: 'Vogue cover frame installation, couples portrait experience',
    width: 472,
    height: 625,
    promo: false,
  },
  {
    src: '/gallery/pic2.png',
    alt: 'Mini Dutch pancake experience station, bespoke food installation',
    width: 466,
    height: 620,
    promo: false,
  },
  {
    src: '/gallery/pic3.png',
    alt: 'South Asian wedding ceremony setup with ambient lighting',
    width: 466,
    height: 616,
    promo: false,
  },
  {
    src: '/gallery/pic4.png',
    alt: 'Pic Me Events branded photo booth experience',
    width: 457,
    height: 622,
    promo: false,
  },
  {
    src: '/gallery/pic5.png',
    alt: '360 video booth experience with branded platform',
    width: 460,
    height: 616,
    promo: false,
  },
  {
    src: '/gallery/pic6.png',
    alt: 'Premium birthday venue styling with LED dance floor and live entertainment',
    width: 462,
    height: 613,
    promo: false,
  },
  {
    src: '/gallery/pic7.png',
    alt: 'A Grandeur Experience Vintage Edition luxury package',
    width: 622,
    height: 1047,
    promo: true,
  },
  {
    src: '/gallery/pic8.png',
    alt: 'Mirror photo booth signature experience package',
    width: 601,
    height: 1021,
    promo: true,
  },
]

// Display order for gallery masonry grid (index into GALLERY_IMAGES)
// Taller promo cards (indices 6,7) placed in cols 1+2 for natural height variation
export const GALLERY_DISPLAY_ORDER = [0, 2, 1, 3, 6, 7, 5, 4]

export const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    role: 'Wedding Client',
    rating: 5,
    text: 'Pic Me Events transformed our wedding into something beyond what we imagined. Every guest was in awe. The installations were breathtaking and the team handled every detail flawlessly. Worth every penny and more.',
  },
  {
    name: 'Marcus & Diane',
    role: 'Anniversary Celebration',
    rating: 5,
    text: 'We wanted our 25th anniversary to feel like a true event, not just a party. The team delivered something utterly spectacular. The attention to detail in the styling was extraordinary. We felt like royalty.',
  },
  {
    name: 'Kezia Thompson',
    role: 'Birthday Experience Client',
    rating: 5,
    text: 'My 30th was a Grandeur Experience and it exceeded everything I expected. The mirror photo booth was the highlight of the night and guests are still talking about it months later.',
  },
  {
    name: 'Aisha & Krishan',
    role: 'Wedding Clients',
    rating: 5,
    text: 'From the first consultation to the final moment of the evening, Pic Me Events made us feel like royalty. The Vogue cover frame was iconic. Every single guest had a photo with it.',
  },
  {
    name: 'Sarah Williams',
    role: 'Corporate Gala Client',
    rating: 5,
    text: 'We hired Pic Me Events for our company gala dinner and the transformation of the venue was remarkable. Professional, creative, and truly premium service from start to finish.',
  },
]

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/picme.eventss/',
  facebook: 'https://facebook.com/picmeevents',
}
