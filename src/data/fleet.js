import tempoTravellerImage from '../assets/fleet/C6BC7FF9-4304-49AA-AA12-EDAE62767D46_4_5005_c.jpeg';
import { auraFrames, auraPoster } from './auraFrames';
import { ertigaFrames, ertigaPoster } from './ertigaFrames';
import { forceBusFrames, forceBusPoster } from './forceBusFrames';
import { forceTravellerFrames, forceTravellerPoster } from './forceTravellerFrames';
import { innovaFrames, innovaPoster } from './innovaFrames';

// Our Fleet — comfort & suitability focused; images are placeholders until brand assets arrive
export const fleet = [
  {
    id: 'tempo-traveller',
    category: 'Tempo Traveller',
    badge: 'Most Chosen for Group Travel',
    title: 'Built for groups that travel as one.',
    description:
      'Perfect for pilgrimages, weddings, and group journeys — with the comfort that long roads demand.',
    capacity: '12–17 seats',
    idealFor: 'Pilgrimages, weddings, group journeys',
    features: [
      'Comfortable for long journeys',
      'AC Available',
      'Reclining seats',
      'Entertainment screen',
      'Premium sound system',
      'Individual reading lights',
    ],
    image: tempoTravellerImage,
    // alternate: ../assets/fleet/DDEB1911-3BB3-42FF-A4D3-9F6FBF1A19CE.JPG
    alt: 'Placeholder for a Tempo Traveller suited to group travel',
    featured: true,
  },
  {
    id: 'sedan',
    category: 'Sedan · Aura',
    title: 'City to airport, without the rush.',
    capacity: '4+1 seats',
    idealFor: 'Airport transfers, couples, business travel',
    features: ['Clean interiors', 'Professional drivers', 'Comfortable long-distance travel'],
    image: auraPoster,
    spinFrames: auraFrames,
    brandName: 'Hyundai',
    modelName: 'Aura',
    // Aura frames are taller (~1.5) than Ertiga (~1.78) — crop height to match
    spinHeightTighten: 1.22,
    alt: 'Hyundai Aura — drag to spin 360 view',
    rate: {
      label: '₹10–11 / km',
      note: 'Toll and parking not included',
    },
    featured: false,
  },
  {
    id: 'suv',
    category: 'SUV · Ertiga',
    title: 'Extra room for family holidays.',
    capacity: '6–7 seats',
    idealFor: 'Family holidays, extra luggage, long routes',
    features: ['Spacious luggage space', 'Clean interiors', 'Regularly maintained vehicles'],
    image: ertigaPoster,
    spinFrames: ertigaFrames,
    brandName: 'Maruti Suzuki',
    modelName: 'Ertiga',
    alt: 'Maruti Suzuki Ertiga — drag to spin 360 view',
    rate: {
      label: '₹11–12 / km',
      note: 'Toll and parking not included',
    },
    featured: false,
  },
  {
    id: 'premium-mpv',
    category: 'Premium MPV · Innova',
    title: 'Everyday comfort, elevated.',
    capacity: '6–7 seats',
    idealFor: 'Family comfort, senior travellers',
    features: ['Comfortable seating', 'Clean interiors', 'Experienced professional drivers'],
    image: innovaPoster,
    spinFrames: innovaFrames,
    brandName: 'Toyota',
    modelName: 'Innova',
    // Same taller studio framing as Aura — match Ertiga on-card height
    spinHeightTighten: 1.22,
    alt: 'Toyota Innova — drag to spin 360 view',
    rate: {
      label: '₹16–17 / km',
      note: 'Toll and parking not included',
    },
    featured: false,
  },
  {
    id: 'mini-bus',
    category: 'Mini Bus · Force Urbania',
    title: 'Medium groups, full comfort.',
    capacity: '10–17 seater',
    idealFor: 'Medium groups, shared journeys',
    features: ['Spacious luggage space', 'Regularly maintained vehicles', 'Professional drivers'],
    image: forceTravellerPoster,
    spinFrames: forceTravellerFrames,
    brandName: 'Force',
    modelName: 'Urbania',
    // Same taller studio framing as Aura/Innova — match Ertiga on-card height
    spinHeightTighten: 1.22,
    alt: 'Force Urbania — drag to spin 360 view',
    rate: {
      label: '₹25–35 / km',
      note: 'Toll and parking not included',
    },
    featured: false,
  },
  {
    id: 'bus',
    category: 'Bus · Traveller',
    title: 'Large gatherings, handled with care.',
    capacity: '20+ seats',
    idealFor: 'Large events, tours, group functions',
    features: ['Group-ready capacity', 'Clean interiors', 'Experienced professional drivers'],
    image: forceBusPoster,
    spinFrames: forceBusFrames,
    brandName: 'Force',
    modelName: 'Traveller',
    spinHeightTighten: 1.22,
    alt: 'Force Traveller — drag to spin 360 view',
    rate: {
      label: '₹35 / km',
      note: 'Toll and parking not included',
    },
    featured: false,
  },
];

export const fleetTrust =
  'From 4+1 sedans to full buses — every vehicle is regularly maintained, kept clean, and driven by experienced professionals.';
