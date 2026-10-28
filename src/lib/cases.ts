// src/lib/cases.ts

export type CasePlate = {
  src: string;
  caption: string;
};

export type CaseFile = {
  no: string;
  slug: string;
  year: string;
  title: string;
  kind: string;
  stack: string[];
  excerpt: string;
  plates: CasePlate[];
  chronicle: string[];
  role: string;
  status: string;
  ledger: string[];
  quote: string;
  outcome: string;
};

export const cases: CaseFile[] = [
  {
    no: "N° 001",
    slug: "doscom-mentorship",
    year: "2024",
    title: "DOSCOM University Mentorship",
    kind: "Community Architecture",
    stack: ["React", "Tailwind", "REST API"],
    excerpt:
      "Organized programming workshops and mentored participants in React and Tailwind CSS. A collaborative effort to draft clear technical blueprints and build a solid foundation for future developers.",
    plates: [],
    chronicle: [
      "Beyond the terminal, the craft of software engineering is kept alive by teaching it to others. As Head of the Programming Division at DOSCOM, I led the architectural efforts for our educational initiatives.",
      "I organized internal development projects and mentored participants in the fundamentals of React JS and Tailwind CSS for the Docom University and OOTS events.",
      "To provide hands-on experience, we built interfaces based on provided UI/UX designs and integrated them with real-world REST APIs.",
      "It was a practice in translating complex logic into plain sentences, ensuring knowledge endures beyond a single academic season."
    ],
    role: "Head of Programming Division",
    status: "Archived - Legacy Preserved",
    ledger: [
      "Technical mentorship in React and Git",
      "UI/UX to code translation strategies",
      "REST API integration workshops",
      "Curriculum and event organization"
    ],
    quote: "Knowledge, like open-source code, only survives when it is freely distributed.",
    outcome: "Successfully guided multiple cohorts of students in establishing a solid foundation in frontend development."
  },
  {
    no: "N° 002",
    slug: "tealinux-os-installer",
    year: "2025",
    title: "TeaLinux OS Installer",
    kind: "Desktop Instrument",
    stack: ["Svelte", "Tauri", "Rust", "TailwindCSS"],
    excerpt:
      "Developed the frontend for the TeaLinux OS installer using Svelte and Tauri. Seamlessly integrated an intuitive interface with core system logic written in Rust for a precise and efficient setup process.",
    plates: [
      {
        src: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=1280&q=80", // Ganti dengan screenshot aslimu nanti
        caption: "The installation interface - guiding the user into the machine.",
      },
    ],
    chronicle: [
      "Building an operating system installer requires a delicate balance: the interface must be inviting and simple, while the underlying logic handles profound system-level operations.",
      "For the TeaLinux OS, I architected the frontend as a lightweight desktop application utilizing Tauri and Svelte. The goal was to discard the heavy footprint of traditional web-wrapped desktop apps.",
      "Through Tauri's command API, the seamless UI-styled precisely with TailwindCSS-communicated directly with the core backend written in Rust. Every button press quietly invoked secure system commands.",
      "Working within a team-based open-source workflow taught me that a good codebase is like a well-kept archive: version-controlled carefully via Git, rigorously reviewed, and built to endure."
    ],
    role: "Frontend Developer",
    status: "Shipped - Open Source",
    ledger: [
      "System-level communication via Tauri command API",
      "Responsive setup UI translated from design specs",
      "Seamless integration with Rust backend logic",
      "Open-source collaboration and code reviews"
    ],
    quote: "An installer should be a quiet usher, guiding the user into the system without making a scene.",
    outcome: "Successfully deployed as the primary installation interface for the TeaLinux OS community."
  },
  {
    no: "N° 003",
    slug: "tvku-admin-panel",
    year: "2025",
    title: "TVKU Admin Panel",
    kind: "Web Architecture",
    stack: ["Next.js", "TailwindCSS", "RBAC"],
    excerpt:
      "Engineered a secure content management system for daily news operations. Built with Next.js and strict role-based access control (RBAC) to ensure administrators can safely catalogue and publish records.",
    plates: [
      {
        src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1280&q=80", // Ganti dengan screenshot aslimu nanti
        caption: "The editorial ledger — where chronicles are drafted and sealed.",
      },
    ],
    chronicle: [
      "A news broadcasting network generates a relentless flow of information. Managing this flow requires a robust and highly organized digital infrastructure.",
      "I engineered a fully functional admin panel for TVKU's news portal using Next.js. The architecture was designed around strict Role-Based Access Control (RBAC), ensuring that administrators, editors, and writers interacted only with the tools meant for their station.",
      "The interface facilitated dynamic user management and streamlined CRUD operations for daily articles. Every piece of news could be safely drafted, updated, and archived without friction.",
      "Responsive design principles were enforced throughout the build, ensuring the editorial team could manage the news cycle from any device, at any hour."
    ],
    role: "Web Developer",
    status: "Deployed - Production",
    ledger: [
      "Role-Based Access Control (RBAC) implementation",
      "Dynamic user and permissions management",
      "Streamlined CRUD functionality for news articles",
      "Responsive design across diverse screen sizes"
    ],
    quote: "To manage the news is to manage time itself; the tools must be faster than the printing press.",
    outcome: "Empowered the TVKU editorial team to publish and archive content securely and efficiently."
  },
  {
    no: "N° 004",
    slug: "azura-code-bank",
    year: "2025",
    title: "Code Bank Master Data",
    kind: "Web Application",
    stack: ["Next.js", "REST API", "Git"],
    excerpt:
      "Designed a structured platform for managing code bank master data using Next.js. Collaborated on implementing RESTful APIs to maintain a reliable, well-documented repository for the challenge system.",
    plates: [],
    chronicle: [
      "During my tenure at Azura Labs, the objective was to consolidate fragmented technical tests into a unified, reliable platform.",
      "I designed and implemented a web application dedicated to managing code bank master data. Utilizing Next.js, the system provided a clean, responsive interface for overseeing complex datasets.",
      "Collaboration was key. Working closely with the team, we architected RESTful APIs that allowed the challenge platform website to securely retrieve and evaluate coding tasks.",
      "The result was a well-documented repository that treated master data with the precision and restraint it required."
    ],
    role: "Software Engineer Intern",
    status: "Completed - Internal System",
    ledger: [
      "Master data management architecture",
      "RESTful API design and integration",
      "Systematic data retrieval protocols",
      "Collaborative version control workflows"
    ],
    quote: "A code bank is a library of logic; it must be cataloged with absolute precision.",
    outcome: "Delivered a structured platform that reliably supported the technical challenge ecosystem."
  }
];
