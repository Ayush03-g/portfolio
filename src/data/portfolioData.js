export const PROFILE = {
  name: 'Ayush Garg',
  monogram: 'AG',
  role: 'Full-Stack & Backend Developer',
  tagline: 'MCA Candidate · MERN Stack · REST APIs · C/C++ & DSA',
  location: 'Indore, Madhya Pradesh',
  hometown: 'Gwalior, MP',
  phone: '+91 6265064882',
  email: 'ayush.garg.399167@gmail.com',
  linkedin: 'https://linkedin.com/in/ayush03-g',
  linkedinHandle: 'linkedin.com/in/ayush03-g',
  github: 'https://github.com/Ayush03-g',
  githubHandle: 'github.com/Ayush03-g',
  availability: 'Open to Backend & Full-Stack Roles',
  heroSummary:
    'MCA student crafting MERN applications, RESTful APIs, and RBAC-secured backends—backed by C/C++ problem-solving and DSA.',
  summary:
    'MCA student skilled in C, C++, JavaScript, Data Structures & Algorithms, and MERN stack development, with hands-on experience building full-stack web applications. Strong focus on backend development, REST API design, authentication and authorization, with a problem-solving mindset and a drive to build scalable, reliable solutions.',
  highlights: [
    { label: 'Core Focus', value: 'Backend & REST APIs' },
    { label: 'Primary Stack', value: 'MERN · MongoDB Atlas' },
    { label: 'Internship', value: 'CodTech IT (8 Weeks)' },
    { label: 'Education', value: 'MCA @ Medicaps (’27)' },
  ],
};

export const API_ENDPOINTS = [
  {
    id: 'profile',
    method: 'GET',
    path: '/api/v1/ayush/profile',
    status: '200 OK',
    latency: '14ms',
    payload: {
      name: 'Ayush Garg',
      degree: 'MCA · Medicaps University, Indore',
      focus: ['Backend', 'REST APIs', 'Auth & RBAC', 'DSA'],
      stack: ['Node.js', 'Express.js', 'MongoDB', 'React', 'C++'],
      status: 'Building scalable web systems',
    },
  },
  {
    id: 'projects',
    method: 'GET',
    path: '/api/v1/ayush/projects',
    status: '200 OK',
    latency: '19ms',
    payload: {
      count: 2,
      featured: [
        {
          name: 'Uniswap – Campus Marketplace',
          date: 'Jul. 2026',
          liveUrl: 'https://uniswap-psi-six.vercel.app/',
          stack: ['MERN', 'MongoDB Atlas', 'Cloudinary'],
          highlights: ['RBAC & Protected Routes', 'Real-time Notifications', 'Admin Panel'],
        },
        {
          name: 'QR Dine – Ordering System',
          date: 'Aug. 2025',
          stack: ['MERN', 'MongoDB Atlas'],
          highlights: ['Multi-Restaurant Backend', 'Isolated Data Models', 'Contactless QR Menu'],
        },
      ],
    },
  },
  {
    id: 'experience',
    method: 'GET',
    path: '/api/v1/ayush/experience',
    status: '200 OK',
    latency: '11ms',
    payload: {
      company: 'CodTech IT Solutions Pvt. Ltd.',
      role: 'Full Stack Web Development Intern',
      duration: 'Feb. 2026 – Apr. 2026 (8 Weeks)',
      responsibilities: [
        'Server-side logic & RESTful APIs with Node.js + Express.js',
        'MongoDB schema design & backend route integration',
        'Git/GitHub version control & team code reviews',
      ],
    },
  },
  {
    id: 'off-duty',
    method: 'GET',
    path: '/api/v1/ayush/beyond-code',
    status: '200 OK',
    latency: '9ms',
    payload: {
      photography: {
        club: 'IFPC – Photography Club',
        campus: 'Medicaps University, Indore',
        since: 'Aug. 2025 – Present',
        focus: 'Event photography & media coverage for college fests',
      },
      sports: {
        achievement: 'MLA Cup Volleyball Championship',
        role: 'Constituency Representative',
        traits: ['Teamwork', 'Discipline', 'Leadership', 'Competitive Spirit'],
      },
    },
  },
];

