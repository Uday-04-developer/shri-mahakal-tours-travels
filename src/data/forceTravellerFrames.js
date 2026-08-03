// Force Traveller N 360 frames in public/cars/force_traveller
const FORCE_TRAVELLER_FILES = [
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
  'img_0_0_12.webp',
  'img_0_0_13.webp',
  'img_0_0_14.webp',
  'img_0_0_15.webp',
  'img_0_0_16.webp',
  'img_0_0_17.webp',
  'img_0_0_18.webp',
  'img_0_0_19.webp',
  'img_0_0_20.webp',
];

export const forceTravellerFrames = FORCE_TRAVELLER_FILES.map(
  (file) => `/cars/force_traveller/${file}`,
);

export const forceTravellerPoster = forceTravellerFrames[0];
