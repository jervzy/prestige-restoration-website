
import { ServiceCard, Transformation } from './types';

export const COLORS = {
  black: '#111111',
  racingGreen: '#0e2f1b',
  white: '#FFFFFF',
};

export const IMAGES = {
  logo: 'https://raw.githubusercontent.com/StackBlitz-Drafts/prestige-restoration/main/photo_2026-02-06_14-34-58.jpg',
  hero: 'https://drive.google.com/uc?export=view&id=1LL14eQE54WgA-r0mYSrY7zrKZX5ogagt',
  about: 'https://raw.githubusercontent.com/StackBlitz-Drafts/prestige-restoration/main/photo_2026-02-06_14-35-17.jpg',
  pointing: 'https://raw.githubusercontent.com/StackBlitz-Drafts/prestige-restoration/main/photo_2026-02-06_14-35-04.jpg',
  blockPaving: 'https://raw.githubusercontent.com/StackBlitz-Drafts/prestige-restoration/main/photo_2026-02-06_14-35-02.jpg',
  resin: 'https://raw.githubusercontent.com/StackBlitz-Drafts/prestige-restoration/main/photo_2026-02-06_14-35-05.jpg',
  heritage: 'https://raw.githubusercontent.com/StackBlitz-Drafts/prestige-restoration/main/photo_2026-02-06_14-35-16.jpg',
  cleaning: 'https://raw.githubusercontent.com/StackBlitz-Drafts/prestige-restoration/main/photo_2026-02-06_14-35-15.jpg',
  plastering: 'https://raw.githubusercontent.com/StackBlitz-Drafts/prestige-restoration/main/photo_2026-02-06_14-35-14.jpg',
  transformBefore: 'https://raw.githubusercontent.com/StackBlitz-Drafts/prestige-restoration/main/photo_2026-02-06_14-35-11.jpg',
  transformAfter: 'https://raw.githubusercontent.com/StackBlitz-Drafts/prestige-restoration/main/photo_2026-02-06_14-35-12.jpg',
};

export const SERVICES: ServiceCard[] = [
  {
    id: 'pointing',
    title: 'Pointing & Repointing',
    image: IMAGES.pointing,
    description: 'Specialist brick and stone repointing to restore structural integrity and aesthetic beauty.'
  },
  {
    id: 'paving',
    title: 'Block Paving Driveways',
    image: IMAGES.blockPaving,
    description: 'Classic durable block paving for prestigious entrances and functional outdoor spaces.'
  },
  {
    id: 'resin',
    title: 'Resin Bound Driveways',
    image: IMAGES.resin,
    description: 'Modern, permeable, and visually stunning resin solutions for contemporary properties.'
  },
  {
    id: 'heritage',
    title: 'Heritage Restoration',
    image: IMAGES.heritage,
    description: 'Preserving historical character through traditional methods and meticulous attention to detail.'
  },
  {
    id: 'cleaning',
    title: 'Exterior Cleaning',
    image: IMAGES.cleaning,
    description: 'Professional high-pressure cleaning to remove years of grime and reveal the original finish.'
  },
  {
    id: 'plastering',
    title: 'Expert Plastering',
    image: IMAGES.plastering,
    description: 'Specialist internal plastering services delivering flawless, mirror-smooth finishes for luxury property interiors.'
  },
];

export const TRANSFORMATIONS: Transformation[] = [
  {
    id: 'facade-refresh',
    title: 'Exterior Facade Restoration',
    before: IMAGES.transformBefore,
    after: IMAGES.transformAfter,
  }
];