export const EXPERIENCE = [
  {
    company: 'CodTech IT Solutions Pvt. Ltd.',
    role: 'Full Stack Web Development Intern',
    period: 'Feb. 2026 – Apr. 2026',
    duration: '8-Week Internship',
    type: 'Backend-Focused Full Stack',
    bullets: [
      'Worked on real-world full-stack projects over an 8-week internship, with primary focus on building server-side logic and RESTful APIs using Node.js and Express.js.',
      'Designed MongoDB schemas and integrated them with backend routes to support efficient data storage, retrieval, and updates.',
      'Collaborated with team members using Git and GitHub, following industry development practices such as version control and code reviews.',
    ],
    tags: ['Node.js', 'Express.js', 'RESTful APIs', 'MongoDB', 'Git & GitHub', 'Code Reviews'],
  },
];

export const PROJECTS = [
  {
    id: 'uniswap',
    index: '01',
    title: 'Uniswap – Campus Marketplace Platform',
    subtitle: 'Secure University Buy & Sell Ecosystem',
    date: 'Jul. 2026',
    liveUrl: 'https://uniswap-psi-six.vercel.app/',
    stack: ['MongoDB Atlas', 'Express.js', 'React.js', 'Node.js', 'Cloudinary'],
    summary:
      'A full-stack campus marketplace enabling university students to securely list, browse, and purchase items within their campus community—complete with role-based access control, media pipelines, and an admin panel.',
    bullets: [
      'Built a full-stack campus marketplace enabling students to securely list, browse, and purchase items within their university community.',
      'Developed the backend with Node.js and Express.js, designing RESTful APIs for users, listings, and transactions with modular routes, controllers, and middleware.',
      'Implemented secure authentication and authorization with protected routes and role-based access control separating user and admin privileges.',
      'Integrated Cloudinary for server-side image uploads and built real-time buyer-seller notifications.',
      'Designed MongoDB Atlas data models for scalable listings and user management, and built an admin panel.',
    ],
    architecture: [
      {
        id: 'client',
        stage: '01 · Client & Admin UI',
        title: 'React Marketplace & Admin Panel',
        detail:
          'Separate student marketplace flows (listing, browsing, purchasing) and admin moderation controls routed to protected endpoints.',
        tech: 'React.js',
      },
      {
        id: 'auth',
        stage: '02 · Security Layer',
        title: 'Auth & Role-Based Access Control',
        detail:
          'Custom Express middleware guards protected routes and enforces distinct user vs. admin privileges across listings and transactions.',
        tech: 'Middleware · RBAC',
      },
      {
        id: 'api',
        stage: '03 · Modular API',
        title: 'Routes & Controllers',
        detail:
          'Clean separation of concerns with modular routes and controllers handling users, marketplace listings, and purchase transactions.',
        tech: 'Node.js · Express.js',
      },
      {
        id: 'storage',
        stage: '04 · Cloud Data & Media',
        title: 'MongoDB Atlas + Cloudinary',
        detail:
          'Server-side image upload pipeline via Cloudinary paired with scalable MongoDB Atlas schemas for listings, users, and real-time buyer-seller notifications.',
        tech: 'MongoDB Atlas · Cloudinary',
      },
    ],
  },
  {
    id: 'qrdine',
    index: '02',
    title: 'QR Dine – QR-Based Restaurant Ordering System',
    subtitle: 'Multi-Restaurant Contactless Menu & Order Engine',
    date: 'Aug. 2025',
    stack: ['MongoDB Atlas', 'Express.js', 'React.js', 'Node.js'],
    summary:
      'A QR-based digital menu and contactless ordering platform allowing multiple restaurants to replace physical menus while managing isolated menus and live order queues on a shared scalable backend.',
    bullets: [
      'Built a QR-based digital menu system that lets restaurants replace physical menus with a contactless ordering experience.',
      'Developed REST APIs using Express.js to serve menu data and handle orders from MongoDB Atlas.',
      'Architected a scalable multi-restaurant backend with separate data models, so each restaurant manages its own menu and orders.',
    ],
    architecture: [
      {
        id: 'qr',
        stage: '01 · Table Scan',
        title: 'Contactless QR Entry',
        detail:
          'Diners scan a table QR code to load the restaurant-specific digital menu instantly without physical menu cards.',
        tech: 'React.js · QR Flow',
      },
      {
        id: 'router',
        stage: '02 · API Gateway',
        title: 'Express.js Menu & Order APIs',
        detail:
          'REST endpoints serve live menu items and process incoming customer orders with clean request validation.',
        tech: 'Node.js · Express.js',
      },
      {
        id: 'tenant',
        stage: '03 · Multi-Tenant Models',
        title: 'Isolated Restaurant Data Models',
        detail:
          'Dedicated MongoDB Atlas data models keep each restaurant’s menu catalog and order stream cleanly separated and scalable.',
        tech: 'MongoDB Atlas',
      },
    ],
  },
];

