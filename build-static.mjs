import { mkdir, copyFile, cp } from 'node:fs/promises';
const files = [
  'index.html', 'student-profile.html', 'preview.jpg', 'robots.txt', 'sitemap.xml',
  'hai-garmi-flyer.jpg', 'hai-garmi-teaser.mp4', 'hai-garmi-thank-you-feedback.png',
  'josh-dancetrotter-flyer.jpg', 'josh-dancetrotter-teaser.mp4', 'josh-dancetrotter-title.jpg',
  'studio-mirror.png', 'studio-entrance.png', 'studio-backdrop.png', 'studio-corner.png'
];
await mkdir('dist', { recursive: true });
await Promise.all([
  ...files.map(file => copyFile(file, `dist/${file}`)),
  cp('dance-classes', 'dist/dance-classes', { recursive: true }),
  cp('optimized', 'dist/optimized', { recursive: true }),
]);
console.log('Built the Dansvilla Studio site.');
