export const personalInfo = {
  name: "Hudebiya", 
  logoTitle: "DevPortfolio",
  tagline: "Crafting High-Impact",
  titles: [
    "Web & Mobile Apps",
    "Modern Full-Stack Platforms",
    "iOS & Android Experiences",
    "High-Performance UI/UX",
  ],
  bio: "Hi! I am a passionate Web & Mobile App Developer specializing in building fast, scalable web platforms and intuitive cross-platform mobile apps with modern 3D & interactive UI/UX.",
  email: "hudebiyabano@gmail.com",
  location: "Remote / Worldwide",
  availableForHire: true,
  statusText: "Available for New Projects & Freelance",
  
  heroCoreTech: [
    "React",
    "Next.js",
    "Tailwind CSS",
    "GSAP",
    "TypeScript",
  ],
};

export const statsData = [
  { value: "25+", label: "Delivered Projects" },
  { value: "15+", label: "Happy Clients" },
  { value: "3+", label: "Years Experience" },
];

export const aboutData = {
  title: "Engineered for Speed & Scale",
  subtitle: "A seamless blend of reactive frontend architecture, native mobile performance, and modern 3D design standards.",
  mainHeading: "Web & Mobile Cross-Disciplinary Mastery",
  mainDesc: "With deep practical knowledge across modern web frameworks and mobile app development, I build web solutions that load in milliseconds and cross-platform apps that feel 100% native in your palm.",
  pills: [
    "Single Page Apps (SPA)",
    "REST & GraphQL APIs",
    "Tailwind & Modern CSS",
  ],
  cards: [
    {
      title: "Clean Architecture",
      desc: "Maintainable, modular codebases with scalable state management, clear documentation, and reusable component libraries.",
    },
    {
      title: "App Store Ready",
      desc: "From fluid 60fps animations to offline data persistence, biometrics, push notifications, and App Store guidelines.",
    },
    {
      title: "High Performance",
      desc: "SEO optimization, high Google Lighthouse scores, fast first-contentful paint, and modern reactive UX.",
    },
  ],
};

export const skillsData = [
  {
    title: "Web Development",
    badge: "Frontend & Web",
    badgeBg: "bg-[color-mix(in_srgb,var(--primary)_10%,transparent)] text-[var(--primary)] border-[color-mix(in_srgb,var(--primary)_20%,transparent)]",
    skills: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript / JavaScript", level: 92 },
      { name: "Tailwind CSS / Modern CSS", level: 98 },
      { name: "GSAP & Web Animations", level: 88 },
    ],
  },
  {
    title: "Mobile App Development",
    badge: "iOS & Android",
    badgeBg: "bg-[color-mix(in_srgb,var(--accent-cyan)_10%,transparent)] text-[var(--accent-cyan)] border-[color-mix(in_srgb,var(--accent-cyan)_20%,transparent)]",
    skills: [
      { name: "React Native / Expo", level: 92 },
      { name: "Flutter / Dart", level: 85 },
      { name: "Mobile Gestures & UI/UX", level: 90 },
      { name: "State Management (Redux/Zustand)", level: 92 },
    ],
  },
  {
    title: "Backend & Cloud",
    badge: "Architecture",
    badgeBg: "bg-[color-mix(in_srgb,var(--accent-emerald)_10%,transparent)] text-[var(--accent-emerald)] border-[color-mix(in_srgb,var(--accent-emerald)_20%,transparent)]",
    skills: [
      { name: "Node.js / Express", level: 88 },
      { name: "Firebase / Supabase", level: 90 },
      { name: "PostgreSQL / MongoDB", level: 85 },
      { name: "Git / CI-CD / REST APIs", level: 94 },
    ],
  },
];

