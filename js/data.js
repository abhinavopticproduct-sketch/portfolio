// Verified data extracted from Abhinav Bhattarai's repositories, certificates, and portfolio assets.

export const PROFILE = {
  name: "Abhinav Bhattarai",
  role: "Full Stack Developer & Designer",
  location: "Kathmandu, Nepal",
  email: "abhinavbhattarai16@gmail.com",
  githubHandle: "abhinavopticproduct-sketch",
  githubUrl: "https://github.com/abhinavopticproduct-sketch",
};

export const SKILL_GROUPS = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    note: "Component architecture, responsive layouts, and motion-driven web interfaces.",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "GSAP & ScrollTrigger",
      "Framer Motion",
      "Three.js",
      "Vite",
    ],
  },
  {
    id: "backend",
    title: "Backend & Real-Time",
    note: "REST APIs, session/JWT authentication, role-based access, and WebSocket sync.",
    items: [
      "Node.js",
      "Express.js",
      "PHP 8+",
      "Socket.io",
      "NextAuth",
      "JWT & bcrypt",
      "REST APIs",
    ],
  },
  {
    id: "databases",
    title: "Databases & Data",
    note: "Relational schema design, ORM workflows, and cloud PostgreSQL persistence.",
    items: [
      "PostgreSQL (Neon)",
      "Prisma ORM",
      "MySQL",
      "SQLite",
    ],
  },
  {
    id: "mobile",
    title: "Mobile-First & Interactive Web",
    note: "Touch-friendly layouts, HTML5 Canvas experiences, and cross-viewport engineering.",
    items: [
      "Mobile-First UI",
      "Responsive Design (375px–4K)",
      "HTML5 Canvas API",
      "Web Audio API",
      "SVG Kinematics",
    ],
  },
  {
    id: "tools",
    title: "Ecosystem & Tools",
    note: "State management, data visualization, mapping, and modern deployment pipelines.",
    items: [
      "Git & GitHub",
      "Vercel",
      "Zustand",
      "TanStack Query",
      "Leaflet",
      "Recharts",
      "Lenis",
      "XAMPP / Apache",
      "AI Prompt Engineering",
      "AI-Assisted Prototyping",
      "Microsoft Word, Excel & PowerPoint",
      "Microsoft Outlook",
    ],
  },
  {
    id: "design",
    title: "Design & Technical SEO",
    note: "Visual identity, publication layout, and search-engine optimization backed by certifications.",
    items: [
      "Figma",
      "Canva (Certified)",
      "Adobe Photoshop CC",
      "Adobe Illustrator CC",
      "Adobe InDesign CC",
      "Video Editing",
      "Technical SEO (HubSpot Certified)",
      "Digital Marketing",
      "Social Media Marketing",
      "Online Marketing Strategy",
    ],
  },
];

