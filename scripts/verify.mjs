import fs from 'node:fs';
const required=['index.html','src/styles.css','src/app.js','public/Sachin_Kumar_Resume.pdf'];
const missing=required.filter(file=>!fs.existsSync(file));
if(missing.length){console.error('Missing:',missing.join(', '));process.exit(1)}
const html=fs.readFileSync('index.html','utf8');
for(const id of ['home','about','work','experience','contact'])if(!html.includes(`id="${id}"`)){console.error('Missing section:',id);process.exit(1)}
console.log('Portfolio verified: all assets and sections are present.');
