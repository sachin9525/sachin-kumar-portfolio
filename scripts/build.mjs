import fs from 'node:fs';

const required = ['index.html', 'src/styles.css', 'src/app.js', 'public/Sachin_Kumar_Resume.pdf', 'public/sachin-kumar.jpg'];
const missing = required.filter((file) => !fs.existsSync(file));

if (missing.length) {
  console.error(`Missing required files: ${missing.join(', ')}`);
  process.exit(1);
}

fs.rmSync('dist', { recursive: true, force: true });
fs.mkdirSync('dist/src', { recursive: true });
fs.mkdirSync('dist/public', { recursive: true });
fs.copyFileSync('index.html', 'dist/index.html');
fs.copyFileSync('src/styles.css', 'dist/src/styles.css');
fs.copyFileSync('src/app.js', 'dist/src/app.js');
fs.copyFileSync('public/Sachin_Kumar_Resume.pdf', 'dist/public/Sachin_Kumar_Resume.pdf');
fs.copyFileSync('public/sachin-kumar.jpg', 'dist/public/sachin-kumar.jpg');

console.log('Static portfolio built successfully in dist/.');
