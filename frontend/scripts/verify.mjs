import fs from 'node:fs';

const requiredPublic = [
  'public/Full_Stack_Sachin_Kumar.pdf',
  'public/sachin-kumar.jpg',
  'public/sachin-kumar.webp',
  'public/favicon.svg',
  'public/sitemap.xml',
  'public/robots.txt',
];

const requiredDist = [
  'dist/index.html',
  'dist/Full_Stack_Sachin_Kumar.pdf',
  'dist/sachin-kumar.jpg',
  'dist/sachin-kumar.webp',
  'dist/favicon.svg',
  'dist/sitemap.xml',
  'dist/robots.txt',
];

const missing = [...requiredPublic, ...requiredDist].filter((file) => !fs.existsSync(file));
if (missing.length) {
  console.error('Missing required files:', missing.join(', '));
  process.exit(1);
}

const sectionSources = [
  ['home', 'src/components/Hero.jsx'],
  ['about', 'src/components/About.jsx'],
  ['projects', 'src/components/Projects.jsx'],
  ['skills', 'src/components/Skills.jsx'],
  ['experience', 'src/components/Timeline.jsx'],
  ['contact', 'src/components/Contact.jsx'],
];

for (const [id, file] of sectionSources) {
  const content = fs.readFileSync(file, 'utf8');
  if (!content.includes(id)) {
    console.error(`Missing section "${id}" in ${file}`);
    process.exit(1);
  }
}

console.log('Frontend verified: all Vite build artifacts, SEO files, and sections are present.');
