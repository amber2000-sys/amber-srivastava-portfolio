export interface ExperienceItem {
  company: string
  shortName: string
  role: string
  location: string
  period: string
  current?: boolean
  blurb: string
  bullets: string[]
  stack: string[]
  relatedProjects?: string[]
}

export const experience: ExperienceItem[] = [
  {
    company: 'Transport Corporation of India Limited (TCI)',
    shortName: 'TCI',
    role: 'Software Developer',
    location: 'Gurugram, Haryana',
    period: 'Jul 2025 — Present',
    current: true,
    blurb:
      'Full-stack and mobile engineering on internal enterprise platforms — logistics operations, fleet tracking and AI-assisted MIS review used across six TCI business divisions.',
    bullets: [
      'Designed and shipped an end-to-end B2C waste-pickup operations platform — React admin SPA, Flask/MySQL APIs, OR-Tools route optimisation and a React Native driver app used in daily Delhi–Gurugram field operations.',
      'Implemented geofencing and the Google Maps stack (Maps SDK, Distance Matrix, Geolocation) for real-time vehicle tracking, route optimisation and driver activity monitoring — improving tracking accuracy by 30%.',
      'Built a customer-facing React Native app (Android + iOS) with OTP authentication, a recycling-impact engine and Redis-first live driver tracking on a single shared Flask backend.',
      'Delivered an AI MIS document platform (React 19 + TypeScript + Flask + Oracle + MongoDB) with hierarchy-aware access control, anchored in-document commenting and Google Gemini summarisation, chat and board-level multi-period analysis.',
      'Built a vendor authorization portal (Flask + React + PostgreSQL) for vendor verification, truck approval and parcel authorization, reducing manual processes by 40%.',
      'Hardened production paths: adaptive MySQL connection pooling for high concurrent driver traffic, Oracle BLOB migrations under live-DB constraints, reverse-proxy subpath deployment, and upload deduplication.',
      'Collaborated with cross-functional ops, fleet and vendor teams on scalable architecture; ran API testing and debugging with Postman plus real-device testing on Android and iOS.',
    ],
    stack: [
      'React 19',
      'TypeScript',
      'React Native',
      'Python Flask',
      'MySQL',
      'Oracle',
      'MongoDB',
      'PostgreSQL',
      'Redis',
      'OR-Tools',
      'scikit-learn',
      'Google Gemini',
      'Google Maps',
    ],
    relatedProjects: [
      'waste-pickup-operations-platform',
      'customer-impact-app',
      'driver-vehicle-app',
      'fleet-gps-microservice',
      'ai-mis-document-platform',
      'vendor-authorization-portal',
      'freight-mis-analyzer',
    ],
  },
  {
    company: 'Softfix Technology Private Limited',
    shortName: 'Softfix',
    role: 'Backend Developer Intern',
    location: 'Lucknow, Uttar Pradesh',
    period: 'Aug 2024 — Mar 2025',
    blurb:
      'Backend internship on scalable Node.js services — REST API design, authentication and role-based access, real-time features and file pipelines.',
    bullets: [
      'Developed and maintained RESTful APIs with Node.js and Express.js for scalable web applications.',
      'Implemented JWT-based authentication with role-based access control (Super Admin and Admin permission tiers).',
      'Built real-time features with Socket.IO and file-upload functionality using Multer middleware.',
      'Conducted structured API testing with Postman, sustaining 99% reliability against requirements.',
    ],
    stack: ['Node.js', 'Express.js', 'JWT', 'Socket.IO', 'Multer', 'MongoDB', 'REST'],
  },
]

export interface EducationItem {
  institution: string
  degree: string
  location: string
  period: string
}

export const education: EducationItem[] = [
  {
    institution: 'Dr. A.P.J. Abdul Kalam Technical University',
    degree: 'Master of Computer Application (MCA)',
    location: 'Uttar Pradesh, India',
    period: 'Sept 2021 — Jul 2023',
  },
  {
    institution: 'Lucknow University',
    degree: 'Bachelor of Vocation in Software Development',
    location: 'Lucknow, India',
    period: 'Aug 2018 — Jul 2021',
  },
]