export const FEATURED_PROJECTS = [
  {
    id: "tripcentral",
    title: "TripCentral — Travel Workspace",
    category: "fullstack",
    categoryLabel: "Full-Stack SaaS",
    badge: "Real App Screenshot",
    image: "assets/images/project-tripcentral.jpg",
    webp: "assets/images/project-tripcentral.webp",
    imageAlt: "TripCentral mobile create-trip interface showing budget and base currency inputs",
    summary:
      "A full-stack travel management workspace for organizing multi-trip itineraries, tracking expenses with base-currency conversion, monitoring budgets, and plotting interactive map markers.",
    stack: ["Next.js", "TypeScript", "NextAuth", "Prisma", "PostgreSQL", "Tailwind CSS", "Leaflet", "Recharts"],
    githubUrl: "https://github.com/abhinavopticproduct-sketch/TripCentral",
    liveUrl: "https://abhinavopticproduct-sketch.github.io/TripCentral/",
    challenge:
      "Coordinating trip budgets, multi-currency expenses, packing checklists, weather context, and location notes across scattered tools makes trip planning fragmented.",
    solution:
      "Built a protected Next.js App Router workspace backed by Prisma and PostgreSQL with NextAuth credentials, integrating Leaflet maps, Recharts analytics, weather data, and currency conversion.",
    features: [
      "User authentication & protected per-user trip dashboards",
      "Multi-trip CRUD with itinerary & packing progress tracking",
      "Expense tracking with base-currency conversion & budget alerts",
      "Interactive Leaflet map markers with notes & weather integration",
    ],
  },
  {
    id: "together",
    title: "Together — Multiplayer Drawing Game",
    category: "interactive",
    categoryLabel: "Real-Time WebSocket Game",
    badge: "Real App Screenshot",
    image: "assets/images/project-together.jpg",
    webp: "assets/images/project-together.webp",
    imageAlt: "Together multiplayer drawing room RT8FTQ3H showing live canvas, timer, word prompt, and chat",
    summary:
      "A Skribbl.io-style real-time multiplayer drawing and guessing game where 2–8 players create or join rooms, draw live on synchronized canvases, and compete via real-time chat.",
    stack: ["React 18", "Vite", "Zustand", "Tailwind CSS", "HTML5 Canvas", "Node.js", "Express", "Socket.io"],
    githubUrl: "https://github.com/abhinavopticproduct-sketch/Together",
    liveUrl: "https://together-gold.vercel.app",
    challenge:
      "Synchronizing smooth stroke paths, round timers, turn rotation, and live guess validation across multiple connected players without canvas jitter or state drift.",
    solution:
      "Architected a Socket.io event protocol paired with an Express room manager and Zustand client state, streaming HTML5 Canvas strokes and live room chat in real time.",
    features: [
      "Room creation and joining via unique room codes (2–8 players)",
      "Low-latency real-time HTML5 Canvas stroke synchronization",
      "Turn-based word selection, countdown timers, and score bonuses",
      "Live guessing chat that validates answers and updates leaderboards",
    ],
  },
  {
    id: "digital-blog",
    title: "Digital Growth — PHP Blog CMS",
    category: "php",
    categoryLabel: "PHP & MySQL CMS",
    badge: "Real App Screenshot",
    image: "assets/images/project-digital-blog.jpg",
    webp: "assets/images/project-digital-blog.webp",
    imageAlt: "Digital Growth blog homepage showcasing SEO, Social Media Marketing, and Web Development articles",
    summary:
      "A custom PHP & MySQL content publishing platform focused on SEO, content marketing, and web development articles, complete with search, category filtering, dark UI, and an admin panel.",
    stack: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
    githubUrl: "https://github.com/abhinavopticproduct-sketch/Digital_Blog",
    liveUrl: null,
    liveNote: "PHP / Local Server",
    challenge:
      "Designing a lightweight, clean editorial CMS without heavy third-party frameworks while supporting readable SEO-friendly post slugs, search, and admin management.",
    solution:
      "Implemented modular PHP templates backed by MySQL with slug-based article routing, dark theme styling, instant search bar, and dedicated admin controls.",
    features: [
      "Slug-based dynamic article pages and category tagging",
      "Built-in search bar and dark-mode editorial interface",
      "Admin portal for publishing and organizing blog posts",
      "Structured semantic markup tuned for SEO readability",
    ],
  },
];

