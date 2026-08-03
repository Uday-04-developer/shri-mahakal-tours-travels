import tempoTravellerImage from '../assets/fleet/C6BC7FF9-4304-49AA-AA12-EDAE62767D46_4_5005_c.jpeg';
import { ertigaFrames, ertigaPoster } from './ertigaFrames';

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
    category: 'Sedan',
    title: 'City to airport, without the rush.',
    capacity: '4+1 seats',
    idealFor: 'Airport transfers, couples, business travel',
    features: ['Clean interiors', 'Professional drivers', 'Comfortable long-distance travel'],
    image:
      'https://images.unsplash.com/photo-1485291571150-772bcfc10da5?auto=format&fit=crop&w=1200&q=80',
    alt: 'Placeholder for a sedan used for city and airport travel',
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
    alt: 'Maruti Suzuki Ertiga — drag to spin 360 view',
    featured: false,
  },
  {
    id: 'premium-mpv',
    category: 'Premium MPV',
    title: 'Everyday comfort, elevated.',
    capacity: '6–7 seats',
    idealFor: 'Family comfort, senior travellers',
    features: ['Comfortable seating', 'Clean interiors', 'Experienced professional drivers'],
    image:
      'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Placeholder for a premium MPV for comfortable travel',
    featured: false,
  },
  {
    id: 'mini-bus',
    category: 'Mini Bus',
    title: 'Medium groups, full comfort.',
    capacity: '20–30 seats',
    idealFor: 'Medium groups, shared journeys',
    features: ['Spacious luggage space', 'Regularly maintained vehicles', 'Professional drivers'],
    image:
      'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=80',
    alt: 'Placeholder for a mini bus for medium group travel',
    featured: false,
  },
  {
    id: 'bus',
    category: 'Bus',
    title: 'Large gatherings, handled with care.',
    capacity: '40+ seats',
    idealFor: 'Large events, tours, group functions',
    features: ['Group-ready capacity', 'Clean interiors', 'Experienced professional drivers'],
    image:
      'https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?auto=format&fit=crop&w=1200&q=80',
    alt: 'Placeholder for a bus suited to large groups and events',
    featured: false,
  },
];

export const fleetTrust =
  'From 4+1 sedans to full buses — every vehicle is regularly maintained, kept clean, and driven by experienced professionals.';
