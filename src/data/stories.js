import badrinathImage from '../assets/pilgrimage/badrinath.png';
import kedarnathImage from '../assets/pilgrimage/kedarnath.jpg';
import mahakaleshwarImage from '../assets/pilgrimage/mahakaleshwar_temple.webp';
import omkareshwarImage from '../assets/pilgrimage/omkareshwar.jpg';
import rammandirImage from '../assets/pilgrimage/rammandir.png';
import vaishnodeviImage from '../assets/pilgrimage/vaishnodevi.jpg';
import varanasiImage from '../assets/pilgrimage/varanasi.jpg';

// Destination memories — local brand assets where available
export const storiesSection = {
  eyebrow: 'Memory Wall',
  title: 'Every Road Has A Story.',
  description:
    "For over two decades we've travelled thousands of kilometres with families, pilgrims, wedding groups and travellers.",
  descriptionSecondary:
    'Every destination below represents real journeys, trusted relationships and memories built one road at a time.',
  hint: 'Drag the memories to discover what lies beneath.',
  revealLines: ['Some people', 'count kilometres.', 'We count', 'relationships.'],
  revealFooter: 'Every Journey. Every Blessing. Built on Trust Since 2004.',
};

export const storyCards = [
  {
    id: 'mahakaleshwar',
    name: 'Mahakaleshwar',
    image: mahakaleshwarImage,
    alt: 'Mahakaleshwar Temple in Ujjain',
    rotate: -8,
    x: '-18%',
    y: '-8%',
    z: 8,
  },
  {
    id: 'omkareshwar',
    name: 'Omkareshwar',
    image: omkareshwarImage,
    alt: 'Omkareshwar temple and river landscape',
    rotate: 6,
    x: '12%',
    y: '-18%',
    z: 6,
  },
  {
    id: 'kedarnath',
    name: 'Kedarnath',
    image: kedarnathImage,
    alt: 'Kedarnath temple in the Himalayas',
    rotate: -4,
    x: '-6%',
    y: '10%',
    z: 10,
  },
  {
    id: 'vaishno-devi',
    name: 'Vaishno Devi',
    image: vaishnodeviImage,
    alt: 'Mountain path toward Vaishno Devi',
    rotate: 10,
    x: '22%',
    y: '4%',
    z: 5,
  },
  {
    id: 'ayodhya',
    name: 'Ayodhya',
    image: rammandirImage,
    alt: 'Sacred temple architecture in Ayodhya',
    rotate: -12,
    x: '-24%',
    y: '16%',
    z: 7,
  },
  {
    id: 'varanasi',
    name: 'Varanasi',
    image: varanasiImage,
    alt: 'Varanasi ghats along the Ganges',
    rotate: 3,
    x: '4%',
    y: '-2%',
    z: 9,
  },
  {
    id: 'amarnath',
    name: 'Amarnath',
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80',
    alt: 'Snow-capped Himalayan peaks on a pilgrimage route',
    rotate: -6,
    x: '28%',
    y: '-12%',
    z: 4,
  },
  {
    id: 'badrinath',
    name: 'Badrinath',
    image: badrinathImage,
    alt: 'Badrinath mountain valley landscape',
    rotate: 8,
    x: '-10%',
    y: '-22%',
    z: 3,
  },
];
