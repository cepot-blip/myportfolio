export const profile = {
  name: "Mohamad Prihartono",
  role: "Full Stack Engineer",
  location: "Depok, Indonesia",
  email: "prihartonomuhamad@gmail.com",
  whatsapp: "https://wa.me/6289644641134?text=Hello%20Mohamad%20Prihartono",
  linkedin: "https://www.linkedin.com/in/mohamad-prihartono-a73a23233/",
  github: "https://github.com/cepot-blip",
  medium: "https://medium.com/@prihartonomuhamad",
  cv: "/Mohamad-Prihartono-CV.pdf",
  summary:
    "I build and ship production software end-to-end: database design, APIs, web and mobile apps, infrastructure, and CI/CD. For the past two years I have been the sole engineer behind a multi-tenant HRIS, attendance, and payroll SaaS platform.",
};

export const stats = [
  { value: 7, suffix: "+", label: "Years shipping production software" },
  { value: 60, suffix: "+", label: "Backend modules in the HRIS platform" },
  { value: 44, suffix: "", label: "Tables replicated in real time by Otobit" },
  { value: 2, suffix: "", label: "App stores with the mobile app live" },
];

export type Project = {
  title: string;
  summary: string;
  points: string[];
  stack: string[];
  url?: string;
  image?: string;
  imageKind?: "desktop" | "phone";
  readout?: [string, string][];
  access: "Public" | "Internal" | "Login required" | "App Store & Play Store" | "On-premise";
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Orbittech HRIS & Payroll",
    summary:
      "Multi-tenant HR, attendance, and payroll SaaS. Admin portal, employee PWA, mobile app, and a REST API with 60+ business modules.",
    points: [
      "Payroll: salary processing, payslips, THR, overtime pay, loans, reimbursements, bank transfer exports",
      "Full employee lifecycle: recruitment, onboarding, contracts, KPI reviews, warning letters, resignation",
      "Multi-division structure with multi-level approvals for leave, overtime, WFH, and attendance",
      "Feature flags per company, audit logs, device sessions, and subscription plans",
    ],
    stack: ["Next.js", "TypeScript", "Express", "Prisma", "MySQL", "shadcn/ui"],
    url: "https://orbittech.id",
    access: "Login required",
    featured: true,
  },
  {
    title: "HR Portal (PWA)",
    summary:
      "Employee app for attendance with GPS geofencing, QR peer scanning, selfie verification, and a slide-to-confirm flow. Works offline.",
    points: [
      "Geofence check against the nearest work zone with GPS accuracy limits",
      "Roster, leave, overtime, reimbursement, and payslips in one app",
      "Push notifications with Firebase Cloud Messaging",
    ],
    stack: ["Next.js", "PWA", "Framer Motion", "Leaflet", "FCM"],
    image: "/projects/hr-portal.jpg",
    imageKind: "phone",
    access: "Login required",
  },
  {
    title: "AppOrbitTech Mobile",
    summary:
      "Native version of the HR portal for iOS and Android, published and shipping updates on the App Store and Google Play Store.",
    points: [
      "Biometric login with Face ID and fingerprint",
      "GPS geofencing, QR scanning, and push notifications",
      "React Query cache, offline-aware networking",
    ],
    stack: ["React Native", "TypeScript", "React Query", "NativeWind", "Firebase"],
    readout: [["ios", "App Store"], ["android", "Google Play"], ["login", "Face ID, fingerprint"], ["attendance", "GPS geofence, QR scan"]],
    access: "App Store & Play Store",
  },
  {
    title: "Orbittech Company Profile",
    summary:
      "Marketing site for a digital product distributor, driven by a CMS, with customer accounts and WebGL hero visuals.",
    points: ["CMS-driven pages and navigation", "Customer login and account area", "Three.js and GSAP animations"],
    stack: ["Next.js", "Three.js", "GSAP", "Tailwind"],
    url: "https://orbittech.id",
    image: "/projects/compro.jpg",
    imageKind: "desktop",
    access: "Public",
  },
  {
    title: "Orbit Careers",
    summary: "Public job board with department filters, applications, and status tracking for candidates.",
    points: ["Job listings managed from the HRIS recruitment module", "Application emails with Nodemailer"],
    stack: ["Next.js", "React Hook Form", "Zod", "shadcn/ui"],
    url: "https://careers.orbittech.id",
    image: "/projects/careers.jpg",
    imageKind: "desktop",
    access: "Public",
  },
  {
    title: "Orbittech Platform",
    summary: "Superadmin console for the SaaS: tenants, subscription plans, feature access, and infrastructure monitoring.",
    points: ["Tenant and plan management", "VPS and hosting monitoring"],
    stack: ["Next.js", "TypeScript", "Express"],
    image: "/projects/platform.jpg",
    imageKind: "desktop",
    access: "Internal",
  },
  {
    title: "Orbittech CRM",
    summary: "Real-time CRM with live chat, background jobs, and web push notifications.",
    points: ["Socket.io with a Redis adapter", "BullMQ job queues and Redis rate limiting"],
    stack: ["Express", "Socket.io", "Redis", "BullMQ", "Next.js"],
    image: "/projects/crm.jpg",
    imageKind: "desktop",
    access: "Internal",
  },
  {
    title: "Otobit Replication Engine",
    summary:
      "Mirrors 44 tables from an on-premise SQL Server transaction system to a cloud MySQL server in real time.",
    points: [
      "SQL Server Change Tracking and Service Broker",
      "Configurable sync rules, automatic reseeding, CRUD API",
      "Runs as a Windows service",
    ],
    stack: ["Node.js", "SQL Server", "MySQL", "Windows Services"],
    readout: [["source", "SQL Server, on-premise"], ["target", "MySQL, cloud"], ["tables", "44 replicated"], ["mode", "Change Tracking, Service Broker"]],
    access: "On-premise",
  },
  {
    title: "Deposit Reconciliation",
    summary:
      "Dashboard on top of the replica: bank mutation ingestion with duplicate detection, deposit tickets, and live updates.",
    points: ["Duplicate detection on bank narratives", "WebSocket live updates", "Daily backups, archiving, retention jobs"],
    stack: ["Express", "TypeScript", "Prisma", "Next.js", "WebSocket"],
    image: "/projects/deposit.jpg",
    access: "Login required",
  },
  {
    title: "Otomax Auto-Update Add-ons",
    summary:
      "Multi-Otomax price and product sync with per-server markup, plus price and status auto-update to Digiflazz (UptoBIT) and OpenH2H.",
    points: [
      "Crash-safe SQLite job queue with retries and backoff",
      "Packaged as licensed Windows executables (Node.js SEA)",
    ],
    stack: ["Node.js", "SQL Server", "SQLite", "Jest"],
    readout: [["multi-otomax", "master to branch servers, per-server markup"], ["uptobit", "price and status to Digiflazz"], ["openh2h", "price and status to OpenH2H"], ["runtime", "Windows executable, SQLite queue"]],
    access: "On-premise",
  },
];