export const servicesData = [
  {
    num: "01",
    title: "Full-Stack Web Development",
    desc: "High-performance websites, SaaS dashboards, and modern interactive web applications built with React, Next.js, and modern APIs.",
    points: [
      "Responsive layout across all devices",
      "SEO & Core Web Vitals optimization",
      "3D & GSAP smooth micro-interactions",
    ],
  },
  {
    num: "02",
    title: "Cross-Platform Mobile Apps",
    desc: "Native iOS & Android mobile apps built with React Native and Flutter, ensuring a unified performant codebase and delightful user flows.",
    points: [
      "Fluid 60 FPS gestures & screen transitions",
      "Offline caching and push notifications",
      "App Store & Google Play deployment readiness",
    ],
  },
  {
    num: "03",
    title: "UI/UX & Interactive Design",
    desc: "Translating Figma prototypes into pixel-perfect, interactive code with modern glassmorphism, responsive bento grids, and 3D depth.",
    points: [
      "Pixel-perfect Figma to code translation",
      "Reusable Tailwind design system & components",
      "Accessible, modern web design standards",
    ],
  },
];

export const projectsData = [
  {
    id: 1,
    category: "web", // 'web' ya 'app'
    title: "Ecommerce Website",
    desc: "A responsive e-commerce storefront built with React and Tailwind CSS. Products are fetched from an API, with a home page, product detail pages and a fully working shopping cart.",
    tags: ["React Native", "JavaScript", "Tailwind CSS", "MongoDB"],
    liveUrl: "https://e-commerce-backend-murex-seven.vercel.app",
    githubUrl: "https://github.com/Hudebiya/ECommerce-Backend.git",
    badgeText: "Web Application",
  },
  {
    id: 2,
    category: "app", // 'web' ya 'app'
    title: "Redux- Api Project",
    desc: "A media search app built with React and Redux Toolkit that lets users search photos, GIFs and videos from the Unsplash, Giphy and Pixabay APIs.Results are displayed in clean, responsive cards.",
    tags: ["React Native", "Giphy", "Unsplash", "Redux Toolkit", "PIxabay"],
    liveUrl: "https://redux-api-project-kappa.vercel.app",
    githubUrl: "https://github.com/Hudebiya/ReduxApi-Project.git",
    badgeText: "Mobile Application",
  },
  {
    id: 3,
    category: "Web Page",
    title: "Modern Musician Website",
    desc: "A pixel-accurate replica website built with React and Tailwind CSS. Fully responsive, with reusable components and a clean, modern layout.",
    tags: ["React", "Tailwind CSS", "Vite" ],
    liveUrl: "https://modern-musician-website-react.vercel.app",
    githubUrl: "https://github.com/Hudebiya/ModernMusicianWebsite-React.git",
    badgeText: "UI Clone",
  },
  {
    id: 4,
    category: "App",
    title: "Blog App-Supabase",
    desc: "Secure multi-chain cryptocurrency mobile wallet for iOS & Android featuring biometric login, instant token swaps, and real-time candles.",
    tags: ["JavaScript", "Supabase", "Bootstrap CSS"],
    liveUrl: "https://blog-page-supabase.netlify.app",
    githubUrl: "https://github.com/Hudebiya/Blog-page-Supabase.git",
    badgeText: "Mobile Application",
  },
  {
    id: 5,
    category: "Web Page",
    title: "Wedding Card",
    desc: "A responsive digital wedding invitation built with React, Tailwind CSS and CSS Animations, featuring a cinematic video intro, animations and a dark mode toggle.",
    tags: ["React", "Tailwind CSS", "Vite", "Animation" ],
    liveUrl: "https://digitalcard-react.vercel.app",
    githubUrl: "https://github.com/Hudebiya/DigitalCard-React.git",
    badgeText: "Frontend",
  },
  {
    id: 6,
    category: "App",
    title: "Portal",
    desc: "A MERN services platform with Customer, Provider and Admin roles, covering provider verification, a booking lifecycle with tracking numbers, and real-time updates via Socket.IO.",
    tags: ["React", "Tailwind CSS", "Vite", "Animation" , "Socket.io"],
    liveUrl: "https://hackathon-dec-frontend.vercel.app",
    githubUrl: "https://github.com/Hudebiya/Hackathon-Dec-2026-.git",
    badgeText: "Portal",
  },
];

export const socialLinks = {
  github: "https://github.com",
  linkedin: "https://linkedin.com",
};