export const ARCHIVE_PROJECTS = [
  {
    id: "iems",
    title: "IEMS — Smart Exam & Anti-Cheating System",
    category: "fullstack",
    categoryLabel: "Full-Stack Security",
    summary:
      "Secure online examination platform featuring timed sessions with resume support, Fisher-Yates question randomization, auto-grading, and tab-switch anti-cheating telemetry.",
    stack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "Neon PostgreSQL", "JWT"],
    githubUrl: "https://github.com/abhinavopticproduct-sketch/IEMS",
    liveUrl: "https://iems-one.vercel.app",
    challenge:
      "Online assessments require deterministic timing, fair question ordering, and visibility into suspicious tab-switching behavior without brittle browser extensions.",
    solution:
      "Built a full-stack React + Express + Neon PostgreSQL system with JWT/bcrypt auth, server-backed session recovery, Fisher-Yates shuffling, and activity logging.",
    features: [
      "Admin exam builder, MCQ management, and analytics dashboard",
      "Timed student sessions with resume support and auto-submit",
      "Tab-switch, outside-tab duration, and IP/session suspicious activity logs",
      "Automated grading and candidate ranking tables",
    ],
  },
  {
    id: "guitarpath",
    title: "GuitarPath — AI Guitar Learning Platform",
    category: "interactive",
    categoryLabel: "EdTech & Audio",
    summary:
      "Interactive guitar learning platform combining 16 structured beginner lessons, real-time microphone pitch/audio analysis, built-in tuner & metronome, and teacher dashboards.",
    stack: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "TanStack Query", "Zustand", "Recharts"],
    githubUrl: "https://github.com/abhinavopticproduct-sketch/GUITARPATH",
    liveUrl: "https://guitarpath-bay.vercel.app",
    challenge:
      "Self-taught guitar learners struggle to get immediate feedback on timing and pitch while teachers need visibility into student practice consistency.",
    solution:
      "Combined structured lesson paths with Web Audio microphone feedback, built-in tuner/metronome utilities, Recharts progress analytics, and role-based teacher/admin views.",
    features: [
      "16 structured beginner lessons from fundamentals to full songs",
      "Real-time microphone analysis with practice scoring",
      "Integrated guitar tuner, metronome, and Recharts progress charts",
      "Student, teacher, and admin role workflows",
    ],
  },
  {
    id: "the-unchosen",
    title: "THE UNCHOSEN — Interactive Storytelling Game",
    category: "interactive",
    categoryLabel: "Creative Web Art",
    summary:
      "An emotional 2D side-scrolling interactive story over a continuous 18,000px world matrix, driven by a pure-math SVG kinematics engine and procedural Web Audio soundscape.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Lenis", "Web Audio API", "SVG Kinematics"],
    githubUrl: "https://github.com/abhinavopticproduct-sketch/THE-UNCHOSEN",
    liveUrl: "https://the-unchosen.vercel.app",
    challenge:
      "Delivering expressive 60fps character animation and synchronized atmospheric audio purely on scroll without loading heavy sprite sheets or audio files.",
    solution:
      "Engineered a single 60fps requestAnimationFrame loop driving a 14-pose hierarchical SVG rig and zero-asset procedural Web Audio synthesizer.",
    features: [
      "Continuous 18,000px horizontal world mapped to vertical scroll",
      "14 interpolated character poses with procedural stride kinematics",
      "Zero-asset synthesized Web Audio API ambient soundscape",
      "Monochrome indie art direction with parallax depth layers",
    ],
  },
  {
    id: "cricket-academy",
    title: "Cricket Academy Management System",
    category: "php",
    categoryLabel: "PHP & MySQL",
    summary:
      "Modular PHP 8+ platform for cricket academies with separate dashboards for admins, coaches, and students, attendance tracking, and rule-based training recommendations.",
    stack: ["PHP 8+", "MySQL", "HTML5", "CSS3", "Session Auth"],
    githubUrl: "https://github.com/abhinavopticproduct-sketch/cricket_academy",
    liveUrl: null,
    liveNote: "PHP / Local Server",
    challenge:
      "Managing attendance, player profiles, and coaching feedback across academy roles using spreadsheets creates friction for coaches and students.",
    solution:
      "Structured a modular PHP 8+ and MySQL web app with hashed authentication and tailored dashboards for admins, coaches, and players.",
    features: [
      "Role-based authentication for admins, coaches, and students",
      "Coach attendance logging and player feedback workflows",
      "Rule-based training recommendations & role prediction",
      "Auto-initialized MySQL schema for fast local setup",
    ],
  },
  {
    id: "cricket-scoreboard",
    title: "Cricket Scoreboard Platform",
    category: "interactive",
    categoryLabel: "React Broadcast UI",
    summary:
      "Mobile-first broadcast-style cricket scoreboard simulator with live strike rotation, run-rate calculations, bowler switching, and target-chasing logic.",
    stack: ["React", "Vite", "JavaScript", "CSS3"],
    githubUrl: "https://github.com/abhinavopticproduct-sketch/cricket-scoreboard-app",
    liveUrl: "https://abhinavopticproduct-sketch.github.io/cricket-scoreboard-app/",
    challenge:
      "Accurately modeling cricket scoring rules—strike rotation on odd runs and over ends, run rates, and chase targets—in a compact mobile broadcast UI.",
    solution:
      "Implemented a deterministic React simulation loop updating scores, wickets, and commentary events every 3 seconds inside a responsive dark broadcast layout.",
    features: [
      "Real-time 3-second match simulation engine",
      "Automated strike rotation & over-end bowler switching",
      "Live run-rate calculation and target-chase tracking",
      "Responsive mobile-first broadcast dark interface",
    ],
  },
];

export const TIMELINE_ITEMS = [
  {
    period: "Aug 2025 — Dec 2025",
    role: "Software & Web Development Intern",
    organization: "Walkers Hive Pvt. Ltd. · Budhanilkantha, Kathmandu",
    summary:
      "Completed an on-site/collaborative internship from 24 August 2025 to 10 December 2025. Applied technical fundamentals to real team deliverables, met production deadlines, and earned both a Certificate of Completion and a Mentor's Recommendation Letter from CTO Suman Dhital.",
  },
  {
    period: "2021 — 2026",
    role: "Bachelor of Computer Applications (BCA) Graduate",
    organization: "Tribhuvan University · Nepal",
    summary:
      "Completed a bachelor's degree in computer applications, building a foundation in software engineering, data structures, relational databases, web technologies, and application design alongside practical full-stack projects.",
  },
  {
    period: "Nov 2026",
    role: "Mastering AI with Effective Prompt Engineering",
    organization: "National Academy of Vocational Training (NAVT)",
    summary:
      "Completed professional training in effective prompt engineering, supporting AI-assisted development, rapid prototyping, and content workflows with output verification.",
  },
  {
    period: "Dec 2025 — Jan 2027",
    role: "SEO Certified",
    organization: "HubSpot Academy · Credential 17aee683bfc943d9a9bf72610bebeda5",
    summary:
      "Certified in search engine optimization fundamentals, technical site structure, on-page performance, and search-friendly web architecture.",
  },
  {
    period: "Jun 2025 — Sep 2025",
    role: "Microsoft Office Package & Advance Graphic Design",
    organization: "Good Hands Nepal · Boudha-6, Kathmandu (Cert No. 31CBA-004)",
    summary:
      "Completed intensive visual design training covering Adobe Photoshop CC, Adobe Illustrator CC, Adobe InDesign CC, and office productivity suites.",
  },
  {
    period: "Jul 2025",
    role: "Canva for Work Certification",
    organization: "Canva Design School · Credential ID 91bd47",
    summary:
      "Certified in brand-consistent visual communication, layout systems, and rapid digital asset production.",
  },
  {
    period: "Apr 2025",
    role: "Professional Digital Marketing Course",
    organization: "Sak Digital University (SAKDU) · ID PDMC40-081296 jmg",
    summary:
      "Completed one-month intensive program in digital marketing strategy, content distribution, and campaign fundamentals.",
  },
];

