export const PROFILE = {
  name: 'Sachin Kumar',
  role: 'MERN Stack Developer',
  location: 'Bhopal, India',
  status: 'Available for opportunities',
  tagline: 'I build digital logic.',
  pitch:
    'Backend-first, full-stack developer building robust RESTful APIs, Razorpay & JWT workflows, and thoughtful MERN interfaces.',
  aboutLead: 'Curious by nature. Precise by practice.',
  aboutParagraphs: [
    "I'm Sachin Kumar, a MERN Stack Developer based in Bhopal, India, currently building production full-stack modules at Binarylogix Technologies LLP. I completed the \"Namaste Node.js\" specialization by Akshay Saini, diving deep into the Event Loop, Streams, middleware, and scalable server architecture.",
    'From designing Mongoose schemas, MySQL data models, and Express REST APIs to shipping responsive React & Redux Toolkit interfaces, I care about reliability at every layer.',
  ],
  photo: '/sachin-kumar.jpg',
  photoWebp: '/sachin-kumar.webp',
  resumeUrl: '/Full_Stack_Sachin_Kumar.pdf',
  email: 'sachinkumar952577@gmail.com',
  phone: '+91 6207337722',
  phoneHref: 'tel:+916207337722',
  github: 'https://github.com/sachin9525',
  linkedin: 'https://www.linkedin.com/in/sachin082024',
};

export const QUICK_STATS = [
  { value: '2', label: 'Industry Roles', detail: 'Binarylogix · AnnPro' },
  { value: '4+', label: 'Shipped Projects', detail: 'Full-stack, API & UI' },
  { value: '8.17', label: 'B.Tech CGPA', detail: 'Computer Science' },
  { value: 'MERN', label: 'Core Stack', detail: 'Backend-first focus' },
];

export const SKILL_GROUPS = [
  {
    id: 'backend',
    title: 'Backend',
    description: 'Secure APIs, auth flows, and scalable Node.js services.',
    items: ['Node.js', 'Express.js', 'RESTful APIs', 'JWT Authentication', 'Mongoose'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Accessible, responsive interfaces with predictable state.',
    items: ['JavaScript (ES6+)', 'React.js', 'Redux Toolkit', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Relational and document schemas with query integrity.',
    items: ['MongoDB', 'MySQL', 'Data modeling'],
  },
  {
    id: 'tools',
    title: 'Tools & Versioning',
    description: 'Containerized workflows, API testing, and version control.',
    items: ['Docker', 'Git', 'GitHub', 'Postman'],
  },
];

export const TIMELINE = [
  {
    id: 'binarylogix',
    period: 'Jul 2026 — Present',
    kind: 'Experience',
    title: 'MERN Stack Developer',
    organization: 'Binarylogix Technologies LLP · Bhopal (Full-time)',
    highlights: [
      'Built responsive interfaces for gym members, vendors, and administrators using React, Redux Toolkit, and Tailwind CSS.',
      'Developed backend APIs with Node.js, Express.js, and MongoDB for memberships, subscription plans, attendance, inquiries, payments, and business profiles.',
      'Implemented member management, attendance tracking, reports, vendor dashboards, Razorpay payment workflows, and reusable templates.',
    ],
    current: true,
  },
  {
    id: 'annpro',
    period: 'Jan 2026 — Jun 2026',
    kind: 'Experience',
    title: 'MERN Stack Developer Intern',
    organization: 'AnnPro IT Solution',
    highlights: [
      'Built AuthKit, a secure full-stack authentication and user-management system using the MERN stack.',
      'Implemented JWT authentication, email verification, role-based access control, and a real-time admin dashboard.',
    ],
    current: false,
  },
  {
    id: 'mtech',
    period: '2025 — Present',
    kind: 'Education',
    title: 'M.Tech in Computer Science & Engineering',
    organization: 'Oriental Institute of Science and Technology, Bhopal',
    highlights: [
      'Advancing systems architecture, distributed computing, and software engineering fundamentals.',
    ],
    current: true,
  },
  {
    id: 'btech',
    period: '2020 — 2024',
    kind: 'Education',
    title: 'B.Tech in Computer Science & Engineering',
    organization: 'Millennium Institute of Technology and Science, Bhopal',
    highlights: ['Graduated with CGPA 8.17; strong foundation in DSA, DBMS, and web systems.'],
    current: false,
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Namaste Node.js (Akshay Saini)',
    detail: 'Node.js internals, Event Loop, Streams, middleware, and high-performance server logic.',
  },
  {
    title: 'MERN Stack Developer Intern — AnnPro IT Solution',
    detail: 'Hands-on experience in industrial software development workflows.',
  },
  {
    title: 'Sheryians Coding School',
    detail: 'Advanced training in modern web development and programming logic.',
  },
];

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
export const CONTACT_API_ENDPOINT = `${API_BASE}/api/contact`;
