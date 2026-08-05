export const profile = {
  name: 'Amber Srivastava',
  initials: 'AS',
  role: 'Software Developer',
  headline: {
    line1: 'Full-Stack & Mobile',
    line2: 'Systems Engineer',
  },
  tagline:
    'I build production systems that move real trucks — route optimisation, live GPS and geofencing, cross-platform apps, and AI document pipelines used by enterprise leadership every day.',
  location: 'Gurugram, Haryana, India',
  email: 'ambersri2000@gmail.com',
  phone: '+91 79850 26756',
  availability: 'Open to Full-Stack / Mobile roles',
  links: {
    linkedin: 'https://linkedin.com/in/amber-srivastava-0bb178191',
    github: 'https://github.com/',
    portfolio: 'https://amber-srivastava-portfolio.vercel.app',
  },
  splineScene: 'https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode',
} as const

export const about = {
  eyebrow: 'About',
  title: 'Engineer for systems that cannot go down',
  paragraphs: [
    'I am a software developer at **Transport Corporation of India (TCI)**, one of India’s largest integrated logistics companies. My work is not demo-ware — the platforms I build allocate daily pickup routes, stream vehicle GPS into live ops dashboards, and put board-level MIS analysis in front of CM, RM, CEO and MD-level leadership across six business divisions.',
    'I work across the whole stack: **React 19 + TypeScript** front-ends, **React Native** apps shipped to Android and iOS, **Python Flask** and **Node.js/Express** APIs, and **MySQL / Oracle / MongoDB / PostgreSQL** data layers with **Redis** on the hot paths. When the problem needs algorithms, I reach for **Google OR-Tools** for vehicle routing and **scikit-learn** (DBSCAN / KMeans) for geographic clustering.',
    'What I actually enjoy is the unglamorous part — connection pooling that survives a thousand concurrent drivers, comment anchors that do not drift when a PDF re-renders, Redis-first tracking that does not thrash the database, and release builds that do not crash on a driver’s phone at 6am.',
  ],
  facts: [
    { label: 'Currently', value: 'Software Developer @ TCI' },
    { label: 'Based in', value: 'Gurugram, India' },
    { label: 'Focus', value: 'Full-stack · Mobile · Real-time systems' },
    { label: 'Education', value: 'MCA — Dr. A.P.J. Abdul Kalam Technical University' },
  ],
  pillars: [
    {
      icon: 'Boxes',
      title: 'Product-grade full stack',
      body: 'React + TypeScript admin SPAs with role-aware routing, backed by Flask/Node REST APIs and normalised relational schemas.',
    },
    {
      icon: 'Smartphone',
      title: 'Cross-platform mobile',
      body: 'React Native apps for drivers and customers — background geolocation, TTS, bilingual UX, photo proof-of-service, signed release builds.',
    },
    {
      icon: 'Radar',
      title: 'Real-time & geospatial',
      body: 'GPS ingest, geofence entry/exit detection, Distance Matrix ETA with caching, Redis idle alerts and pool-safe live tracking.',
    },
    {
      icon: 'BrainCircuit',
      title: 'Applied AI',
      body: 'Google Gemini pipelines for document summarisation, grounded Q&A and multi-period board analysis — with cost, latency and context controls.',
    },
  ],
} as const

export const stats = [
  { value: '7', suffix: '', label: 'Production systems delivered at TCI' },
  { value: '6', suffix: '', label: 'Enterprise divisions served' },
  { value: '3', suffix: '', label: 'Platforms: Web · Android · iOS' },
  { value: '30', suffix: '%', label: 'Tracking accuracy improvement' },
] as const

export const skillGroups = [
  {
    title: 'Languages',
    icon: 'Code2',
    items: ['JavaScript (ES2023)', 'TypeScript', 'Python', 'SQL', 'JSX / TSX'],
  },
  {
    title: 'Frontend',
    icon: 'LayoutDashboard',
    items: ['React 19', 'Vite', 'React Router', 'Tailwind CSS', 'Framer Motion', 'pdf.js', 'Leaflet'],
  },
  {
    title: 'Mobile',
    icon: 'Smartphone',
    items: [
      'React Native 0.80 / 0.82',
      'React Navigation',
      'Geolocation & background GPS',
      'react-native-maps',
      'Notifee',
      'i18next (EN/HI)',
      'TTS',
    ],
  },
  {
    title: 'Backend',
    icon: 'Server',
    items: ['Python Flask', 'Node.js', 'Express.js', 'REST API design', 'JWT & sessions', 'Socket.IO', 'APScheduler'],
  },
  {
    title: 'Data',
    icon: 'Database',
    items: ['MySQL (pooling)', 'Oracle (oracledb, BLOB)', 'MongoDB', 'PostgreSQL', 'Redis'],
  },
  {
    title: 'Algorithms & AI',
    icon: 'BrainCircuit',
    items: ['Google OR-Tools (VRP)', 'scikit-learn — DBSCAN / KMeans', 'Google Gemini 2.5 Flash', 'Prompt engineering'],
  },
  {
    title: 'Geospatial',
    icon: 'MapPin',
    items: ['Google Maps SDK', 'Distance Matrix', 'Geocoding', 'Geofencing', 'TomTom', 'Haversine / ETA modelling'],
  },
  {
    title: 'Document AI',
    icon: 'FileSearch',
    items: ['PyMuPDF', 'pdfplumber', 'mammoth', 'python-docx', 'openpyxl', 'SheetJS'],
  },
  {
    title: 'Practices & Tooling',
    icon: 'Wrench',
    items: [
      'RBAC & least privilege',
      'Connection pooling',
      'Caching & dedup',
      'Schema migrations',
      'Reverse-proxy deploys',
      'Postman',
      'Git',
      'Xcode / Android Studio',
    ],
  },
] as const

export const marqueeTech = [
  'React 19',
  'React Native',
  'TypeScript',
  'Python',
  'Flask',
  'Node.js',
  'Express',
  'MySQL',
  'Oracle',
  'MongoDB',
  'PostgreSQL',
  'Redis',
  'OR-Tools',
  'scikit-learn',
  'Google Gemini',
  'Google Maps',
  'Geofencing',
  'Socket.IO',
  'Tailwind CSS',
  'Vite',
  'JWT',
  'pdf.js',
] as const