export const CERTIFICATES = [
  {
    id: "walkers-cert",
    title: "Internship Certificate of Completion",
    issuer: "Walkers Hive Pvt. Ltd. · Aug–Dec 2025 (Signed by CTO Suman Dhital)",
    image: "assets/images/internship-certificate.jpg",
    webp: "assets/images/internship-certificate.webp",
  },
  {
    id: "walkers-rec",
    title: "CTO Mentor Recommendation Letter",
    issuer: "Walkers Hive Pvt. Ltd. · Issued Dec 22, 2025",
    image: "assets/images/internship-recommendation.jpg",
    webp: "assets/images/internship-recommendation.webp",
  },
  {
    id: "hubspot-seo",
    title: "SEO Certified",
    issuer: "HubSpot Academy · Valid Dec 2025 – Jan 2027",
    image: "assets/images/certificate2.png.png",
    webp: "assets/images/hubspot-seo-certificate.webp",
  },
  {
    id: "good-hands",
    title: "Advance Graphic Design & Office Package",
    issuer: "Good Hands Nepal · Jun–Sep 2025 (Illustrator, Photoshop, InDesign)",
    image: "assets/images/good-hands-certificate.jpg",
    webp: "assets/images/good-hands-certificate.webp",
  },
  {
    id: "canva-work",
    title: "Canva for Work",
    issuer: "Canva Design School · Jul 11, 2025 (ID: 91bd47)",
    image: "assets/images/canva certificate.jpeg",
    webp: "assets/images/canva-certificate.webp",
  },
  {
    id: "sakdu-dm",
    title: "Professional Digital Marketing Course",
    issuer: "Sak Digital University (SAKDU) · Apr 27, 2025",
    image: "assets/images/certificate1.jpg.jpeg",
    webp: "assets/images/sakdu-certificate.webp",
  },
];

// Verified public repositories fallback when GitHub REST API is rate-limited
export const VERIFIED_REPOS_FALLBACK = [
  {
    name: "TripCentral",
    language: "TypeScript",
    description: "Full-stack travel workspace built with Next.js, NextAuth, Prisma, PostgreSQL, Leaflet, and Recharts.",
    url: "https://github.com/abhinavopticproduct-sketch/TripCentral",
  },
  {
    name: "Together",
    language: "JavaScript",
    description: "Real-time multiplayer drawing & guessing game powered by React, Express, and Socket.io.",
    url: "https://github.com/abhinavopticproduct-sketch/Together",
  },
  {
    name: "IEMS",
    language: "JavaScript",
    description: "Smart Exam Management & Anti-Cheating System with Neon PostgreSQL, JWT, and activity logs.",
    url: "https://github.com/abhinavopticproduct-sketch/IEMS",
  },
  {
    name: "GUITARPATH",
    language: "TypeScript",
    description: "AI-powered guitar learning platform with microphone analysis, tuner, and teacher analytics.",
    url: "https://github.com/abhinavopticproduct-sketch/GUITARPATH",
  },
  {
    name: "THE-UNCHOSEN",
    language: "TypeScript",
    description: "Interactive 2D side-scrolling storytelling game with procedural SVG kinematics and Web Audio.",
    url: "https://github.com/abhinavopticproduct-sketch/THE-UNCHOSEN",
  },
  {
    name: "cricket_academy",
    language: "PHP",
    description: "Modular PHP 8+ & MySQL cricket academy management system with role-based dashboards.",
    url: "https://github.com/abhinavopticproduct-sketch/cricket_academy",
  },
];
