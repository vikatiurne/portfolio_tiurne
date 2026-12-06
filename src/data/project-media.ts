import type { ProjectId, ProjectMedia } from '@/types';

export const projectMedia: Partial<Record<ProjectId, ProjectMedia>> = {
  'english-learning': {
    slides: [
      { type: 'image', src: '/projects/english-learning/slide-1.jpg' },
      {
        type: 'video',
        poster: '/projects/english-learning/preview.jpg',
        webm: '/projects/english-learning/preview.webm',
        mp4: '/projects/english-learning/preview.mp4',
      },
      { type: 'image', src: '/projects/english-learning/slide-2.jpg' },
      { type: 'image', src: '/projects/english-learning/slide-3.jpg' },
      { type: 'image', src: '/projects/english-learning/slide-4.jpg' },
    ],
  },
  'wine-service-admin': {
    slides: [
      { type: 'image', src: '/projects/wine/slide-1.png' },
      { type: 'image', src: '/projects/wine/slide-2.png' },
      { type: 'image', src: '/projects/wine/slide-3.png' },
      { type: 'image', src: '/projects/wine/slide-4.png' },
      { type: 'image', src: '/projects/wine/slide-5.png' },
      { type: 'image', src: '/projects/wine/slide-6.png' },
      { type: 'image', src: '/projects/wine/slide-7.png' },
      { type: 'image', src: '/projects/wine/slide-8.png' },
      { type: 'image', src: '/projects/wine/slide-9.png' },
      { type: 'image', src: '/projects/wine/slide-10.png' },
      { type: 'image', src: '/projects/wine/slide-11.png' },
      { type: 'image', src: '/projects/wine/slide-12.png' },
    ],
  },
  'organization-chart': {
    slides: [
      { type: 'image', src: '/projects/organization-chart/slide-1.png' },
      { type: 'image', src: '/projects/organization-chart/slide-2.png' },
      { type: 'image', src: '/projects/organization-chart/slide-3.png' },
      { type: 'image', src: '/projects/organization-chart/slide-4.png' },
    ],
  },
  'manufacturing-packing': {
    slides: [
      { type: 'image', src: '/projects/manufacturing-packing/slide-1.png' },
      { type: 'image', src: '/projects/manufacturing-packing/slide-2.png' },
      { type: 'image', src: '/projects/manufacturing-packing/slide-3.png' },
      { type: 'image', src: '/projects/manufacturing-packing/slide-4.png' },
    ],
  },
  'art-metall-erp': {
    slides: [
      { type: 'image', src: '/projects/art-metall-erp/slide-1.png' },
      { type: 'image', src: '/projects/art-metall-erp/slide-2.png' },
      { type: 'image', src: '/projects/art-metall-erp/slide-3.png' },
      { type: 'image', src: '/projects/art-metall-erp/slide-4.png' },
      { type: 'image', src: '/projects/art-metall-erp/slide-5.png' },
      { type: 'image', src: '/projects/art-metall-erp/slide-6.png' },
      { type: 'image', src: '/projects/art-metall-erp/slide-7.png' },
      { type: 'image', src: '/projects/art-metall-erp/slide-8.png' },
    ],
  },
  'b2b-marketplace': {
    slides: [
      { type: 'image', src: '/projects/b2b-marketplace/01-home.png' },
      { type: 'image', src: '/projects/b2b-marketplace/02-catalogue.png' },
      { type: 'image', src: '/projects/b2b-marketplace/03-buyer-dashboard.png' },
      { type: 'image', src: '/projects/b2b-marketplace/04-buyer-profile.png' },
      { type: 'image', src: '/projects/b2b-marketplace/05-seller-dashboard.png' },
      { type: 'image', src: '/projects/b2b-marketplace/06-seller-assets.png' },
      { type: 'image', src: '/projects/b2b-marketplace/07-manager-dashboard.png' },
      { type: 'image', src: '/projects/b2b-marketplace/08-manager-users.png' },
    ],
  },
};
