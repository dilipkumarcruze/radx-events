import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Play,
  X,
  ArrowUpRight,
  ArrowRight,
  Check,
  CheckCircle2,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Video,
  Camera,
  Utensils,
  Palette,
  Compass,
  Menu,
  Maximize2,
  Send,
  Layers,
  Loader2,
  BadgeCheck,
} from 'lucide-react';

// ============================================================================
// 1. STUDIO & CONTACT CONFIGURATION (RADX - EVENT AND MEDIA SOLUTIONS)
// ============================================================================
const CONTACT_CONFIG = {
  brandName: 'RADX',
  brandTagline: 'EVENT AND MEDIA SOLUTIONS',
  brandSubTagline: 'EVENTS • PRODUCTION • BRANDING',
  logoSrc: '/radx-logo.jpg',
  address: '39, Sanjeevirayan kovil street, Old washermanpet, Chennai - 600021',
  mapsUrl:
    'https://www.google.com/maps/dir//RADX+Event+and+Media+Solutions,+39(13A,+Sanjeevarayan+Koil+St,+Sanjeevarayanpet,+Washermanpet,+Chennai,+Tamil+Nadu+600021/@13.1169877,80.2878786,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3a526f9b3ffe9d25:0x6542200e77233b50!2m2!1d80.2883131!2d13.118697?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
  phoneDisplay: '+91 73058 60998',
  phoneHref: 'tel:+917305860998',
  instagramUrl: 'https://www.instagram.com/radxeventandmediasolutions?utm_source=qr&evlk=M2ZxdTZ4NzNvcW96',
  youtubeUrl: 'https://youtube.com/@radxeventandmediasolution?si=S_UiPz-kFtqWCcrq',
  publicEmail: 'radxeventandmediasolutions@gmail.com',
  recipientEmail: 'radxeventandmediasolutions@gmail.com',
  sheetWebhookUrl: 'https://script.google.com/macros/s/AKfycbz99y_D9b8LcOj8dIebqvo4c5B7lS8076POmZsqnjGO6dA-LjARgoLNKmmY1fNMtRCr/exec',
  whatsappNumber: '917305860998',
  whatsappDisplay: '+91 73058 60998',
};

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'showcase', label: 'Showcase' },
  { id: 'services', label: 'Services' },
  { id: 'events', label: 'Events' },
  { id: 'process', label: 'Process' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Book' },
];

// ============================================================================
// 2. CENTRALIZED MEDIA ASSETS (Verified Playable Relatable Event Videos & Photos)
// ============================================================================
const MEDIA_CONFIG = {
  heroVideo: 'https://assets.mixkit.co/videos/5217/5217-720.mp4',
  heroPoster:
    'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=2000&q=85',

  showreelVideo: 'https://assets.mixkit.co/videos/4157/4157-720.mp4',
  showreelPoster:
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=2000&q=85',

  bentoDroneVideo: 'https://assets.mixkit.co/videos/4249/4249-720.mp4',
  bentoDronePoster:
    'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1400&q=80',

  bentoStageVideo: 'https://assets.mixkit.co/videos/4269/4269-720.mp4',
  bentoStagePoster:
    'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1400&q=80',

  bentoDecorImg:
    'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=80',

  bentoCateringImg:
    'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1400&q=80',

  bentoBoothVideo: 'https://assets.mixkit.co/videos/4341/4341-720.mp4',
  bentoBoothPoster:
    'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1400&q=80',

  filmstrip: [
    {
      src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80',
      label: 'Grand Mandap Architecture',
    },
    {
      src: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=900&q=80',
      label: '4K Aerial Drone Cinema',
    },
    {
      src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80',
      label: 'Corporate Keynote Production',
    },
    {
      src: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=80',
      label: 'Royal Floral Installations',
    },
    {
      src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80',
      label: 'Live Concert & LED Walls',
    },
    {
      src: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=900&q=80',
      label: 'Luxury Reception Styling',
    },
    {
      src: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=900&q=80',
      label: 'Artisanal Live Culinary Counters',
    },
    {
      src: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=80',
      label: 'Candid Bridal Storytelling',
    },
  ],
};

// ============================================================================
// 3. DATA: 4 SERVICE PILLARS & 22 EVENT CATEGORIES
// ============================================================================
const SERVICE_PILLARS = [
  {
    number: '01',
    title: 'Planning & Logistics',
    subtitle: 'Precision execution from blueprint to final applause',
    theme: 'dark',
    icon: Compass,
    image:
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1400&q=80',
    items: [
      'End-to-End Event Planning',
      'Venue Scouting & Booking',
      'Vendor & Artist Management',
      'Budget & Timeline Management',
      'Guest Hospitality & RSVP Management',
      'On-Site Coordination & Crowd Control',
      'Permissions & Licensing',
    ],
  },
  {
    number: '02',
    title: 'Visuals, Media & Production',
    subtitle: 'Cinema-grade aerial drone coverage, live LED walls & sound',
    theme: 'light',
    icon: Video,
    video: 'https://assets.mixkit.co/videos/4357/4357-720.mp4',
    image:
      'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1400&q=80',
    items: [
      'Drone Shoots & Aerial Videography',
      'Candid & Traditional Photography',
      'Cinematic Highlight Reels & Teasers',
      'Live Streaming & LED Wall Setup',
      'Stage, Sound & Lighting Design',
      '360-Degree Photo Booths',
    ],
  },
  {
    number: '03',
    title: 'Design & Decor',
    subtitle: 'Architectural stagecraft, 3D mockups & bespoke floral art',
    theme: 'dark',
    icon: Palette,
    image:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=80',
    items: [
      'Theme Conceptualization & 3D Mockups',
      'Stage & Mandap Decoration',
      'Floral & Balloon Arrangements',
      'Entrance & Walkway Styling',
      'Table Centerpieces & Props',
      'Custom Signage & Branding',
    ],
  },
  {
    number: '04',
    title: 'Food & Entertainment',
    subtitle: 'Curated live culinary experiences, celebrity acts & showstoppers',
    theme: 'light',
    icon: Utensils,
    image:
      'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1400&q=80',
    items: [
      'Catering & Live Food Counters',
      'Emcees / Anchors',
      'DJs, Live Bands & Dancers',
      'Celebrity & Stand-up Comedy Bookings',
      "Kids' Activities & Magic Shows",
      'Return Gifts & Hampers',
    ],
  },
];

const EVENT_CATEGORIES = [
  // Weddings (6)
  {
    name: 'Engagements',
    category: 'Weddings',
    tag: 'Signature Ceremony',
    image:
      'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Mehendi',
    category: 'Weddings',
    tag: 'Vibrant Daylight Decor',
    image:
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Sangeet',
    category: 'Weddings',
    tag: 'Concert Lighting & Sound',
    image:
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Muhurtham',
    category: 'Weddings',
    tag: 'Traditional Mandap Art',
    image:
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Receptions',
    category: 'Weddings',
    tag: 'Grand Ballroom Production',
    image:
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Destination Weddings',
    category: 'Weddings',
    tag: '360° Hospitality & Drone',
    image:
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=80',
  },
  // Social & Family (5)
  {
    name: 'Birthdays',
    category: 'Social & Family',
    tag: 'Custom Theme Worlds',
    image:
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Baby Showers (Seemantham)',
    category: 'Social & Family',
    tag: 'Bespoke Floral & Rituals',
    image:
      'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Anniversaries',
    category: 'Social & Family',
    tag: 'Intimate Luxury Soirees',
    image:
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Housewarmings',
    category: 'Social & Family',
    tag: 'Entrance & Catering',
    image:
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Puberty Ceremonies',
    category: 'Social & Family',
    tag: 'Heritage Stage & Photography',
    image:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80',
  },
  // Corporate (6)
  {
    name: 'Product Launches',
    category: 'Corporate',
    tag: '3D Mapping & Reveal FX',
    image:
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Conferences',
    category: 'Corporate',
    tag: 'Multi-Cam Live Streaming',
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Annual Days',
    category: 'Corporate',
    tag: 'Arena Sound & Stage',
    image:
      'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Team Outings',
    category: 'Corporate',
    tag: 'Curated Retreats & AV',
    image:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Award Nights',
    category: 'Corporate',
    tag: 'Red Carpet & Pyrotechnics',
    image:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Trade Shows',
    category: 'Corporate',
    tag: 'Custom Pavilions & Signage',
    image:
      'https://images.unsplash.com/photo-1560523159-4a9692d222ef?auto=format&fit=crop&w=900&q=80',
  },
  // Public & Institutional (5)
  {
    name: 'College Fests',
    category: 'Public & Institutional',
    tag: 'Pro-Night Concert Rigging',
    image:
      'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Concerts',
    category: 'Public & Institutional',
    tag: 'Line-Array Audio & Drone',
    image:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Marathons',
    category: 'Public & Institutional',
    tag: 'Crowd Control & Aerials',
    image:
      'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Cultural Festivals',
    category: 'Public & Institutional',
    tag: 'Grand Grounds & Permissions',
    image:
      'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Mall Activations',
    category: 'Public & Institutional',
    tag: '360° Booths & Emcees',
    image:
      'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=900&q=80',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & 3D Concept',
    detail:
      'Venue scouting, budget architecture, moodboards, and photorealistic 3D stage & decor mockups.',
  },
  {
    step: '02',
    title: 'Vendor, Artist & Licensing',
    detail:
      'Locking celebrity acts, sound & LED arrays, catering counters, RSVP desks, and municipal permissions.',
  },
  {
    step: '03',
    title: 'Set Build & Multi-Cam Rigging',
    detail:
      'On-site fabrication of mandaps, floral walkways, lighting trusses, and 4K FPV/gimbal drone flight checks.',
  },
  {
    step: '04',
    title: 'Showtime & Same-Day Reel',
    detail:
      'Precision cue-to-cue show calling, crowd hospitality, and rapid-turnaround cinematic highlight teasers.',
  },
];

