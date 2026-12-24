export const PROFILE = {
  name: "Dhinesh S",
  role: "Frontend Developer",
  years: "4+ Years Experience",
  tagline:
    "Frontend developer with backend knowledge, building responsive Angular applications and fast browser tools.",
  location: "Chennai, India",
  linkedin: "https://linkedin.com/in/s-dhinesh",
  github: "https://github.com/s-dhinesh",
  email: "dhineshofficial01@gmail.com",
  bio: "I am a frontend developer with 4+ years of experience developing and deploying responsive web applications using Angular, TypeScript, JavaScript, HTML5, CSS3 and Bootstrap. I build scalable, maintainable and user-friendly interfaces with reusable components, Reactive Forms, RxJS and REST APIs. Alongside frontend development, I have working knowledge of backend technologies and database services. I work with Agile teams, Git, JIRA and modern web development practices.",
};

export const TYPING_ROLES = [
  "Angular Developer",
  "Frontend Developer",
  "TypeScript Developer",
  "Independent Developer",
];
export const MARQUEE_TECH = [
  "Angular",
  "TypeScript",
  "JavaScript",
  "RxJS",
  "HTML5",
  "CSS3",
  "Bootstrap",
  "Reactive Forms",
  "REST APIs",
  "SignalR",
  "Canvas API",
  "Core Web Vitals",
  "Git",
];
export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

export const SKILLS = [
  {
    category: "Frontend Development",
    icon: "bi-code-slash",
    description: "Responsive interfaces, reusable components and Angular applications.",
    items: [
      "Angular",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "RxJS",
      "Reactive Forms",
      "Single Page Applications",
      "Responsive Design",
    ],
  },
  {
    category: "Performance & Browser APIs",
    icon: "bi-speedometer2",
    description: "Fast interactions and stable layouts, measured on real traffic.",
    items: [
      "Core Web Vitals",
      "LCP · INP · CLS",
      "Performance Optimization",
      "Canvas API",
      "WebP",
      "Lazy Loading",
    ],
  },
  {
    category: "Backend & Data Integration",
    icon: "bi-database",
    description: "Working backend knowledge that connects the interface to data.",
    items: ["REST API Integration", "SignalR", "Supabase", "PostgreSQL", "JWT Authentication"],
  },
  {
    category: "Build, Deployment & Tools",
    icon: "bi-terminal",
    description: "From local development to deployment and day-to-day collaboration.",
    items: [
      "Git",
      "GitHub",
      "Netlify",
      "Vercel",
      "Cloudflare Pages",
      "Visual Studio Code",
      "JIRA",
      "Angular CLI",
      "npm",
      "Notepad++",
    ],
  },
  {
    category: "Engineering Practices",
    icon: "bi-people",
    description: "Maintainable code and collaborative delivery within Agile teams.",
    items: ["Agile Development", "Code Reviews", "AI-assisted Development"],
  },
];

export const EXPERIENCE = [
  {
    role: "Frontend Developer",
    company: "Supreme Technologies",
    period: "Sep 2022 — Present",
    points: [
      "Develop and maintain responsive applications using Angular, TypeScript, JavaScript, HTML5 and CSS3, integrating frontend features with backend APIs.",
      "Build Single Page Applications using Angular modules, components, services, templates, directives and dependency injection.",
      "Create and validate Reactive Forms, including client-side validation and submission to RESTful services.",
      "Design reusable UI components and integrate REST APIs to display dynamic content across multiple product screens.",
      "Translate client requirements into accessible, responsive interfaces for desktop and mobile devices.",
      "Use Angular CLI for application setup, development and build workflows.",
      "Deliver features within Agile sprints alongside designers and backend developers; track tasks in JIRA and manage source code with Git.",
    ],
  },
];

export type Project = {
  title: string;
  tag: string;
  description: string;
  tech: string[];
  period: string;
  status?: string;
  contributions?: string[];
  tools?: { name: string; icon: string; desc: string }[];
  results?: { value: string; label: string; detail: string }[];
  resultsNote?: string;
  links?: { label: string; href: string; icon: string }[];
};

