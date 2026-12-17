/**
 * Portfolio projects array.
 * Add a new object here to automatically render a new case-study card.
 *
 * screenshot: Set to e.g. '/projects/authkit.webp' once you place optimized WebP/PNG
 * images inside public/projects/. When null, a domain-tailored browser-frame mockup renders.
 */
export const PROJECT_FILTERS = ['All', 'Full-stack', 'Backend', 'Frontend'];

export const projects = [
  {
    id: 'authkit',
    number: '01',
    title: 'AuthKit',
    category: 'Full-stack',
    type: 'Full-stack Authentication Platform',
    summary:
      'Solved fragmented auth boilerplate by shipping a multi-role authentication platform with verified onboarding and real-time admin controls.',
    features: [
      'Stateless JWT authentication with session management & protected middleware',
      'Automated email verification and secure password recovery flows',
      'Granular role-based access control (Admin / User) at API & UI layers',
      'Real-time admin dashboard for user auditing and verification metrics',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    liveUrl: 'https://auth-frontend-tau-ashen.vercel.app/login',
    codeUrl: null,
    screenshot: null, // PLACEHOLDER: Replace with '/projects/authkit.webp'
    mockupVariant: 'authkit',
    mockupUrl: 'auth-frontend-tau-ashen.vercel.app/login',
  },
  {
    id: 'studio-management',
    number: '02',
    title: 'Studio Management',
    category: 'Full-stack',
    type: 'Luxury Wedding & Event Cinema Platform',
    summary:
      'Built a full-stack management platform for a luxury wedding and event cinema studio with a responsive, cinematic UI and production APIs.',
    features: [
      'Tailored full-stack platform for a luxury wedding and event cinema studio',
      'Responsive, cinematic UI with cleanly separated frontend and backend modules',
      'RESTful APIs powering studio workflows, bookings, and client operations',
      'Production deployment with the frontend on Vercel and backend on Render',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'REST API'],
    liveUrl: 'https://studio-management-woad.vercel.app/',
    codeUrl: null,
    screenshot: null, // PLACEHOLDER: Replace with '/projects/studio-management.webp'
    mockupVariant: 'studio',
    mockupUrl: 'studio-management-woad.vercel.app',
  },
  {
    id: 'devtinder',
    number: '03',
    title: 'DevTinder',
    category: 'Backend',
    type: 'Professional Networking API',
    summary:
      'Engineered a high-integrity matchmaking REST API that handles developer discovery, auth, and stateful connection requests cleanly.',
    features: [
      'Secure user authentication & authorization using JWT and password hashing',
      'Complex Mongoose schemas for Connection Requests, Profiles, and Users',
      'RESTful endpoints for connection state transitions, profile editing, and logout',
      'Paginated discovery feed excluding existing connections and self-matches',
    ],
    stack: ['Node.js', 'Express', 'Mongoose', 'REST API', 'JWT'],
    liveUrl: null,
    codeUrl: 'https://github.com/sachin9525/devTinder',
    screenshot: null, // PLACEHOLDER: Replace with '/projects/devtinder.webp'
    mockupVariant: 'devtinder',
    mockupUrl: 'github.com/sachin9525/devTinder',
  },
  {
    id: 'product-store',
    number: '04',
    title: 'Product Store',
    category: 'Frontend',
    type: 'Responsive E-Commerce UI',
    summary:
      'Replaced static catalog pages with a mobile-first storefront featuring instant client-side filtering, cart state, and live stock tracking.',
    features: [
      'Multi-criteria dynamic filtering and sorting without page reloads',
      'Persistent interactive shopping cart with quantity and subtotal updates',
      'Real-time inventory simulation reacting to add-to-cart and checkout actions',
      'Mobile-first responsive grid tuned for touch targets and fast first paint',
    ],
    stack: ['JavaScript', 'HTML5', 'CSS3'],
    liveUrl: 'https://sachin9525.github.io/Project_01/',
    codeUrl: null,
    screenshot: null, // PLACEHOLDER: Replace with '/projects/product-store.webp'
    mockupVariant: 'store',
    mockupUrl: 'sachin9525.github.io/Project_01',
  },
    {
    id: 'real-estate',
    number: '05',
    title: 'Real Estate Platform', // Apne project ka exact title likhein
    category: 'Full-stack',        // Options: 'Full-stack' | 'Backend' | 'Frontend'
    type: 'Property Listing & Discovery App',
    summary:
      'Built a real estate platform enabling users to browse, filter, and inquire about properties with a responsive modern UI.',
    features: [
      'Property search & dynamic filtering by location, price, and category',
      'Detailed property view with gallery, amenities, and owner/agent contact',
      'Responsive mobile-first layout with clean state management',
      'Production deployment on Vercel',
    ],
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'], // Apna actual stack daalein
    liveUrl: 'https://real-estate-frontend-psi-six.vercel.app/',
    codeUrl: null, // GitHub repo URL ho toh string mein daal dein, warna null rakhein
    screenshot: '/projects/real-estate.webp', // Step 2 dekhein (ya null rakhein)
    mockupVariant: 'store', // Fallback mockup agar screenshot null ho
    mockupUrl: 'real-estate-frontend-psi-six.vercel.app',
  },
];