const GALLERY_ITEMS = [
  {
    id: 'g1',
    type: 'video',
    title: '4K Coastal & Venue Drone Panorama',
    category: 'Aerial Production',
    poster:
      'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=85',
    video: 'https://assets.mixkit.co/videos/4249/4249-720.mp4',
  },
  {
    id: 'g2',
    type: 'photo',
    title: 'Royal Gold & Ivory Mandap',
    category: 'Design & Decor',
    poster:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'g3',
    type: 'video',
    title: 'Arena Concert Lighting & Live Crowd',
    category: 'Stage & Sound',
    poster:
      'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=85',
    video: 'https://assets.mixkit.co/videos/4269/4269-720.mp4',
  },
  {
    id: 'g4',
    type: 'photo',
    title: 'Grand Ballroom Chandelier Reception',
    category: 'Weddings',
    poster:
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'g5',
    type: 'video',
    title: 'Sangeet Night Sparkler Celebration',
    category: 'Highlight Reels',
    poster:
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=85',
    video: 'https://assets.mixkit.co/videos/4341/4341-720.mp4',
  },
  {
    id: 'g6',
    type: 'photo',
    title: 'Enterprise Tech Summit Keynote Stage',
    category: 'Corporate',
    poster:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'g7',
    type: 'video',
    title: 'Luxury Gala Banquet & Table Production',
    category: 'Hospitality & Decor',
    poster:
      'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=85',
    video: 'https://assets.mixkit.co/videos/5227/5227-720.mp4',
  },
  {
    id: 'g8',
    type: 'photo',
    title: 'Artisanal Live Culinary & Banquet Styling',
    category: 'Food & Hospitality',
    poster:
      'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1200&q=85',
  },
];

// ============================================================================
// 4. BRAND LOGO COMPONENT & INLINE SOCIAL SVG ICONS
// ============================================================================
const RadxLogoMark = ({ variant = 'header' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (variant === 'footer') {
    return !imgFailed ? (
      <img
        src={CONTACT_CONFIG.logoSrc}
        alt="RADX Event and Media Solutions"
        draggable={false}
        onError={() => setImgFailed(true)}
        className="h-24 w-auto object-contain mix-blend-multiply select-none"
      />
    ) : (
      <div className="flex flex-col">
        <span className="text-3xl font-extrabold tracking-widest text-[#111111]">
          R<span className="text-[#C89B2B]">A</span>D<span className="text-[#C89B2B]">X</span>
        </span>
        <span className="text-[10px] font-bold tracking-[0.26em] text-[#111111]/75 mt-1">
          EVENT AND MEDIA SOLUTIONS
        </span>
      </div>
    );
  }

  if (variant === 'avatar') {
    return !imgFailed ? (
      <img
        src={CONTACT_CONFIG.logoSrc}
        alt="RADX"
        draggable={false}
        onError={() => setImgFailed(true)}
        className="w-10 h-10 rounded-full object-contain bg-white shrink-0 select-none"
      />
    ) : (
      <div className="w-10 h-10 rounded-full bg-[#C89B2B] text-[#111111] font-extrabold flex items-center justify-center text-sm shrink-0">
        RX
      </div>
    );
  }

  // Header: Original RADX Logo Image Only (No Outer White Pill or Border)
  return (
    <div className="flex items-center gap-2.5 select-none">
      {!imgFailed ? (
        <img
          src={CONTACT_CONFIG.logoSrc}
          alt="RADX Event and Media Solutions"
          draggable={false}
          onError={() => setImgFailed(true)}
          className="h-9 w-9 rounded-lg object-cover shrink-0 transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <span className="w-8 h-8 rounded-full bg-[#C89B2B] flex items-center justify-center text-[#111111] font-extrabold text-xs group-hover:scale-105 transition-transform">
          RX
        </span>
      )}
      <div className="leading-none hidden sm:block">
        <span className="block text-[#F3EEE3] font-extrabold tracking-[0.18em] text-sm">
          {CONTACT_CONFIG.brandName}
        </span>
        <span className="block text-[#F3D98B]/80 text-[8.5px] tracking-[0.2em] uppercase mt-0.5">
          {CONTACT_CONFIG.brandTagline}
        </span>
      </div>
    </div>
  );
};

const FacebookIcon = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const YoutubeIcon = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" />
  </svg>
);

const WhatsAppIcon = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.758.459 3.475 1.331 4.988L2 22l5.184-1.359a9.926 9.926 0 0 0 4.847 1.258h.004c5.515 0 9.969-4.454 9.969-9.969A9.93 9.93 0 0 0 19.08 4.92 9.914 9.914 0 0 0 12.031 2zm5.814 14.262c-.245.691-1.425 1.32-1.976 1.404-.506.077-1.147.11-1.851-.114-.428-.136-.977-.318-1.68-.622-2.957-1.277-4.888-4.254-5.035-4.45-.147-.196-1.202-1.599-1.202-3.05 0-1.451.76-2.164 1.03-2.459.27-.295.589-.369.785-.369.196 0 .393.002.564.01.181.009.424-.069.663.506.245.59.834 2.036.908 2.183.073.147.122.319.024.515-.098.196-.147.319-.294.491-.147.172-.309.384-.441.515-.147.147-.301.307-.129.602.172.295.763 1.259 1.638 2.039 1.125 1.003 2.074 1.314 2.369 1.461.295.147.466.123.638-.074.172-.196.736-.859.932-1.154.196-.295.393-.246.663-.147.27.098 1.718.81 2.012.957.295.147.491.221.564.344.074.123.074.712-.171 1.403z" />
  </svg>
);

// ============================================================================
// 5. REUSABLE MOTION, MEDIA & LUXURY FORM POPOVER COMPONENTS
// ============================================================================
const AmbientVideoBackdrop = ({ videoSrc, posterSrc, className = '', overlayClass = '' }) => {
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <img
        src={posterSrc}
        alt=""
        className="w-full h-full object-cover scale-105"
        loading="lazy"
      />
      {!videoFailed && videoSrc && (
        <video
          key={videoSrc}
          src={videoSrc}
          poster={posterSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onError={() => setVideoFailed(true)}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
      {overlayClass && <div className={`absolute inset-0 ${overlayClass}`} />}
    </div>
  );
};

// Custom Luxury Dropdown (Replaces Native OS Select Popup)
const CustomLuxurySelect = ({ value, onChange, options, placeholder = 'Select option' }) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const onOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutsideClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onOutsideClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const selectedObj = options.find((opt) => opt.value === value);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`w-full px-4 py-3 rounded-xl bg-[#111111]/[0.05] border text-sm font-semibold flex items-center justify-between gap-2 text-left transition-all cursor-pointer ${
          open
            ? 'border-[#C89B2B] ring-2 ring-[#C89B2B]/20 bg-[#111111]/[0.08]'
            : 'border-[#111111]/15 hover:border-[#C89B2B]/70'
        }`}
      >
        <span className="truncate text-[#111111]">
          {selectedObj ? selectedObj.label : placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#B8891E] shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          style={{
            boxShadow:
              '0 22px 45px -10px rgba(0, 0, 0, 0.55), inset 0 1px 0 0 rgba(243, 217, 139, 0.22)',
          }}
          className="absolute left-0 right-0 mt-2 z-40 rounded-2xl bg-[#111111]/95 backdrop-blur-2xl border border-[#C89B2B]/40 p-1.5 overflow-hidden"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`w-full px-3.5 py-2.5 rounded-xl text-left flex items-center justify-between gap-2 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#C89B2B] text-[#111111] font-extrabold shadow-sm'
                    : 'text-[#F3EEE3] hover:bg-[#F3EEE3]/10 hover:text-[#F3D98B] font-medium'
                }`}
              >
                <div>
                  <div className="text-xs sm:text-sm leading-tight">{opt.label}</div>
                  {opt.sub && (
                    <div
                      className={`text-[10px] mt-0.5 ${
                        isSelected ? 'text-[#111111]/75 font-semibold' : 'text-[#F3EEE3]/50'
                      }`}
                    >
                      {opt.sub}
                    </div>
                  )}
                </div>
                {isSelected && <Check className="w-4 h-4 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

// Custom Luxury Calendar Date Picker (Replaces Native OS Date Popup)
const CustomLuxuryDatePicker = ({ value, onChange }) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const parseDateStr = (str) => {
    if (!str) return null;
    const [y, m, d] = str.split('-').map(Number);
    if (!y || !m || !d) return null;
    return new Date(y, m - 1, d);
  };

  const selectedDate = parseDateStr(value);
  const initialDate = selectedDate || new Date();
  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());

  useEffect(() => {
    const onOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutsideClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onOutsideClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  const formatDisplayDate = (dateObj) => {
    if (!dateObj) return 'Select Target Date';
    return dateObj.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const toIsoString = (y, m, d) => {
    const mm = String(m + 1).padStart(2, '0');
    const dd = String(d).padStart(2, '0');
    return `${y}-${mm}-${dd}`;
  };

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayWeekday = new Date(viewYear, viewMonth, 1).getDay();

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const today = new Date();
  const todayIso = toIsoString(today.getFullYear(), today.getMonth(), today.getDate());

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`w-full px-4 py-3 rounded-xl bg-[#111111]/[0.05] border text-sm font-semibold flex items-center justify-between gap-2 text-left transition-all cursor-pointer ${
          open
            ? 'border-[#C89B2B] ring-2 ring-[#C89B2B]/20 bg-[#111111]/[0.08]'
            : 'border-[#111111]/15 hover:border-[#C89B2B]/70'
        }`}
      >
        <span className={selectedDate ? 'text-[#111111]' : 'text-[#111111]/55 font-medium'}>
          {formatDisplayDate(selectedDate)}
        </span>
        <Calendar className="w-4 h-4 text-[#B8891E] shrink-0" />
      </button>

      {open && (
        <div
          style={{
            boxShadow:
              '0 24px 50px -12px rgba(0, 0, 0, 0.6), inset 0 1px 0 0 rgba(243, 217, 139, 0.24)',
          }}
          className="absolute left-0 mt-2 z-40 w-72 rounded-2xl bg-[#111111]/95 backdrop-blur-2xl border border-[#C89B2B]/40 p-4 text-[#F3EEE3]"
        >
          {/* Month / Year Header */}
          <div className="flex items-center justify-between pb-3 border-b border-[#F3EEE3]/10">
            <span className="text-sm font-extrabold tracking-wide text-[#F3EEE3]">
              {monthNames[viewMonth]}{' '}
              <span className="text-[#C89B2B]">{viewYear}</span>
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrevMonth}
                aria-label="Previous Month"
                className="w-7 h-7 rounded-full bg-[#F3EEE3]/10 hover:bg-[#C89B2B] hover:text-[#111111] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextMonth}
                aria-label="Next Month"
                className="w-7 h-7 rounded-full bg-[#F3EEE3]/10 hover:bg-[#C89B2B] hover:text-[#111111] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Weekday Labels */}
          <div className="grid grid-cols-7 gap-1 mt-3 text-center">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
              <span
                key={d}
                className="text-[10px] font-extrabold uppercase tracking-wider text-[#F3D98B]/75 py-1"
              >
                {d}
              </span>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1 mt-1 text-center">
            {Array.from({ length: firstDayWeekday }).map((_, idx) => (
              <span key={`empty-${idx}`} className="h-8" />
            ))}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const dayNum = idx + 1;
              const iso = toIsoString(viewYear, viewMonth, dayNum);
              const isSelected = value === iso;
              const isToday = todayIso === iso;

              return (
                <button
                  key={dayNum}
                  type="button"
                  onClick={() => {
                    onChange(iso);
                    setOpen(false);
                  }}
                  className={`h-8 w-8 mx-auto rounded-full text-xs font-bold flex items-center justify-center transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#C89B2B] text-[#111111] font-extrabold shadow-md shadow-[#C89B2B]/40'
                      : isToday
                      ? 'border border-[#C89B2B] text-[#F3D98B] hover:bg-[#C89B2B]/20'
                      : 'text-[#F3EEE3]/85 hover:bg-[#F3EEE3]/12 hover:text-[#F3D98B]'
                  }`}
                >
                  {dayNum}
                </button>
              );
            })}
          </div>

          {/* Bottom Quick Actions */}
          <div className="mt-3 pt-2.5 border-t border-[#F3EEE3]/10 flex items-center justify-between text-xs font-bold">
            <button
              type="button"
              onClick={() => {
                onChange('');
                setOpen(false);
              }}
              className="px-2.5 py-1 rounded-lg text-[#F3EEE3]/65 hover:text-[#F3EEE3] hover:bg-[#F3EEE3]/10 transition-colors cursor-pointer"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => {
                setViewYear(today.getFullYear());
                setViewMonth(today.getMonth());
                onChange(todayIso);
                setOpen(false);
              }}
              className="px-3 py-1 rounded-lg bg-[#C89B2B]/20 text-[#F3D98B] hover:bg-[#C89B2B] hover:text-[#111111] transition-colors cursor-pointer"
            >
              Today
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Clean Pointer-Only Custom Desktop Cursor (Metallic Gold)
const CustomInteractiveCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const [isPointerHover, setIsPointerHover] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    let rafId;
    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);

      const target = e.target;
      const clickable = target?.closest(
        'a, button, input, select, textarea, [data-interactive="true"]'
      );
      setIsPointerHover(Boolean(clickable));
    };

    const onLeave = () => setVisible(false);

    const animate = () => {
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.18;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%) scale(${isPointerHover ? 1.55 : 1})`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [visible, isPointerHover]);

  if (!visible) return null;

  return (
    <div className="hidden lg:block pointer-events-none fixed inset-0 z-[9999]">
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-[#C89B2B] transition-opacity duration-200"
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 w-9 h-9 rounded-full border transition-colors duration-200 ${
          isPointerHover
            ? 'border-[#C89B2B] bg-[#C89B2B]/12'
            : 'border-[#C89B2B]/65'
        }`}
      />
    </div>
  );
};

