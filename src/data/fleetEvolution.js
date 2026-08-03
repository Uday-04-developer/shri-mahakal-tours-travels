import tempoTravellerImage from '../assets/fleet/C6BC7FF9-4304-49AA-AA12-EDAE62767D46_4_5005_c.jpeg';
import { auraPoster } from './auraFrames';
import { ertigaPoster } from './ertigaFrames';
import { forceTravellerPoster } from './forceTravellerFrames';
import { innovaPoster } from './innovaFrames';

/**
 * Fleet evolution for Trust section — first car (2004) → latest vehicles.
 * Edit here to add milestones or swap photos.
 */
export const fleetEvolution = [
  {
    id: 'maruti-800',
    modelName: 'Maruti 800',
    brandName: 'Maruti Suzuki',
    year: '2004',
    note: 'Where the journey began — one car, one promise.',
    src: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'tata-indigo',
    modelName: 'Indigo eCS',
    brandName: 'Tata Motors',
    year: '2008',
    note: 'Bought on a loan — the risk that built our growth.',
    src: 'https://images.unsplash.com/photo-1485291571150-772bcfc10da5?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'hyundai-aura',
    modelName: 'Aura',
    brandName: 'Hyundai',
    year: 'City & airport',
    note: 'Comfort for couples, transfers, and business travel.',
    src: auraPoster,
  },
  {
    id: 'ertiga',
    modelName: 'Ertiga',
    brandName: 'Maruti Suzuki',
    year: 'Family routes',
    note: 'Extra room for holidays and long family roads.',
    src: ertigaPoster,
  },
  {
    id: 'innova',
    modelName: 'Innova',
    brandName: 'Toyota',
    year: 'Premium MPV',
    note: 'Elevated everyday comfort for senior travellers.',
    src: innovaPoster,
  },
  {
    id: 'force-traveller',
    modelName: 'Traveller N',
    brandName: 'Force',
    year: 'Group travel',
    note: 'Built for medium groups and shared journeys.',
    src: forceTravellerPoster,
  },
  {
    id: 'tempo',
    modelName: 'Tempo Traveller',
    brandName: 'Force / Fleet',
    year: 'Today',
    note: 'Pilgrimages, weddings, and gatherings — our most chosen ride.',
    src: tempoTravellerImage,
  },
];
