// Force Traveller 360 frames sliced from a 4×4 orbit grid
// (first 3 rows only — top-down views excluded)
const FORCE_BUS_FILES = [
  'img_0_0_0.webp',
  'img_0_0_1.webp',
  'img_0_0_2.webp',
  'img_0_0_3.webp',
  'img_0_0_4.webp',
  'img_0_0_5.webp',
  'img_0_0_6.webp',
  'img_0_0_7.webp',
  'img_0_0_8.webp',
  'img_0_0_9.webp',
  'img_0_0_10.webp',
  'img_0_0_11.webp',
];

export const forceBusFrames = FORCE_BUS_FILES.map((file) => `/cars/force_bus/${file}`);

export const forceBusPoster = forceBusFrames[0];
