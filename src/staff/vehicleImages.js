import { auraPoster } from '../data/auraFrames';
import { ertigaPoster } from '../data/ertigaFrames';
import { forceBusPoster } from '../data/forceBusFrames';
import { forceTravellerPoster } from '../data/forceTravellerFrames';

const IMAGE_BY_KEY = {
  aura: {
    src: auraPoster,
    alt: 'Hyundai Aura',
  },
  ertiga: {
    src: ertigaPoster,
    alt: 'Maruti Suzuki Ertiga',
  },
  'tempo-traveller': {
    src: forceTravellerPoster,
    alt: 'Force Traveller',
  },
  bus: {
    src: forceBusPoster,
    alt: 'Force Traveller bus',
  },
};

export function vehicleImage(imageKey, model) {
  const mapped = IMAGE_BY_KEY[imageKey];
  if (mapped) return mapped;
  return {
    src: auraPoster,
    alt: model || 'Vehicle',
  };
}