export const PROJECTS: Project[] = [
  {
    title: "PicsFixKit",
    tag: "Image Toolkit",
    description:
      "Free browser-based image tools — compress, resize, crop, convert and extract images without uploading them anywhere. A privacy-first toolkit that runs entirely in the browser: every image is processed on the user's own device. No server, no account, no ads, no tracking, no watermark. Built and maintained by me as an Independent Developer.",
    tech: [
      "Vanilla JavaScript",
      "Canvas API",
      "Web Workers",
      "OffscreenCanvas",
      "JSZip",
      "HTML5",
      "CSS3",
      "JSON-LD structured data",
      "WebP",
      "Cloudflare Pages",
      "Git",
    ],
    period: "Launched 14 Sep 2026 · Independent Developer",
    status: "Sep 2026 — Present",
    contributions: [
      "Built and launched five browser-based image tools using vanilla JavaScript and Canvas API without a framework.",
      "Configured continuous deployment from GitHub to Cloudflare Pages and monitor Core Web Vitals on live traffic.",
    ],
    tools: [
      {
        name: "Crop",
        icon: "bi-crop",
        desc: "Any ratio or exact pixel size, rotate, flip, rounded corners.",
      },
      {
        name: "Resize",
        icon: "bi-arrows-angle-expand",
        desc: "Exact pixels or percentage, 25 presets and 3 fit modes.",
      },
      {
        name: "Compress",
        icon: "bi-file-earmark-zip",
        desc: "JPG, PNG, WEBP with a live before/after preview and real saved-size numbers.",
      },
      {
        name: "Convert",
        icon: "bi-arrow-left-right",
        desc: "PNG / JPG / WEBP / BMP, single file or a whole folder, batch download as a ZIP.",
      },
      {
        name: "Extract",
        icon: "bi-images",
        desc: "Paste a page's HTML and pull out every image, lazy-loaded and CSS backgrounds included.",
      },
    ],
    results: [
      {
        value: "5.1 s",
        label: "Main-thread freeze removed",
        detail:
          "Moved batch image encoding into a Web Worker pool using OffscreenCanvas. INP is now 95% “good”, 0% “poor”.",
      },
      {
        value: "8,164 → 1,480 ms",
        label: "Homepage LCP (P75)",
        detail:
          "82% improvement at the 75th percentile using WebP, preload and fetchpriority. 89% “good”.",
      },
      {
        value: "100%",
        label: "CLS “good”",
        detail: "No layout shift problems on real traffic.",
      },
      {
        value: "3",
        label: "Image fit modes",
        detail: "Cover, contain and stretch, with an accessible ARIA radiogroup control.",
      },
    ],
    resultsNote:
      "All numbers are measured from real users via Cloudflare Web Analytics, not lab tests.",
    links: [
      { label: "Live site", href: "https://picsfixkit.com", icon: "bi-box-arrow-up-right" },
      {
        label: "Peerlist",
        href: "https://peerlist.io/picsfixkit/project/picsfixkit",
        icon: "bi-award",
      },
    ],
  },
  {
    title: "Become A Skiller",
    tag: "E-Learning",
    description:
      "A live learning and career platform that I am currently working on. It connects students, job seekers, companies, trainers and tuition masters through practical courses, AI-guided learning and career opportunities.",
    tech: ["Angular", "TypeScript", "RxJS", "Bootstrap", "REST APIs", "JWT", "SignalR"],
    period: "Jun 2023 — Present",
    status: "Live · Currently working on it",
    contributions: [
      "Develop multi-role dashboards for trainers and learners using Angular, TypeScript, RxJS and Bootstrap.",
      "Implement course purchasing, enrollment, learning modules, certification workflows and job portal features.",
      "Implement JWT authentication and role-based access to the appropriate dashboards and actions.",
      "Build reusable, responsive UI components and integrate REST APIs for course and user data.",
      "Validate Reactive Forms before API submission.",
      "Create an internal tool to automate course creation and bulk image uploads, reducing repetitive publishing work.",
    ],
    tools: [
      {
        name: "Practical learning",
        icon: "bi-mortarboard",
        desc: "Expert-led courses, live classes, assignments, assessments and certifications.",
      },
      {
        name: "AI-guided support",
        icon: "bi-stars",
        desc: "Adaptive learning paths, doubt solving and project-based learning.",
      },
      {
        name: "Career preparation",
        icon: "bi-briefcase",
        desc: "Interview and resume preparation, with access to job opportunities.",
      },
      {
        name: "Teaching tools",
        icon: "bi-person-video3",
        desc: "Support for trainers and tuition masters, including class management.",
      },
    ],
    links: [
      { label: "Live site", href: "https://becomeaskiller.com/", icon: "bi-box-arrow-up-right" },
    ],
  },
  {
    title: "Kars99",
    tag: "Marketplace",
    description:
      "Contributed to a used-car marketplace with Customer and Dealer mobile apps and an Admin web application. Supported dealer registration, customer and vehicle onboarding, and vehicle-model- and year-based pricing.",
    tech: ["Angular", "TypeScript", "Bootstrap", "REST APIs"],
    period: "Nov 2022 — Jun 2023",
  },
  {
    title: "Supreme Attendance Register",
    tag: "Personal Project",
    description:
      "A daily attendance and leave tracker built with JavaScript and Supabase (PostgreSQL) for data storage and authentication. Automates work-hour calculations, late flags, monthly reports and CSV export. Deployed on Netlify.",
    tech: ["JavaScript", "Supabase", "PostgreSQL", "Netlify"],
    period: "Personal project",
  },
  {
    title: "Course Console",
    tag: "Internal Tool",
    description:
      "An internal workflow tool that automates course creation and bulk image uploads through a platform API, with secure session handling and safe retry behavior. Reduces repetitive manual publishing work.",
    tech: ["Platform API", "Session Handling", "Bulk Uploads"],
    period: "Internal workflow tool",
  },
];

