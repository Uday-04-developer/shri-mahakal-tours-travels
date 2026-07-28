import badrinathImage from '../assets/pilgrimage/badrinath.png';
import kedarnathImage from '../assets/pilgrimage/kedarnath.jpg';
import mahakaleshwarImage from '../assets/pilgrimage/mahakaleshwar_temple.webp';
import omkareshwarImage from '../assets/pilgrimage/omkareshwar.jpg';
import rammandirImage from '../assets/pilgrimage/rammandir.png';
import vaishnodeviImage from '../assets/pilgrimage/vaishnodevi.jpg';
import varanasiImage from '../assets/pilgrimage/varanasi.jpg';

export const pilgrimageIntro = {
  eyebrow: 'Sacred Journeys',
  title: 'Sacred Journeys, Built on Trust',
  description:
    "For over two decades, we've helped families travel comfortably to some of India's most cherished pilgrimage destinations with dependable vehicles and experienced drivers.",
};

export const pilgrimageStops = [
  {
    id: 'mahakaleshwar',
    name: 'Mahakaleshwar',
    description: 'Begin close to home with a calm and well-planned darshan journey from Ujjain.',
    image: mahakaleshwarImage,
    alt: 'Mahakaleshwar Temple in Ujjain',
  },
  {
    id: 'omkareshwar',
    name: 'Omkareshwar',
    description: 'A sacred Jyotirlinga route best served with patient drivers and a steady pace.',
    image: omkareshwarImage,
    alt: 'Omkareshwar temple and river landscape',
  },
  {
    id: 'ayodhya',
    name: 'Ayodhya',
    description: 'The birthplace of Lord Rama, reached through dependable long-distance travel.',
    image: rammandirImage,
    alt: 'Sacred temple architecture in Ayodhya',
  },
  {
    id: 'varanasi',
    name: 'Varanasi',
    description: 'An ancient city of prayer and ritual, suited to travellers who value thoughtful planning.',
    image: varanasiImage,
    alt: 'Varanasi ghats along the Ganges',
  },
  {
    id: 'vaishno-devi',
    name: 'Vaishno Devi',
    description: 'One of our most requested routes, especially for families travelling together.',
    image: vaishnodeviImage,
    alt: 'Mountain path toward Vaishno Devi',
  },
  {
    id: 'kedarnath',
    name: 'Kedarnath',
    description: 'A demanding mountain journey prepared with experience, timing, and dependable support.',
    image: kedarnathImage,
    alt: 'Kedarnath temple in the Himalayas',
  },
  {
    id: 'badrinath',
    name: 'Badrinath',
    description: 'A fitting final chapter for Char Dham travellers seeking comfort through the last stretch.',
    image: badrinathImage,
    alt: 'Badrinath mountain valley landscape',
  },
];

export const pilgrimageStats = [
  { value: '20+', label: 'Years of Experience' },
  { value: '50+', label: 'Kedarnath Journeys' },
  { value: '100+', label: 'Vaishno Devi & Amarnath Trips' },
  { value: '15+', label: 'Vehicles Ready' },
];

export const pilgrimageQuote =
  "Every pilgrimage is more than a destination. It's a journey of faith, and we're honoured to be a part of it.";
