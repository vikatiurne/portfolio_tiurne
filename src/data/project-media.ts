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
      { type: 'image', src: '/projects/wine/slida-1.jpg' },
      { type: 'image', src: '/projects/wine/slida-2.jpg' },
      { type: 'image', src: '/projects/wine/slida-3.jpg' },
      { type: 'image', src: '/projects/wine/slida-4.jpg' },
    ],
  },
};