export const ACHIEVEMENTS = [
  "Reusable Angular UI components",
  "Reactive Forms and client-side validation",
  "REST API and JWT integration",
  "Responsive desktop and mobile interfaces",
  "Core Web Vitals optimization",
  "Agile collaboration and code reviews",
];
export const TIMELINE = [
  {
    year: "Sep 2022",
    title: "Supreme Technologies",
    desc: "Frontend Developer building and maintaining responsive Angular applications.",
  },
  {
    year: "Nov 2022 — Jun 2023",
    title: "Kars99 Marketplace",
    desc: "Contributed to customer, dealer and admin experiences for a used-car marketplace.",
  },
  {
    year: "Jun 2023 — Present",
    title: "Become A Skiller",
    desc: "Developing dashboards, enrollment, authentication and learning workflows.",
  },
  {
    year: "Sep 2026 — Present",
    title: "PicsFixKit · Independent Developer",
    desc: "Built and launched a privacy-first, browser-based image toolkit on 14 September 2026.",
  },
];
export const TESTIMONIALS: { quote: string; name: string; role: string }[] = [];
export const EDUCATION = [
  {
    degree: "B.Sc. in Computer Science",
    school: "Sri Lakshmi College of Arts and Science, Thiruvalluvar University, Kallakurichi",
    period: "Jan 2019 — May 2022",
  },
];
export const LANGUAGES = [
  { name: "English", level: "Proficient" },
  { name: "Tamil", level: "Native" },
];
export const STATS = [
  { label: "Years Experience", value: 4, suffix: "+" },
  { label: "Browser-based Image Tools", value: 5, suffix: "" },
  { label: "CLS Rated Good", value: 100, suffix: "%" },
  { label: "Languages", value: 2, suffix: "" },
];
