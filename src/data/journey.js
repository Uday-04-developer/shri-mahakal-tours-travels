// Our Journey — cinematic story milestones (edit here, not in JSX)

import maruti800Image from '../assets/timeline/journey_vehicals/optimized/maruti800.webp';
import indigo_eCS from '../assets/timeline/journey_vehicals/optimized/indigo_eCS.webp';
import vehicals from '../assets/timeline/journey_vehicals/optimized/vehicals.webp';

export const journey = [
  {
    id: '2004',
    year: '2004',
    lines: ['One Maruti 800.', 'One dream.', 'One promise.'],
    image: maruti800Image,
    imageAlt: 'Maruti 800, the first vehicle of Shri Mahakal Tours & Travels',
  },
  {
    id: '2008',
    year: '2008',
    lines: [
      'The biggest decision.',
      'A Tata Indigo eCS.',
      'Purchased through a loan.',
      'A risk that became the foundation of our growth.',
    ],
    image:indigo_eCS,
    imageAlt: 'Tata Indigo eCS from the early years of the business',
  },
  {
    id: '2026',
    year: '2026',
    lines: [
      '15+ Vehicles',
      '50+ Kedarnath Journeys',
      '100+ Vaishno Devi & Amarnath Journeys',
      'Thousands of trusted journeys.',
    ],
    image:vehicals,
    imageAlt: 'Present-day fleet of Shri Mahakal Tours & Travels',
  },
];