export type Job = { company: string; role: string; period: string; place: string; points: string[] };

export const jobs: Job[] = [
  {
    company: "PT Orbit Teknologi Indonesia",
    role: "Full Stack Developer",
    period: "Nov 2024 - Now",
    place: "Depok, Indonesia",
    points: [
      "Sole engineer for the HRIS, attendance, and payroll SaaS: web, PWA, mobile, API, and infrastructure",
      "Built Otobit, the deposit reconciliation platform, and the Otomax auto-update add-ons",
      "GitHub Actions CI/CD, Linux VPS, Nginx with SSL, PM2, backups, and monitoring",
      "Requirements gathered directly with the CEO, COO, HR, and Finance",
    ],
  },
  {
    company: "Simajji Concept Sdn Bhd",
    role: "Backend Developer",
    period: "Jan 2022 - Aug 2022",
    place: "Malaysia",
    points: ["REST APIs with Express.js, MySQL, and Sequelize", "Deployed on Debian with PM2, GitLab workflow"],
  },
  {
    company: "Hobister",
    role: "Backend Developer",
    period: "Mar 2020 - Aug 2022",
    place: "Jakarta, Indonesia",
    points: ["REST APIs with Express.js on PostgreSQL", "Servers on Google Cloud Platform virtual machines"],
  },
  {
    company: "IDN Media",
    role: "Backend Developer",
    period: "Oct 2020 - Jan 2022",
    place: "Jakarta, Indonesia",
    points: ["REST APIs with Express.js and MySQL", "Deployed on Debian with PM2"],
  },
  {
    company: "PT Duta Dropship",
    role: "Backend Developer",
    period: "Feb 2019 - Aug 2021",
    place: "Jakarta, Indonesia",
    points: ["Complete REST API with Express.js, MySQL, and Sequelize", "Midtrans payment gateway and Firebase push notifications"],
  },
];

export const education = [
  { school: "Universitas Nusa Mandiri", degree: "Bachelor of Informatics", period: "2022 - 2026" },
  { school: "SMK Arrahman Depok", degree: "High School Diploma", period: "2016 - 2019" },
  { school: "Jvalley Bootcamp", degree: "Full Stack JavaScript", period: "2018 - 2022" },
];

export const skillGroups = [
  { title: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "React Hook Form", "Zod", "TanStack Query", "Framer Motion", "PWA"] },
  { title: "Backend", items: ["Node.js", "Express", "Fastify", "REST APIs", "Socket.io", "BullMQ", "JWT", "Swagger", "Go"] },
  { title: "Data", items: ["PostgreSQL", "MySQL", "SQL Server", "Prisma", "Redis", "SQLite", "Sequelize"] },
  { title: "Mobile", items: ["React Native", "Flutter", "Firebase Cloud Messaging", "Biometric auth"] },
  { title: "Infra", items: ["GitHub Actions", "Linux", "Nginx", "PM2", "Cloudflare", "Google Cloud", "Vercel"] },
  { title: "Testing", items: ["Jest", "Supertest", "Postman"] },
];

const m = "https://medium.com/@prihartonomuhamad/";
export const posts = [
  { date: "Mar 2025", title: "Building a WebSocket with Go for live chat", lang: "EN", url: m + "building-a-websocket-with-golang-for-live-chat-0170dfe486cb" },
  { date: "Aug 2024", title: "Tutorial modern JS dengan Node.js", lang: "ID", url: m + "tutorial-modern-js-dengan-nodejs-cf73e3ff7b61" },
  { date: "Apr 2024", title: "Compressed image processing in Go with OpenCV", lang: "EN", url: m + "tutorial-for-compressed-image-processing-in-golang-using-open-cv-a40c17a28f57" },
  { date: "2023 to 2024", title: "A full REST API with Express, Prisma, MySQL, and Postman, in three parts", lang: "EN", url: m + "building-full-rest-api-with-express-js-prisma-mysql-postman-for-testing-api-1-3-6069135c5d28" },
];