// Magnetic CTA Button
const MagneticButton = ({ children, onClick, className = '', type = 'button', disabled = false }) => {
  const btnRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!btnRef.current || disabled) return;
    const rect = btnRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => setOffset({ x: 0, y: 0 });

  return (
    <button
      ref={btnRef}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
      className={`transition-transform duration-200 ease-out ${className}`}
    >
      {children}
    </button>
  );
};

// 3D Tilt + Radial Metallic Gold Spotlight Card
const SpotlightTiltCard = ({ children, className = '', onClick }) => {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 9,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      className={`relative transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-20"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(450px circle at ${tilt.gx}% ${tilt.gy}%, rgba(200, 155, 43, 0.24), transparent 65%)`,
        }}
      />
      {children}
    </div>
  );
};

// ============================================================================
// 6. APPLE LIQUID GLASS FLOATING HEADER
// ============================================================================
const LiquidGlassNavbar = ({ activeSection, scrollProgress, onNavigate }) => {
  const pillRef = useRef(null);
  const [sheen, setSheen] = useState({ x: 50, y: 50, active: false });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMouseMove = (e) => {
    if (!pillRef.current) return;
    const rect = pillRef.current.getBoundingClientRect();
    setSheen({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 flex justify-center pointer-events-none">
        <div
          ref={pillRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setSheen((s) => ({ ...s, active: false }))}
          style={{
            background:
              'linear-gradient(180deg, rgba(28, 28, 28, 0.80) 0%, rgba(17, 17, 17, 0.88) 100%)',
            boxShadow:
              '0 20px 45px -12px rgba(0, 0, 0, 0.48), inset 0 1px 0 0 rgba(243, 238, 227, 0.28), inset 0 -1px 0 0 rgba(200, 155, 43, 0.28)',
          }}
          className="pointer-events-auto relative w-full max-w-5xl rounded-full backdrop-blur-2xl border border-[#F3EEE3]/15 px-4 sm:px-6 py-2.5 flex items-center justify-between overflow-hidden transition-all duration-300"
        >
          {/* Liquid Glass Specular Sheen */}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: sheen.active ? 1 : 0,
              background: `radial-gradient(260px circle at ${sheen.x}% ${sheen.y}%, rgba(243, 217, 139, 0.16), transparent 70%)`,
            }}
          />

          {/* Scroll Progress Gold Hairline */}
          <div
            className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#C89B2B] via-[#F3D98B] to-[#F3EEE3] transition-all duration-150"
            style={{ width: `${scrollProgress}%` }}
          />

          {/* Brand Logo & Wordmark */}
          <button
            onClick={() => onNavigate('home')}
            className="relative z-10 text-left group cursor-pointer"
          >
            <RadxLogoMark variant="header" />
          </button>

          {/* Desktop Navigation */}
          <nav className="relative z-10 hidden md:flex items-center gap-1 bg-[#F3EEE3]/[0.06] rounded-full p-1 border border-[#F3EEE3]/10">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#F3EEE3] text-[#111111] shadow-sm'
                      : 'text-[#F3EEE3]/80 hover:text-[#F3D98B]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Trigger */}
          <div className="relative z-10 flex items-center gap-2">
            <MagneticButton
              onClick={() => onNavigate('contact')}
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#C89B2B] hover:bg-[#D9AC3A] text-[#111111] text-xs font-extrabold px-4 py-2 rounded-full shadow-lg shadow-[#C89B2B]/30 cursor-pointer"
            >
              <span>Book Event</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </MagneticButton>

            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="md:hidden w-9 h-9 rounded-full bg-[#F3EEE3]/10 border border-[#F3EEE3]/15 flex items-center justify-center text-[#F3EEE3]"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Liquid Glass Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-4 top-20 z-50 md:hidden rounded-3xl bg-[#111111]/95 backdrop-blur-2xl border border-[#F3EEE3]/15 p-5 shadow-2xl">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`px-4 py-3 rounded-2xl text-left text-sm font-semibold transition-colors ${
                  activeSection === item.id
                    ? 'bg-[#C89B2B] text-[#111111] font-extrabold'
                    : 'bg-[#F3EEE3]/5 text-[#F3EEE3]/85 hover:bg-[#F3EEE3]/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

// ============================================================================
// 7. HERO SECTION WITH PARALLAX & KINETIC TYPOGRAPHY
// ============================================================================
const HeroSection = ({ onNavigate, onOpenShowreel }) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(Math.min(window.scrollY, 800));
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen bg-[#111111] text-[#F3EEE3] flex flex-col justify-between pt-28 pb-10 px-5 sm:px-10 overflow-hidden"
    >
      {/* Parallax Video + High-Res Poster Backdrop */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{
          transform: `translate3d(0, ${scrollY * 0.25}px, 0) scale(${1 + scrollY * 0.00018})`,
        }}
      >
        <AmbientVideoBackdrop
          videoSrc={MEDIA_CONFIG.heroVideo}
          posterSrc={MEDIA_CONFIG.heroPoster}
          overlayClass="bg-gradient-to-b from-[#111111]/85 via-[#111111]/65 to-[#111111]"
        />
      </div>

      {/* Morphing Metallic Gold & Cream Ambient Aurora Blobs */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-[#C89B2B]/25 blur-[130px] animate-pulse" />
      <div className="pointer-events-none absolute bottom-10 -left-24 w-[380px] h-[380px] rounded-full bg-[#F3EEE3]/10 blur-[120px]" />

      {/* Top Editorial Kicker */}
      <div className="relative z-10 max-w-7xl mx-auto w-full pt-6">
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#F3EEE3]/10 backdrop-blur-md border border-[#C89B2B]/30 text-xs font-semibold tracking-wider uppercase text-[#F3EEE3]">
          <span className="w-2 h-2 rounded-full bg-[#C89B2B] animate-ping" />
          <span>RADX — Events • Production • Branding</span>
        </div>
      </div>

      {/* Main Kinetic Display Headline */}
      <div className="relative z-10 max-w-7xl mx-auto w-full my-auto py-10">
        <h1 className="text-4xl sm:text-6xl lg:text-8xl font-extrabold tracking-tight leading-[1.02] text-[#F3EEE3]">
          <span className="block">Unforgettable</span>
          <span className="block mt-1">
            Events,{' '}
            <span className="font-serif italic font-normal text-[#C89B2B] underline decoration-[#C89B2B]/55 decoration-2 underline-offset-8">
              Engineered
            </span>
          </span>
          <span className="block mt-1">From Ground to Sky.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base sm:text-lg text-[#F3EEE3]/75 leading-relaxed">
          From bespoke floral mandaps, concert-grade LED & line-array sound, and celebrity hospitality to cinema-grade 4K drone aerials—RADX orchestrates weddings, corporate launches, and arena festivals end-to-end.
        </p>

        {/* Action Row */}
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <MagneticButton
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2.5 bg-[#C89B2B] hover:bg-[#D9AC3A] text-[#111111] font-extrabold px-7 py-4 rounded-full text-sm sm:text-base shadow-xl shadow-[#C89B2B]/30 cursor-pointer"
          >
            <span>Plan Your Celebration</span>
            <ArrowRight className="w-4 h-4" />
          </MagneticButton>

          <button
            onClick={onOpenShowreel}
            className="inline-flex items-center gap-3 px-6 py-4 rounded-full bg-[#F3EEE3]/10 hover:bg-[#F3EEE3]/18 backdrop-blur-md border border-[#F3EEE3]/20 text-[#F3EEE3] font-semibold text-sm sm:text-base transition-all cursor-pointer group"
          >
            <span className="w-8 h-8 rounded-full bg-[#F3EEE3] text-[#111111] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
            </span>
            <span>Watch Production Reel</span>
          </button>
        </div>
      </div>

      {/* Bottom Metric Bar */}
      <div className="relative z-10 max-w-7xl mx-auto w-full border-t border-[#F3EEE3]/15 pt-6 grid grid-cols-2 sm:grid-cols-4 gap-6">
        {[
          { val: '450+', label: 'Grand Events Executed' },
          { val: '4K / 60fps', label: 'FPV & Gimbal Drone Fleet' },
          { val: '22+', label: 'Celebration Formats' },
          { val: '100%', label: 'Turnkey On-Site Control' },
        ].map((stat) => (
          <div key={stat.label}>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#F3EEE3]">{stat.val}</div>
            <div className="text-xs uppercase tracking-widest text-[#F3EEE3]/55 mt-1">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// ============================================================================
// 8. INFINITE DUAL MARQUEE & VISUAL FILMSTRIP
// ============================================================================
const MarqueeFilmstripSection = () => {
  const tickerWords = [
    'DRONE AERIAL CINEMA',
    'MANDAP & STAGE ARCHITECTURE',
    '360° PHOTO BOOTHS',
    'LIVE CONCERT SOUND & LED',
    'CELEBRITY BOOKINGS',
    'TURNKEY WEDDING HOSPITALITY',
  ];

  return (
    <section className="bg-[#F3EEE3] text-[#111111] py-14 overflow-hidden border-b border-[#111111]/10">
      {/* Row 1: Metallic Gold & Ink Kinetic Ticker */}
      <div className="flex whitespace-nowrap overflow-hidden py-3 border-y border-[#111111]/15">
        <div className="flex items-center gap-8 animate-marquee-left">
          {[...tickerWords, ...tickerWords].map((word, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-8 text-sm sm:text-base font-extrabold tracking-[0.2em]"
            >
              <span>{word}</span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#C89B2B]" />
            </span>
          ))}
        </div>
      </div>

      {/* Row 2: Infinite Photographic Filmstrip */}
      <div className="mt-10 flex overflow-hidden">
        <div className="flex gap-5 animate-marquee-right px-3">
          {[...MEDIA_CONFIG.filmstrip, ...MEDIA_CONFIG.filmstrip].map((item, idx) => (
            <div
              key={idx}
              className="relative w-72 sm:w-80 h-48 rounded-2xl overflow-hidden shrink-0 group shadow-md border border-[#111111]/10"
            >
              <img
                src={item.src}
                alt={item.label}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3.5 right-3.5 text-xs font-bold tracking-wide text-[#F3EEE3]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// 9. ASYMMETRICAL BENTO SHOWCASE (WITH VIDEO TILES & 3D TILT SPOTLIGHTS)
// ============================================================================
const BentoShowcaseSection = ({ onNavigate }) => {
  return (
    <section id="showcase" className="bg-[#F3EEE3] text-[#111111] py-24 px-5 sm:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#C89B2B]">
              Signature Capabilities
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Cinema, Stagecraft &{' '}
              <span className="font-serif italic font-normal text-[#C89B2B]">
                Sensory Scale.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#111111]/70">
            Every RADX production blends architectural set design, live multicam streaming, and licensed aerial drone cinematography.
          </p>
        </div>

        {/* Asymmetrical Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Large Tile 1: Drone Shoots (Video) */}
          <SpotlightTiltCard className="md:col-span-7 h-[380px] sm:h-[430px] rounded-3xl overflow-hidden bg-[#111111] text-[#F3EEE3] p-7 sm:p-9 flex flex-col justify-between shadow-xl">
            <AmbientVideoBackdrop
              videoSrc={MEDIA_CONFIG.bentoDroneVideo}
              posterSrc={MEDIA_CONFIG.bentoDronePoster}
              overlayClass="bg-gradient-to-t from-[#111111] via-[#111111]/45 to-[#111111]/30"
            />
            <div className="relative z-10 flex items-center justify-between">
              <span className="px-3.5 py-1.5 rounded-full bg-[#C89B2B] text-[#111111] text-xs font-extrabold tracking-wider uppercase">
                4K Aerial Fleet
              </span>
              <span className="w-10 h-10 rounded-full bg-[#F3EEE3]/15 backdrop-blur-md flex items-center justify-center">
                <Camera className="w-4 h-4 text-[#F3EEE3]" />
              </span>
            </div>
            <div className="relative z-10">
              <h3 className="text-2xl sm:text-3xl font-extrabold">
                Drone Shoots & Aerial Videography
              </h3>
              <p className="mt-2 text-sm text-[#F3EEE3]/80 max-w-lg">
                Sweeping venue reveals, baraat processions, and stadium-scale concert flyovers captured by DGCA-certified pilots.
              </p>
            </div>
          </SpotlightTiltCard>

          {/* Tile 2: Theme Conceptualization & 3D Mockups */}
          <SpotlightTiltCard className="md:col-span-5 h-[380px] sm:h-[430px] rounded-3xl overflow-hidden bg-[#111111] text-[#F3EEE3] p-7 sm:p-9 flex flex-col justify-between shadow-xl">
            <img
              src={MEDIA_CONFIG.bentoDecorImg}
              alt="Stage & Mandap Decoration"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/45 to-transparent" />
            <div className="relative z-10 flex items-center justify-between">
              <span className="px-3.5 py-1.5 rounded-full bg-[#F3EEE3]/15 backdrop-blur-md text-[#F3EEE3] text-xs font-bold uppercase tracking-wider">
                3D Mockups & Sets
              </span>
              <Palette className="w-5 h-5 text-[#C89B2B]" />
            </div>
            <div className="relative z-10">
              <h3 className="text-2xl font-extrabold">Stage, Mandap & Floral Art</h3>
              <p className="mt-2 text-sm text-[#F3EEE3]/80">
                Custom walkways, sculpted floral arches, and bespoke branding previewed in 3D before build day.
              </p>
            </div>
          </SpotlightTiltCard>

          {/* Tile 3: Stage, Sound & LED Walls (Video) */}
          <SpotlightTiltCard className="md:col-span-4 h-[340px] rounded-3xl overflow-hidden bg-[#111111] text-[#F3EEE3] p-7 flex flex-col justify-between shadow-xl">
            <AmbientVideoBackdrop
              videoSrc={MEDIA_CONFIG.bentoStageVideo}
              posterSrc={MEDIA_CONFIG.bentoStagePoster}
              overlayClass="bg-gradient-to-t from-[#111111] via-[#111111]/55 to-[#111111]/25"
            />
            <div className="relative z-10">
              <span className="px-3 py-1 rounded-full bg-[#C89B2B] text-[#111111] text-[11px] font-extrabold uppercase tracking-wider">
                Live Production
              </span>
            </div>
            <div className="relative z-10">
              <h3 className="text-xl font-extrabold">LED Walls, Sound & Lighting</h3>
              <p className="mt-1.5 text-xs text-[#F3EEE3]/80">
                Concert-grade line-array acoustics, timecoded beam shows, and multi-cam live streaming.
              </p>
            </div>
          </SpotlightTiltCard>

          {/* Tile 4: Catering & Live Counters */}
          <SpotlightTiltCard className="md:col-span-4 h-[340px] rounded-3xl overflow-hidden bg-[#111111] text-[#F3EEE3] p-7 flex flex-col justify-between shadow-xl">
            <img
              src={MEDIA_CONFIG.bentoCateringImg}
              alt="Catering & Live Counters"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/50 to-transparent" />
            <div className="relative z-10">
              <span className="px-3 py-1 rounded-full bg-[#F3EEE3] text-[#111111] text-[11px] font-bold uppercase tracking-wider">
                Hospitality
              </span>
            </div>
            <div className="relative z-10">
              <h3 className="text-xl font-extrabold">Catering & Live Food Counters</h3>
              <p className="mt-1.5 text-xs text-[#F3EEE3]/80">
                Artisanal multi-cuisine spreads, curated hampers, and white-glove VIP guest management.
              </p>
            </div>
          </SpotlightTiltCard>

          {/* Tile 5: 360 Booths & Entertainment (Video) */}
          <SpotlightTiltCard
            onClick={() => onNavigate('contact')}
            className="md:col-span-4 h-[340px] rounded-3xl overflow-hidden bg-[#C89B2B] text-[#F3EEE3] p-7 flex flex-col justify-between shadow-xl cursor-pointer group"
          >
            <AmbientVideoBackdrop
              videoSrc={MEDIA_CONFIG.bentoBoothVideo}
              posterSrc={MEDIA_CONFIG.bentoBoothPoster}
              overlayClass="bg-gradient-to-t from-[#111111]/90 via-[#C89B2B]/40 to-[#111111]/30"
            />
            <div className="relative z-10 flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-[#111111]/75 backdrop-blur-md text-[11px] font-bold uppercase tracking-wider">
                Interactive FX
              </span>
              <span className="w-9 h-9 rounded-full bg-[#F3EEE3] text-[#111111] flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
            <div className="relative z-10">
              <h3 className="text-xl font-extrabold">360° Booths & Celebrity Acts</h3>
              <p className="mt-1.5 text-xs text-[#F3EEE3]/90">
                Slow-motion 360° spin booths, emcees, DJs, live bands, and stand-up showstoppers.
              </p>
            </div>
          </SpotlightTiltCard>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// 10. STICKY STACKING SERVICE PILLARS (ALL 25 EXACT SERVICES)
// ============================================================================
const ServicesStackSection = ({ onSelectServiceForQuote }) => {
  return (
    <section id="services" className="bg-[#111111] text-[#F3EEE3] py-24 px-5 sm:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#C89B2B]">
            Complete Service Architecture
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Four Pillars.{' '}
            <span className="font-serif italic font-normal text-[#C89B2B]">
              Every Detail Covered.
            </span>
          </h2>
        </div>

        <div className="space-y-8">
          {SERVICE_PILLARS.map((pillar, index) => {
            const IconComponent = pillar.icon;
            const isLight = pillar.theme === 'light';
            return (
              <div
                key={pillar.number}
                style={{ top: `${96 + index * 22}px` }}
                className={`sticky rounded-3xl p-7 sm:p-10 border shadow-2xl transition-all ${
                  isLight
                    ? 'bg-[#F3EEE3] text-[#111111] border-[#111111]/15'
                    : 'bg-[#181818] text-[#F3EEE3] border-[#F3EEE3]/15'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Left: Service Checklist */}
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 rounded-full bg-[#C89B2B] text-[#111111] text-xs font-extrabold">
                        PILLAR {pillar.number}
                      </span>
                      <IconComponent className="w-5 h-5 text-[#C89B2B]" />
                    </div>

                    <h3 className="mt-4 text-2xl sm:text-4xl font-extrabold tracking-tight">
                      {pillar.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm sm:text-base ${
                        isLight ? 'text-[#111111]/70' : 'text-[#F3EEE3]/70'
                      }`}
                    >
                      {pillar.subtitle}
                    </p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {pillar.items.map((serviceName) => (
                        <button
                          key={serviceName}
                          onClick={() => onSelectServiceForQuote(serviceName)}
                          className={`group flex items-center justify-between gap-2 px-4 py-3 rounded-2xl text-left text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                            isLight
                              ? 'bg-[#111111]/[0.04] hover:bg-[#C89B2B] hover:text-[#111111] border-[#111111]/10'
                              : 'bg-[#F3EEE3]/[0.05] hover:bg-[#C89B2B] hover:text-[#111111] border-[#F3EEE3]/10'
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C89B2B] group-hover:bg-[#111111]" />
                            {serviceName}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Right: Visual Preview Card */}
                  <div className="lg:col-span-5">
                    <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden border border-[#C89B2B]/35 shadow-lg">
                      {pillar.video ? (
                        <AmbientVideoBackdrop
                          videoSrc={pillar.video}
                          posterSrc={pillar.image}
                          overlayClass="bg-gradient-to-t from-[#111111]/70 via-transparent to-transparent"
                        />
                      ) : (
                        <>
                          <img
                            src={pillar.image}
                            alt={pillar.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/70 via-transparent to-transparent" />
                        </>
                      )}
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[#F3EEE3]">
                        <span className="text-xs font-bold uppercase tracking-wider bg-[#111111]/75 backdrop-blur-md px-3 py-1.5 rounded-full">
                          {pillar.items.length} Specialized Deliverables
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// 11. EVENT CATEGORIES (ALL 22 FORMATS + CLEAN SINGLE-ROW FILTER BAR)
// ============================================================================
const EventCategoriesSection = ({ onSelectEventCategory }) => {
  const tabs = ['All', 'Weddings', 'Social & Family', 'Corporate', 'Public & Institutional'];
  const [activeTab, setActiveTab] = useState('All');

  const filteredEvents =
    activeTab === 'All'
      ? EVENT_CATEGORIES
      : EVENT_CATEGORIES.filter((ev) => ev.category === activeTab);

  return (
    <section id="events" className="bg-[#F3EEE3] text-[#111111] py-24 px-5 sm:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#C89B2B]">
              22 Celebration Formats
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Curated Across Every{' '}
              <span className="font-serif italic font-normal text-[#C89B2B]">
                Celebration Format.
              </span>
            </h2>
          </div>

          {/* Single-Row Aligned Ink Black Filter Pill Bar */}
          <div className="w-full xl:w-auto overflow-x-auto pb-1 xl:pb-0">
            <div className="inline-flex flex-nowrap items-center gap-1 p-1.5 rounded-full bg-[#111111] shadow-xl border border-[#F3EEE3]/10 whitespace-nowrap">
              {tabs.map((tab) => {
                const isSelected = activeTab === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer shrink-0 ${
                      isSelected
                        ? 'bg-[#C89B2B] text-[#111111] shadow-md'
                        : 'text-[#FFFFFF] hover:text-[#F3D98B] hover:bg-[#FFFFFF]/10'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Event Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredEvents.map((ev) => (
            <div
              key={`${ev.category}-${ev.name}`}
              onClick={() => onSelectEventCategory(ev.category, ev.name)}
              className="group relative h-72 rounded-3xl overflow-hidden bg-[#111111] cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300"
            >
              <img
                src={ev.image}
                alt={ev.name}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/35 to-transparent" />

              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-[#111111]/75 backdrop-blur-md text-[#F3EEE3] text-[10px] font-bold uppercase tracking-wider border border-[#F3EEE3]/15">
                  {ev.category}
                </span>
                <span className="w-8 h-8 rounded-full bg-[#C89B2B] text-[#111111] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-[#F3EEE3]">
                <p className="text-[11px] font-semibold text-[#F3D98B] uppercase tracking-wider">
                  {ev.tag}
                </p>
                <h3 className="text-lg font-extrabold mt-0.5 leading-snug">{ev.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// 12. EXECUTION PROCESS WITH SCROLL-DRIVEN SVG TIMELINE
// ============================================================================
const ProcessTimelineSection = () => {
  const sectionRef = useRef(null);
  const [lineProgress, setLineProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowH = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (windowH - rect.top) / (rect.height + 120)));
      setLineProgress(progress);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="bg-[#111111] text-[#F3EEE3] py-24 px-5 sm:px-10 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#C89B2B]">
            Execution Blueprint
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold">
            How We Bring{' '}
            <span className="font-serif italic font-normal text-[#C89B2B]">
              Visions to Life.
            </span>
          </h2>
        </div>

        {/* Self-Drawing Gold SVG Timeline Bar (Desktop) */}
        <div className="hidden lg:block mb-10">
          <svg viewBox="0 0 1000 24" className="w-full h-6 overflow-visible">
            <line
              x1="40"
              y1="12"
              x2="960"
              y2="12"
              stroke="rgba(243,238,227,0.15)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <line
              x1="40"
              y1="12"
              x2="960"
              y2="12"
              stroke="#C89B2B"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="920"
              strokeDashoffset={920 - 920 * lineProgress}
            />
          </svg>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-3xl bg-[#F3EEE3]/[0.05] border border-[#F3EEE3]/10 p-7 hover:border-[#C89B2B]/65 transition-colors"
            >
              <span className="inline-block text-3xl font-extrabold text-[#C89B2B]">
                {item.step}
              </span>
              <h3 className="mt-4 text-xl font-extrabold text-[#F3EEE3]">{item.title}</h3>
              <p className="mt-2.5 text-sm text-[#F3EEE3]/70 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// 13. FILTERABLE GALLERY, HIGH-CONTRAST SKELETON SHIMMER & LIGHTBOX
// ============================================================================
const GallerySection = ({ onOpenLightbox }) => {
  const [mediaFilter, setMediaFilter] = useState('All');
  const [showSkeletonPreview, setShowSkeletonPreview] = useState(false);

  const visibleGallery =
    mediaFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.type === mediaFilter.toLowerCase());

  return (
    <section id="gallery" className="bg-[#F3EEE3] text-[#111111] py-24 px-5 sm:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#C89B2B]">
              Visual Archive
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold">
              Frames &{' '}
              <span className="font-serif italic font-normal text-[#C89B2B]">
                Aerial Reels.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Media Filter Pills */}
            <div className="inline-flex items-center gap-1 p-1.5 rounded-full bg-[#111111]">
              {['All', 'Photo', 'Video'].map((type) => (
                <button
                  key={type}
                  onClick={() => setMediaFilter(type)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    mediaFilter === type
                      ? 'bg-[#C89B2B] text-[#111111]'
                      : 'text-[#FFFFFF] hover:text-[#F3D98B]'
                  }`}
                >
                  {type === 'All' ? 'All Media' : `${type}s`}
                </button>
              ))}
            </div>

            {/* Live Skeleton Shimmer Toggle */}
            <button
              onClick={() => setShowSkeletonPreview((v) => !v)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                showSkeletonPreview
                  ? 'bg-[#C89B2B] text-[#111111] border-[#C89B2B] shadow-md'
                  : 'bg-[#111111]/5 text-[#111111] border-[#111111]/15 hover:bg-[#111111]/10'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{showSkeletonPreview ? 'Exit Shimmer Preview' : 'Preview Skeleton Shimmer'}</span>
            </button>
          </div>
        </div>

        {/* Active Shimmer Status Banner */}
        {showSkeletonPreview && (
          <div className="mb-6 px-4 py-2.5 rounded-2xl bg-[#111111] text-[#F3EEE3] flex items-center justify-between text-xs border border-[#C89B2B]/40">
            <span className="flex items-center gap-2 font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#C89B2B] animate-ping" />
              <span>
                Shimmer Loader Preview Active — Simulating progressive 4K media loading placeholders
              </span>
            </span>
            <button
              onClick={() => setShowSkeletonPreview(false)}
              className="text-[#F3D98B] hover:underline font-bold cursor-pointer"
            >
              Show Media
            </button>
          </div>
        )}

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleGallery.map((item, idx) =>
            showSkeletonPreview ? (
              <div
                key={item.id}
                style={{ animationDelay: `${idx * 120}ms` }}
                className="h-72 rounded-3xl overflow-hidden bg-[#181818] border border-[#C89B2B]/25 p-5 flex flex-col justify-between relative shadow-lg"
              >
                {/* Vivid Metallic Gold & Cream Shimmer Beam */}
                <div
                  style={{ animationDelay: `${idx * 140}ms` }}
                  className="pointer-events-none absolute inset-0 animate-shimmer-beam bg-gradient-to-r from-transparent via-[#F3D98B]/30 to-transparent"
                />

                {/* Top Skeleton Row */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="w-24 h-6 rounded-full bg-[#F3EEE3]/12 animate-pulse" />
                  <div className="w-9 h-9 rounded-full bg-[#C89B2B]/25 animate-pulse" />
                </div>

                {/* Center Media Icon Placeholder */}
                <div className="relative z-10 mx-auto w-14 h-14 rounded-2xl bg-[#F3EEE3]/[0.06] border border-[#F3EEE3]/10 flex items-center justify-center text-[#C89B2B]/60">
                  {item.type === 'video' ? (
                    <Video className="w-6 h-6 animate-pulse" />
                  ) : (
                    <Camera className="w-6 h-6 animate-pulse" />
                  )}
                </div>

                {/* Bottom Title Skeleton Bars */}
                <div className="relative z-10 space-y-2.5">
                  <div className="w-4/5 h-4 rounded-lg bg-[#F3EEE3]/15 animate-pulse" />
                  <div className="w-1/2 h-3 rounded-lg bg-[#C89B2B]/25 animate-pulse" />
                </div>
              </div>
            ) : (
              <div
                key={item.id}
                onClick={() => onOpenLightbox(item)}
                className="group relative h-72 rounded-3xl overflow-hidden bg-[#111111] cursor-pointer shadow-md hover:shadow-2xl transition-all"
              >
                <img
                  src={item.poster}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/25 to-transparent" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#111111]/75 backdrop-blur-md text-[#F3EEE3] text-[10px] font-bold uppercase tracking-wider">
                    {item.category}
                  </span>
                  <span className="w-9 h-9 rounded-full bg-[#C89B2B] text-[#111111] flex items-center justify-center shadow-lg">
                    {item.type === 'video' ? (
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    ) : (
                      <Maximize2 className="w-4 h-4" />
                    )}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-[#F3EEE3]">
                  <h3 className="text-base font-extrabold leading-snug">{item.title}</h3>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// 14. INTERACTIVE QUOTE PLANNER & AUTOMATED EMAIL DISPATCH
// ============================================================================
const EventPlannerSection = ({ preselectedCategory, preselectedServices }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    eventCategory: 'Weddings',
    eventDate: '',
    cityVenue: '',
    guestCount: '250 - 500 Guests',
    notes: '',
  });
  const [selectedServices, setSelectedServices] = useState([
    'End-to-End Event Planning',
    'Drone Shoots & Aerial Videography',
    'Stage & Mandap Decoration',
  ]);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);
  const [submitError, setSubmitError] = useState('');

  const eventCategoryOptions = [
    { value: 'Weddings', label: 'Weddings', sub: 'Engagements, Mehendi, Sangeet, Muhurtham & Receptions' },
    { value: 'Social & Family', label: 'Social & Family', sub: 'Birthdays, Baby Showers, Anniversaries & Housewarmings' },
    { value: 'Corporate', label: 'Corporate', sub: 'Product Launches, Conferences, Annual Days & Award Nights' },
    { value: 'Public & Institutional', label: 'Public & Institutional', sub: 'College Fests, Concerts, Marathons & Cultural Festivals' },
  ];

  const guestCountOptions = [
    { value: 'Under 100 Guests', label: 'Under 100 Guests', sub: 'Intimate & VIP Gatherings' },
    { value: '100 - 250 Guests', label: '100 - 250 Guests', sub: 'Boutique Celebrations & Summits' },
    { value: '250 - 500 Guests', label: '250 - 500 Guests', sub: 'Grand Weddings & Corporate Galas' },
    { value: '500 - 1,500 Guests', label: '500 - 1,500 Guests', sub: 'Convention Halls & Large Receptions' },
    { value: '1,500+ Arena Crowd', label: '1,500+ Arena Crowd', sub: 'Concerts, Fests & Stadium Scale' },
  ];

  useEffect(() => {
    if (preselectedCategory) {
      setFormData((prev) => ({ ...prev, eventCategory: preselectedCategory }));
    }
  }, [preselectedCategory]);

  useEffect(() => {
    if (preselectedServices && preselectedServices.length > 0) {
      setSelectedServices((prev) => Array.from(new Set([...prev, ...preselectedServices])));
    }
  }, [preselectedServices]);

  const toggleService = (srv) => {
    setSelectedServices((prev) =>
      prev.includes(srv) ? prev.filter((item) => item !== srv) : [...prev, srv]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!formData.name.trim() || !formData.phone.trim()) {
      setSubmitError('Please enter your name and phone number.');
      return;
    }

    setSubmitting(true);
    const refId = `RADX-${Math.floor(100000 + Math.random() * 900000)}`;
    const submittedAt = new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    const formattedServices =
      selectedServices.length > 0
        ? selectedServices.map((s, i) => `${i + 1}. ${s}`).join('\n')
        : 'Full Turnkey Event Consultation';

    // Exact same fields used for both Email and Spreadsheet
    const leadData = {
      Reference_ID: refId,
      Submitted_At: submittedAt,
      Client_Name: formData.name.trim(),
      Client_Phone: formData.phone.trim(),
      Client_Email: formData.email.trim() || 'Not Provided',
      Event_Category: formData.eventCategory,
      Event_Date: formData.eventDate || 'Flexible / TBD',
      City_Venue: formData.cityVenue.trim() || 'Chennai / TBD',
      Estimated_Guests: formData.guestCount,
      Selected_Services: formattedServices,
      Additional_Notes: formData.notes.trim() || 'None',
    };

    const payload = new FormData();
    payload.append(
      '_subject',
      `New RADX Event Inquiry [${refId}] - ${formData.eventCategory} (${leadData.Client_Name})`
    );
    payload.append('_template', 'table');
    payload.append('_captcha', 'false');
    Object.entries(leadData).forEach(([key, val]) => {
      payload.append(key, val);
    });

    // 1. Dispatch email via FormSubmit in the background (non-blocking)
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    fetch(`https://formsubmit.co/ajax/${CONTACT_CONFIG.recipientEmail}`, {
      method: 'POST',
      body: payload,
      keepalive: true,
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
      },
    })
      .then((res) => {
        clearTimeout(timeoutId);
        if (!res.ok) throw new Error('AJAX fallback');
      })
      .catch(() => {
        clearTimeout(timeoutId);
        try {
          let iframe = document.getElementById('radx-silent-submit-frame');
          if (!iframe) {
            iframe = document.createElement('iframe');
            iframe.id = 'radx-silent-submit-frame';
            iframe.name = 'radx-silent-submit-frame';
            iframe.style.display = 'none';
            document.body.appendChild(iframe);
          }

          const hiddenForm = document.createElement('form');
          hiddenForm.action = `https://formsubmit.co/${CONTACT_CONFIG.recipientEmail}`;
          hiddenForm.method = 'POST';
          hiddenForm.target = 'radx-silent-submit-frame';
          hiddenForm.style.display = 'none';

          for (const [key, val] of payload.entries()) {
            const input = document.createElement('input');
            input.type = 'hidden';
            input.name = key;
            input.value = String(val);
            hiddenForm.appendChild(input);
          }
          document.body.appendChild(hiddenForm);
          hiddenForm.submit();
          document.body.removeChild(hiddenForm);
        } catch {
          // Ignore secondary fallback errors
        }
      });

    // 2. Append row to Google Sheet (text/plain avoids CORS preflight issues)
    if (
      CONTACT_CONFIG.sheetWebhookUrl &&
      CONTACT_CONFIG.sheetWebhookUrl.startsWith('https://script.google.com/')
    ) {
      fetch(CONTACT_CONFIG.sheetWebhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        keepalive: true,
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(leadData),
      }).catch(() => {
        // Silent failure so email dispatch and UI flow continue unaffected
      });
    }

    // 3. Show instant confirmation card after a crisp 400ms transition
    setTimeout(() => {
      setSubmitting(false);
      setSubmittedRef({
        refId,
        name: leadData.Client_Name,
        category: leadData.Event_Category,
        guests: leadData.Estimated_Guests,
        servicesCount: selectedServices.length,
      });
    }, 400);
  };

  return (
    <section id="contact" className="bg-[#111111] text-[#F3EEE3] py-24 px-5 sm:px-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Studio Info & Direct Details */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#C89B2B]">
              Instant Concept & Quote
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold leading-tight">
              Let’s Architect{' '}
              <span className="font-serif italic font-normal text-[#C89B2B]">
                Your Event.
              </span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#F3EEE3]/75 leading-relaxed">
              Select your celebration format and required deliverables. The RADX production desk sends a tailored 3D concept deck and itemized quote directly to you.
            </p>

            <div className="mt-10 space-y-5">
              <a
                href={CONTACT_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 group cursor-pointer"
              >
                <span className="w-11 h-11 rounded-2xl bg-[#C89B2B]/15 border border-[#C89B2B]/35 group-hover:bg-[#C89B2B]/25 flex items-center justify-center shrink-0 text-[#C89B2B] transition-colors">
                  <MapPin className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-wider text-[#F3EEE3]/50 font-bold">
                    Studio Headquarters
                  </div>
                  <div className="text-sm font-semibold text-[#F3EEE3] group-hover:text-[#C89B2B] transition-colors mt-0.5 flex items-start gap-1.5">
                    <span>{CONTACT_CONFIG.address}</span>
                    <ArrowUpRight className="w-4 h-4 mt-0.5 shrink-0 opacity-60 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <span className="text-[11px] font-semibold text-[#C89B2B]/90 group-hover:underline mt-0.5 inline-block">
                    Get directions on Google Maps
                  </span>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <span className="w-11 h-11 rounded-2xl bg-[#C89B2B]/15 border border-[#C89B2B]/35 flex items-center justify-center shrink-0 text-[#C89B2B]">
                  <Phone className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-wider text-[#F3EEE3]/50 font-bold">
                    Direct Production Line
                  </div>
                  <a
                    href={CONTACT_CONFIG.phoneHref}
                    className="text-sm font-semibold text-[#F3EEE3] hover:text-[#C89B2B] transition-colors mt-0.5 block"
                  >
                    {CONTACT_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="w-11 h-11 rounded-2xl bg-[#C89B2B]/15 border border-[#C89B2B]/35 flex items-center justify-center shrink-0 text-[#C89B2B]">
                  <Mail className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-wider text-[#F3EEE3]/50 font-bold">
                    Bookings & Enquiries
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                {CONTACT_CONFIG.instagramUrl && (
                  <a
                    href={CONTACT_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F3EEE3]/[0.06] border border-[#C89B2B]/35 hover:bg-[#C89B2B] text-[#F3EEE3] hover:text-[#111111] text-xs font-bold transition-colors"
                  >
                    <InstagramIcon className="w-4 h-4" />
                    <span>Instagram</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-75" />
                  </a>
                )}

                {CONTACT_CONFIG.youtubeUrl && (
                  <a
                    href={CONTACT_CONFIG.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F3EEE3]/[0.06] border border-[#C89B2B]/35 hover:bg-[#C89B2B] text-[#F3EEE3] hover:text-[#111111] text-xs font-bold transition-colors"
                  >
                    <YoutubeIcon className="w-4 h-4" />
                    <span>YouTube</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-75" />
                  </a>
                )}
              </div>
                  </div>
                  <a
                    href={`mailto:${CONTACT_CONFIG.publicEmail}`}
                    className="text-sm font-semibold text-[#F3EEE3] hover:text-[#C89B2B] transition-colors mt-0.5 block break-all"
                  >
                    {CONTACT_CONFIG.publicEmail}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 p-6 rounded-3xl bg-[#F3EEE3]/[0.05] border border-[#F3EEE3]/10">
            <div className="flex items-center gap-2 text-[#C89B2B] text-xs font-extrabold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Same-Day Response Guarantee</span>
            </div>
            <p className="mt-2 text-xs text-[#F3EEE3]/70 leading-relaxed">
              Every inquiry submitted here is dispatched automatically to our RADX executive producer desk with your selected services checklist.
            </p>
          </div>
        </div>

        {/* Right: Interactive Form / Clean Confirmation Card */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl bg-[#F3EEE3] text-[#111111] p-7 sm:p-10 shadow-2xl">
            {submittedRef ? (
              <div className="py-8 text-center">
                <div className="w-16 h-16 rounded-full bg-[#C89B2B] text-[#111111] flex items-center justify-center mx-auto shadow-lg shadow-[#C89B2B]/30">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <span className="inline-block mt-5 px-3.5 py-1 rounded-full bg-[#111111] text-[#F3EEE3] text-xs font-bold tracking-wider">
                  REF: {submittedRef.refId}
                </span>
                <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold">
                  Brief Dispatched to RADX Producers!
                </h3>
                <p className="mt-2 text-sm text-[#111111]/70 max-w-md mx-auto">
                  Thank you, <span className="font-bold text-[#111111]">{submittedRef.name}</span>. Your{' '}
                  <span className="font-bold text-[#B8891E]">{submittedRef.category}</span> inquiry ({submittedRef.guests},{' '}
                  {submittedRef.servicesCount} services) has been sent directly to our team.
                </p>

                <button
                  onClick={() => setSubmittedRef(null)}
                  className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111111] text-[#F3EEE3] text-xs font-bold hover:bg-[#C89B2B] hover:text-[#111111] transition-colors cursor-pointer"
                >
                  <span>Submit Another Event Brief</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-[#111111]/70 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Karthik Sundaram"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#111111]/[0.05] border border-[#111111]/15 text-sm font-medium focus:outline-none focus:border-[#C89B2B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-[#111111]/70 mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 73058 60998"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#111111]/[0.05] border border-[#111111]/15 text-sm font-medium focus:outline-none focus:border-[#C89B2B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-[#111111]/70 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#111111]/[0.05] border border-[#111111]/15 text-sm font-medium focus:outline-none focus:border-[#C89B2B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-[#111111]/70 mb-1.5">
                      Event Category
                    </label>
                    <CustomLuxurySelect
                      value={formData.eventCategory}
                      onChange={(val) => setFormData({ ...formData, eventCategory: val })}
                      options={eventCategoryOptions}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-[#111111]/70 mb-1.5">
                      Target Date
                    </label>
                    <CustomLuxuryDatePicker
                      value={formData.eventDate}
                      onChange={(val) => setFormData({ ...formData, eventDate: val })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-[#111111]/70 mb-1.5">
                      City / Venue
                    </label>
                    <input
                      type="text"
                      placeholder="Chennai / ECR / Mahabalipuram"
                      value={formData.cityVenue}
                      onChange={(e) => setFormData({ ...formData, cityVenue: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#111111]/[0.05] border border-[#111111]/15 text-sm font-medium focus:outline-none focus:border-[#C89B2B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-[#111111]/70 mb-1.5">
                      Guest Count
                    </label>
                    <CustomLuxurySelect
                      value={formData.guestCount}
                      onChange={(val) => setFormData({ ...formData, guestCount: val })}
                      options={guestCountOptions}
                    />
                  </div>
                </div>

                {/* Quick Service Pill Selector */}
                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-[#111111]/70 mb-2">
                    Select Services Needed ({selectedServices.length} Selected)
                  </label>
                  <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto pr-1">
                    {SERVICE_PILLARS.flatMap((p) => p.items).map((srv) => {
                      const active = selectedServices.includes(srv);
                      return (
                        <button
                          type="button"
                          key={srv}
                          onClick={() => toggleService(srv)}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                            active
                              ? 'bg-[#C89B2B] text-[#111111] font-bold border-[#C89B2B]'
                              : 'bg-[#111111]/[0.04] text-[#111111]/80 border-[#111111]/15 hover:border-[#C89B2B]'
                          }`}
                        >
                          {active ? '✓ ' : '+ '}
                          {srv}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-[#111111]/70 mb-1.5">
                    Theme Notes / Special Requirements
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your mandap theme, drone reel vision, artist preferences, or venue..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#111111]/[0.05] border border-[#111111]/15 text-sm font-medium focus:outline-none focus:border-[#C89B2B]"
                  />
                </div>

                {submitError && (
                  <p className="text-xs font-bold text-[#B8891E]">{submitError}</p>
                )}

                <MagneticButton
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 rounded-full bg-[#111111] hover:bg-[#C89B2B] text-[#F3EEE3] hover:text-[#111111] font-extrabold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-xl transition-colors cursor-pointer disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Dispatching Brief...</span>
                    </>
                  ) : (
                    <>
                      <span>Request Instant Concept & Quote</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </MagneticButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// 15. FOOTER WITH LOGO, NAVIGATION & GIANT RADX WORDMARK
// ============================================================================
const EditorialFooter = ({ onNavigate }) => {
  return (
    <footer className="bg-[#F3EEE3] text-[#111111] pt-20 pb-10 px-5 sm:px-10 border-t border-[#111111]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-[#111111]/15">
          {/* Col 1: Brand Logo & Socials */}
          <div className="md:col-span-5">
            <RadxLogoMark variant="footer" />
            <p className="mt-4 text-sm text-[#111111]/70 max-w-sm leading-relaxed">
              Full-service event architecture, luxury stage & mandap design, live concert production, branding, and 4K aerial drone cinema.
            </p>
           <div className="mt-6 flex items-center gap-3">
              {[
                { label: 'Instagram', icon: InstagramIcon, href: CONTACT_CONFIG.instagramUrl },
                { label: 'YouTube', icon: YoutubeIcon, href: CONTACT_CONFIG.youtubeUrl },
                { label: 'Facebook', icon: FacebookIcon, href: CONTACT_CONFIG.facebookUrl },
              ]
                .filter((soc) => Boolean(soc.href))
                .map((soc) => {
                  const SocIcon = soc.icon;
                  return (
                    <a
                      key={soc.label}
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`RADX on ${soc.label}`}
                      className="w-10 h-10 rounded-full bg-[#111111] text-[#F3EEE3] hover:bg-[#C89B2B] hover:text-[#111111] flex items-center justify-center transition-colors"
                    >
                      <SocIcon className="w-4 h-4" />
                    </a>
                  );
                })}
            </div>
          </div>

          {/* Col 2: Quick Navigation */}
          <div className="md:col-span-2">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#C89B2B]">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className="hover:text-[#C89B2B] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Event Types */}
          <div className="md:col-span-2">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#C89B2B]">
              Event Types
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              {['Weddings', 'Social & Family', 'Corporate', 'Public & Institutional'].map(
                (cat) => (
                  <li key={cat}>
                    <button
                      onClick={() => onNavigate('events')}
                      className="hover:text-[#C89B2B] transition-colors cursor-pointer"
                    >
                      {cat}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#C89B2B]">
              Contact Studio
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-[#111111]/80">
              <li>
                <a
                  href={CONTACT_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-start gap-1.5 font-medium hover:text-[#C89B2B] transition-colors"
                >
                  <span>{CONTACT_CONFIG.address}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 mt-0.5 shrink-0 opacity-60 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_CONFIG.phoneHref}
                  className="font-bold hover:text-[#C89B2B] transition-colors"
                >
                  {CONTACT_CONFIG.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_CONFIG.publicEmail}`}
                  className="font-bold hover:text-[#C89B2B] transition-colors break-all"
                >
                  {CONTACT_CONFIG.publicEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Giant Editorial Wordmark */}
        <div className="pt-8 select-none">
          <div className="text-[18vw] font-extrabold leading-none tracking-tighter text-[#111111]/[0.07] text-center">
            RADX
          </div>
          <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#111111]/55 font-medium">
            <span>© {new Date().getFullYear()} RADX Event and Media Solutions.</span>
            <span>Crafted in Chennai, India.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

// ============================================================================
// 16. FULLSCREEN LIGHTBOX MODAL (VIDEOS & PHOTOS)
// ============================================================================
const MediaLightboxModal = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-[#111111]/92 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl rounded-3xl overflow-hidden bg-[#181818] border border-[#F3EEE3]/15 shadow-2xl"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#F3EEE3]/10 text-[#F3EEE3]">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#C89B2B]">
              {item.category}
            </span>
            <h3 className="text-base sm:text-lg font-extrabold">{item.title}</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close Lightbox"
            className="w-9 h-9 rounded-full bg-[#F3EEE3]/10 hover:bg-[#C89B2B] hover:text-[#111111] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="aspect-video bg-[#111111] flex items-center justify-center">
          {item.type === 'video' && item.video ? (
            <video
              key={item.video}
              src={item.video}
              poster={item.poster}
              controls
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="w-full h-full object-contain"
            />
          ) : (
            <img
              src={item.poster}
              alt={item.title}
              className="w-full h-full object-contain"
            />
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 17. BOTTOM-RIGHT WHATSAPP CONVERSATIONAL WIDGET (+91 73058 60998)
// ============================================================================
const WhatsAppChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [userMessage, setUserMessage] = useState('');
  const [sentMessages, setSentMessages] = useState([]);

  const promptOptions = [
    'Weddings & Grand Celebrations',
    'Drone Shoots & 4K Production',
    'Stage, Mandap & Floral Decor',
    'Corporate, Concerts & Branding',
  ];

  const quickDetailChips = [
    'Chennai • 300 Guests',
    'Next Month • Full Package',
    'Need Drone + Decor Quote',
  ];

  const currentTime = new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  const handleSelectOption = (option) => {
    setSelectedOption(option);
    setSentMessages([]);
  };

  const handleSendToWhatsApp = (e) => {
    e.preventDefault();
    if (!selectedOption) return;

    const finalDetails =
      userMessage.trim() || 'Looking for availability, packages & 3D concept details.';

    setSentMessages((prev) => [...prev, finalDetails]);

    const formattedText = [
      `Hi RADX Event and Media Solutions! 👋`,
      ``,
      `*Inquiry Category:* ${selectedOption}`,
      `*Event Details:* ${finalDetails}`,
      ``,
      `Please share packages and availability.`,
    ].join('\n');

    const waUrl = `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      formattedText
    )}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setUserMessage('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Conversational Chat Card */}
      {isOpen && (
        <div className="mb-3 w-[340px] sm:w-[375px] rounded-2xl overflow-hidden shadow-2xl border border-[#111111]/15 bg-[#EFEAE2] animate-fade-in">
          {/* Dark Verified Header */}
          <div className="bg-[#0B3B2E] text-white px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <RadxLogoMark variant="avatar" />
              <div>
                <div className="flex items-center gap-1.5 font-bold text-sm leading-tight">
                  <span>RADX Events & Media</span>
                  <BadgeCheck className="w-4 h-4 text-[#25D366] fill-[#25D366]/20" />
                </div>
                <div className="text-[11px] text-white/80">Typically replies instantly</div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close WhatsApp Chat"
              className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white/85 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Canvas Body */}
          <div
            className="p-4 max-h-[380px] overflow-y-auto space-y-3"
            style={{
              backgroundImage:
                'radial-gradient(rgba(17, 17, 17, 0.06) 1px, transparent 1px)',
              backgroundSize: '14px 14px',
            }}
          >
            {/* TODAY Pill */}
            <div className="flex justify-center">
              <span className="px-3 py-0.5 rounded-md bg-white/90 text-[#111111]/60 text-[10px] font-bold uppercase tracking-wider shadow-sm">
                TODAY
              </span>
            </div>

            {/* Welcome Bubble */}
            <div className="bg-white text-[#111111] rounded-2xl rounded-tl-sm p-3.5 shadow-sm max-w-[90%]">
              <p className="text-[13px] leading-relaxed">
                Hi! Welcome to <span className="font-bold">RADX — Event and Media Solutions</span>.
                What celebration or production do you need planned?
              </p>
              <span className="block text-right text-[10px] text-[#111111]/45 mt-1">
                {currentTime}
              </span>
            </div>

            {/* Stacked Option Cards with Arrows */}
            {!selectedOption ? (
              <div className="space-y-2 pt-1">
                {promptOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleSelectOption(option)}
                    className="w-full bg-white hover:bg-[#FFFDF5] text-[#111111] px-4 py-3 rounded-xl shadow-sm border border-[#111111]/5 hover:border-[#C89B2B]/50 flex items-center justify-between text-left text-[13px] font-semibold transition-all cursor-pointer group"
                  >
                    <span>{option}</span>
                    <ArrowRight className="w-4 h-4 text-[#111111]/45 group-hover:text-[#C89B2B] group-hover:translate-x-0.5 transition-all shrink-0" />
                  </button>
                ))}
              </div>
            ) : (
              <>
                {/* Selected Option Outgoing Bubble */}
                <div className="flex justify-end">
                  <div className="bg-[#D9FDD3] text-[#111111] rounded-2xl rounded-tr-sm px-3.5 py-2.5 shadow-sm max-w-[85%]">
                    <p className="text-[13px] font-semibold">{selectedOption}</p>
                    <div className="flex items-center justify-end gap-1.5 mt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedOption(null);
                          setSentMessages([]);
                        }}
                        className="text-[10px] underline text-[#0B3B2E] font-semibold cursor-pointer"
                      >
                        Change
                      </button>
                      <span className="text-[10px] text-[#111111]/45">{currentTime}</span>
                    </div>
                  </div>
                </div>

                {/* Follow-Up Prompt Bubble */}
                <div className="bg-white text-[#111111] rounded-2xl rounded-tl-sm p-3.5 shadow-sm max-w-[90%]">
                  <p className="text-[13px] leading-relaxed">
                    Great choice! Type your{' '}
                    <span className="font-semibold">event date, venue/city & guest count</span>{' '}
                    below and hit send to connect directly on WhatsApp.
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {quickDetailChips.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => setUserMessage(chip)}
                        className="px-2.5 py-1 rounded-full bg-[#EFEAE2] hover:bg-[#C89B2B] hover:text-[#111111] text-[11px] font-semibold text-[#111111]/80 transition-colors cursor-pointer"
                      >
                        + {chip}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sent User Messages */}
                {sentMessages.map((msg, idx) => (
                  <div key={idx} className="flex justify-end">
                    <div className="bg-[#D9FDD3] text-[#111111] rounded-2xl rounded-tr-sm px-3.5 py-2.5 shadow-sm max-w-[85%]">
                      <p className="text-[13px]">{msg}</p>
                      <span className="block text-right text-[10px] text-[#111111]/45 mt-1">
                        {currentTime} ✓✓
                      </span>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>

          {/* Bottom Message Input Bar */}
          <form
            onSubmit={handleSendToWhatsApp}
            className="bg-[#F0F2F5] px-3 py-2.5 flex items-center gap-2 border-t border-[#111111]/10"
          >
            <input
              type="text"
              disabled={!selectedOption}
              value={userMessage}
              onChange={(e) => setUserMessage(e.target.value)}
              placeholder={
                selectedOption
                  ? 'Enter date, city & guest count...'
                  : 'Choose an option above'
              }
              className="flex-1 bg-white rounded-full px-4 py-2 text-xs text-[#111111] placeholder:text-[#111111]/45 focus:outline-none disabled:bg-white/80"
            />
            <button
              type="submit"
              disabled={!selectedOption}
              aria-label="Send WhatsApp Message"
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                selectedOption
                  ? 'bg-[#25D366] hover:bg-[#1ebe5d] text-white cursor-pointer shadow-md'
                  : 'bg-[#111111]/20 text-white cursor-not-allowed'
              }`}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Bottom-Right WhatsApp Trigger Button */}
      <button
        onClick={() => setIsOpen((v) => !v)}
        aria-label="Chat on WhatsApp"
        className="w-14 h-14 rounded-full bg-[#0B3B2E] hover:bg-[#125241] text-white shadow-2xl flex items-center justify-center transition-transform hover:scale-105 cursor-pointer border-2 border-[#C89B2B]/60"
      >
        {isOpen ? <X className="w-6 h-6" /> : <WhatsAppIcon className="w-7 h-7" />}
      </button>
    </div>
  );
};

// ============================================================================
// 18. MAIN APPLICATION ROOT
// ============================================================================
export default function EventManagementShowcase() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [quoteCategory, setQuoteCategory] = useState('Weddings');
  const [quoteServices, setQuoteServices] = useState([]);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }

      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.getBoundingClientRect().top <= 180) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceForQuote = (serviceName) => {
    setQuoteServices((prev) => Array.from(new Set([...prev, serviceName])));
    scrollToSection('contact');
  };

  const handleSelectEventCategory = (categoryName) => {
    setQuoteCategory(categoryName);
    setQuoteServices((prev) => Array.from(new Set([...prev, 'End-to-End Event Planning'])));
    scrollToSection('contact');
  };

  return (
    <div
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      className="min-h-screen bg-[#F3EEE3] text-[#111111] selection:bg-[#C89B2B] selection:text-[#111111]"
    >
      {/* Keyframe Utilities */}
      <style>{`
        .font-serif {
          font-family: 'Instrument Serif', Georgia, serif;
        }
        @keyframes marqueeLeft {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes marqueeRight {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        @keyframes shimmerBeam {
          0% { transform: translateX(-120%); }
          100% { transform: translateX(120%); }
        }
        .animate-marquee-left {
          animation: marqueeLeft 28s linear infinite;
        }
        .animate-marquee-right {
          animation: marqueeRight 36s linear infinite;
        }
        .animate-shimmer-beam {
          animation: shimmerBeam 1.6s ease-in-out infinite;
        }
      `}</style>

      {/* Desktop Pointer-Only Cursor */}
      <CustomInteractiveCursor />

      {/* Apple Liquid Glass Floating Header */}
      <LiquidGlassNavbar
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onNavigate={scrollToSection}
      />

      {/* Main Content */}
      <main>
        <HeroSection
          onNavigate={scrollToSection}
          onOpenShowreel={() =>
            setLightboxItem({
              type: 'video',
              category: 'Master Showreel',
              title: 'RADX — 4K Drone & Live Production Showreel',
              poster: MEDIA_CONFIG.showreelPoster,
              video: MEDIA_CONFIG.showreelVideo,
            })
          }
        />

        <MarqueeFilmstripSection />

        <BentoShowcaseSection onNavigate={scrollToSection} />

        <ServicesStackSection onSelectServiceForQuote={handleSelectServiceForQuote} />

        <EventCategoriesSection onSelectEventCategory={handleSelectEventCategory} />

        <ProcessTimelineSection />

        <GallerySection onOpenLightbox={(item) => setLightboxItem(item)} />

        <EventPlannerSection
          preselectedCategory={quoteCategory}
          preselectedServices={quoteServices}
        />
      </main>

      <EditorialFooter onNavigate={scrollToSection} />

      {/* Fullscreen Media Lightbox */}
      <MediaLightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />

      {/* Bottom-Right WhatsApp Conversational Widget */}
      <WhatsAppChatWidget />
    </div>
  );
}