export const SKILL_GROUPS = [
  {
    id: 'languages',
    title: 'Programming Languages',
    accent: 'emerald',
    items: [
      { name: 'C', linkedTo: ['DSA & Systems'] },
      { name: 'C++', linkedTo: ['DSA & Problem Solving'] },
      { name: 'JavaScript', linkedTo: ['CodTech IT', 'Uniswap', 'QR Dine'] },
      { name: 'Python', linkedTo: ['Scripting & Logic'] },
      { name: 'HTML / CSS', linkedTo: ['React UI', 'Responsive Design'] },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Frameworks',
    accent: 'emerald',
    items: [
      { name: 'Node.js', linkedTo: ['CodTech IT', 'Uniswap', 'QR Dine'] },
      { name: 'Express.js', linkedTo: ['CodTech IT', 'Uniswap', 'QR Dine'] },
      { name: 'React.js', linkedTo: ['Uniswap', 'QR Dine'] },
      { name: 'REST APIs', linkedTo: ['CodTech IT', 'Uniswap', 'QR Dine'] },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Cloud',
    accent: 'amber',
    items: [
      { name: 'Git', linkedTo: ['CodTech IT', 'Version Control'] },
      { name: 'GitHub', linkedTo: ['CodTech IT', 'Code Reviews'] },
      { name: 'VS Code', linkedTo: ['Daily Workflow'] },
      { name: 'Cloudinary', linkedTo: ['Uniswap Image Pipeline'] },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    accent: 'amber',
    items: [
      { name: 'MongoDB', linkedTo: ['CodTech IT', 'Schema Design'] },
      { name: 'MongoDB Atlas', linkedTo: ['Uniswap', 'QR Dine'] },
    ],
  },
  {
    id: 'concepts',
    title: 'Core Concepts',
    accent: 'neutral',
    items: [
      { name: 'Data Structures & Algorithms', linkedTo: ['C / C++', 'Problem Solving'] },
      { name: 'Authentication & Authorization', linkedTo: ['Uniswap RBAC'] },
      { name: 'API Design', linkedTo: ['CodTech IT', 'Uniswap', 'QR Dine'] },
      { name: 'Database Modeling', linkedTo: ['Uniswap', 'QR Dine', 'CodTech IT'] },
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Medicaps University, Indore, Madhya Pradesh',
    period: 'Sep. 2025 – Jun. 2027',
    score: 'CGPA: 7.04',
    current: true,
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Jiwaji University, Gwalior, Madhya Pradesh',
    period: 'Sep. 2022 – Mar. 2025',
    score: 'CGPA: 7.18',
    current: false,
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Full Stack Web Development',
    issuer: 'Apna College',
    year: '2025',
  },
  {
    title: 'Analytical Thinking & Logical Reasoning',
    issuer: 'Board Infinity',
    year: '2026',
  },
];

export const BEYOND_CODE = {
  photography: {
    title: 'IFPC – Photography Club',
    role: 'Member · Event Photography & Media Coverage',
    org: 'Medicaps University, Indore',
    period: 'Aug. 2025 – Present',
    description:
      'Contributed to event photography and media coverage for college fests, collaborating with team members to manage visual content.',
    exif: ['35mm // FEST COVERAGE', 'IFPC · INDORE', 'VISUAL STORYTELLING'],
  },
  sports: {
    title: 'MLA Cup Volleyball Championship',
    role: 'Constituency Representative',
    org: 'Regional Tournament',
    period: 'Achievement',
    description:
      'Represented my constituency in the MLA Cup Volleyball Championship, demonstrating strong teamwork, discipline, leadership, and competitive spirit.',
    traits: ['Teamwork', 'Discipline', 'Leadership', 'Competitive Spirit'],
  },
};
