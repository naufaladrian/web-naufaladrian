export type CasePlate = {
  src: string;
  width: number;
  height: number;
  caption: string;
};

export type CaseFile = {
  slug: string;
  year: string;
  title: string;
  kind: string;
  stack: string[];
  excerpt: string;
  feature?: {
    category: string;
    visual: string;
    initials: string;
    description: string;
  };
  plates: CasePlate[];
  chronicle: string[];
  role: string;
  status: string;
  ledger: string[];
  outcome: string;
};

export const cases: CaseFile[] = [
  {
    slug: "doscom-mentorship",
    year: "2024",
    title: "DOSCOM University Mentorship",
    kind: "Mentorship",
    stack: ["React", "Tailwind", "REST API"],
    excerpt:
      "Organized programming workshops and mentored participants in React and Tailwind CSS.",
    plates: [],
    chronicle: [
      "I led the Programming Division at DOSCOM and organized workshops for DOSCOM University and OOTS. Participants used React and Tailwind CSS to turn interface designs into working pages and connect them to REST APIs.",
    ],
    role: "Head of Programming Division",
    status: "Completed",
    ledger: [
      "Technical mentorship in React and Git",
      "UI/UX to code translation strategies",
      "REST API integration workshops",
      "Curriculum and event organization",
    ],
    outcome:
      "Successfully guided multiple cohorts of students in establishing a solid foundation in frontend development.",
  },
  {
    slug: "tealinux-os-installer",
    feature: {
      category: "Desktop application",
      visual: "visual-tealinux",
      initials: "TL",
      description:
        "A Svelte and Tauri installer interface connected to system-level Rust logic for the TeaLinux operating system.",
    },
    year: "2025",
    title: "TeaLinux OS Installer",
    kind: "Desktop app",
    stack: ["Svelte", "Tauri", "Rust", "TailwindCSS"],
    excerpt:
      "Built a Svelte and Tauri frontend integrated with system-level Rust logic.",
    plates: [
      {
        src: "/images/cases/tealinux_installer.png",
        width: 2160,
        height: 1440,
        caption: "TeaLinux OS installation interface.",
      },
    ],
    chronicle: [
      "I built the installer frontend in Svelte and styled the setup screens with Tailwind CSS. The interface uses Tauri commands to call the Rust backend that performs the installation. I collaborated with the TeaLinux team through Git and code review.",
    ],
    role: "Frontend Developer",
    status: "Shipped - Open Source",
    ledger: [
      "System-level communication via Tauri command API",
      "Responsive setup UI translated from design specs",
      "Seamless integration with Rust backend logic",
      "Open-source collaboration and code reviews",
    ],
    outcome:
      "Successfully deployed as the primary installation interface for the TeaLinux OS community.",
  },
  {
    slug: "tvku-admin-panel",
    feature: {
      category: "Admin system",
      visual: "visual-tvku",
      initials: "TV",
      description:
        "A Next.js content management system with role-based access control.",
    },
    year: "2025",
    title: "TVKU Admin Panel",
    kind: "Admin system",
    stack: ["Next.js", "TailwindCSS", "RBAC"],
    excerpt:
      "Built a Next.js content management system with role-based access control.",
    plates: [
      {
        src: "/images/cases/tvku_admin.png",
        width: 1361,
        height: 762,
        caption: "TVKU content management dashboard.",
      },
    ],
    chronicle: [
      "I built a Next.js admin panel for the TVKU news portal. Administrators manage accounts and permissions, while editors and writers use role-specific tools to draft, update, and archive articles across screen sizes.",
    ],
    role: "Web Developer",
    status: "Deployed - Production",
    ledger: [
      "Role-Based Access Control (RBAC) implementation",
      "Dynamic user and permissions management",
      "Streamlined CRUD functionality for news articles",
      "Responsive design across diverse screen sizes",
    ],
    outcome:
      "Empowered the TVKU editorial team to publish and archive content securely and efficiently.",
  },
  {
    slug: "azura-code-bank",
    feature: {
      category: "Data platform",
      visual: "visual-codebank",
      initials: "CB",
      description:
        "A master data platform with Next.js interfaces and REST APIs.",
    },
    year: "2025",
    title: "Code Bank Master Data",
    kind: "Data platform",
    stack: ["Next.js", "REST API", "Git"],
    excerpt:
      "Designed a Next.js platform and REST APIs for reliable master data management.",
    plates: [],
    chronicle: [
      "During my internship at Azura Labs, I built a Next.js interface for managing coding tasks. I worked with the team on REST APIs that let the challenge platform retrieve tasks from a shared repository.",
    ],
    role: "Software Engineer Intern",
    status: "Completed - Internal System",
    ledger: [
      "Master data management architecture",
      "RESTful API design and integration",
      "Systematic data retrieval protocols",
      "Collaborative version control workflows",
    ],
    outcome:
      "Delivered a structured platform that reliably supported the technical challenge ecosystem.",
  },
];
