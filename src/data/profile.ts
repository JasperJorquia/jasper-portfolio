/**
 * All of the portfolio's text lives here. Edit this file to make the site yours.
 *
 * Images: put files in /public/images and set the `image` field, for example
 * image: "/images/me.jpg". Anything without an image shows a styled placeholder.
 */

export const profile = {
  name: "Jasper Lim",
  firstName: "Jasper",
  handle: "@kyaru2g",
  /** Your photo. Put it in public/images (e.g. public/images/me.jpg) and set "/images/me.jpg". Empty shows the JL tile. */
  image: "" as string,
  headline: "Learn it. Build it. Ship it.",
  intro:
    "Fundamentals matter , I learn something through   new with every project.",
  /** Your resume. Put the file at public/resume.pdf (the name must match). */
  resume: "/resume.pdf",
  email: "limjasper595@gmail.com",
  /** Shown on the Contact page. `phoneLink` is the same number in international form for tap-to-call. */
  phone: "0981 631 0712",
  phoneLink: "+639816310712",
  /** Leave a link empty ("") to hide that icon everywhere. */
  socials: {
    github: "https://github.com/JasperJorquia",
    linkedin: "https://www.linkedin.com/", // TODO: replace with your LinkedIn profile link
    facebook: "", // hidden; your link was https://www.facebook.com/jasperjorquialim.3386
    instagram: "https://www.instagram.com/", // TODO: replace with your Instagram profile link
  },
};

export const about = {
  summary:
    "I likes turning ideas into things people can click. I care about clear code, quick pages and interfaces that feel calm to use.",
  story: [
    "I started coding by breaking small websites apart to see how they worked. That curiosity turned into building my own projects, and now into studying Information Technology at Holy Cross of Davao College.",
    "Today I work mostly with AI automation, AI agents, and I lean on AI tools like Claude Code, Codex and Gemini to move faster without cutting corners.",
  ],
  values: [
    {
      title: "Ship small, ship often",
      body: "I'd rather put a working version in front of people today than a perfect one next month.",
    },
    {
      title: "Adapt workflow",
      body: "Code is read far more than it's written, so I write it for the next person.",
    },
    {
      title: "Always learning",
      body: "Every project teaches me a tool, a pattern or a mistake I won't make twice.",
    },
  ],
};

export type Project = {
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  year: string;
  image?: string;
  link?: string;
  repo?: string;
  /** Placeholder gradient when there is no image. */
  hue: number;
};

export const projects: Project[] = [
  {
    title: "Circlo",
    tagline: "Share, lend and help your neighbors",
    description:
      "A neighborhood web app for giving and lending reusable items, and for organizing help after a flood or fire. Members post and request items, report incidents and offer donations, while admins review requests and verify listings. It has email sign-up codes, two roles and a full activity log.",
    tags: ["PHP", "MySQL", "JavaScript", "HTML & CSS", "Railway"],
    year: "2026",
    image: "/images/projects/circlo.png",
    hue: 150,
    link: "https://ws101project-circlo-app-production.up.railway.app/index.php",
    repo: "https://github.com/JasperJorquia/ws101project-Circlo-App",
  },
  {
    title: "San-San Gas Depot",
    tagline: "LPG sales and inventory for a Davao depot",
    description:
      "An LPG sales and inventory system for a gas depot in Davao City. Customers see today's prices and their own orders and receipts, while the owner runs a point of sale, restocks, tracks a 30-day sales graph and gets daily and low-stock reports, all backed by stored procedures and triggers.",
    tags: ["PHP", "MySQL", "JavaScript", "CSS", "XAMPP"],
    year: "2026",
    image: "/images/projects/sansan-gas-depot.png",
    hue: 25,
    repo: "https://github.com/WyvernDC/SANSAN_GAS_DEPOT",
  },
];

export type Education = {
  school: string;
  address?: string;
  degree: string;
  period: string;
  /** Short status shown next to the years, e.g. "Present". */
  status?: string;
  /** Optional line under the school. */
  detail?: string;
};

export const education: Education[] = [
  {
    school: "Holy Cross of Davao College",
    address: "Santa Ana Avenue, Barangay 14-B, Davao City",
    degree: "Bachelor of Science in Information Technology",
    period: "2024 – 2028",
    status: "Present",
  },
];

export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  link?: string;
  /** Scan or screenshot of the certificate, e.g. "/images/certificates/git.jpg". */
  image?: string;
};

export const certificates: Certificate[] = [
  {
    title: "Educational Tour in Davao",
    issuer: "World of Adventures Travel and Tours",
    date: "Nov 2026",
    image: "/images/certificates/davao-educational-tour.jpg",
  },
];

export type Picture = {
  caption: string;
  place?: string;
  /** When it happened, shown in the journal view, e.g. "March 2026". */
  date?: string;
  /** Journal entry shown when the picture is opened. Separate paragraphs with a blank line. */
  story?: string;
  image?: string;
  hue: number;
  /** Which part of the photo stays in view when it's cropped to a tile, e.g. "center 75%". */
  focus?: string;
};

export const pictures: Picture[] = [
  {
    caption: "Blockchain Workshop",
    place: "HCDC, Davao City",
    date: "November 17, 2026",
    image: "/images/pictures/blockchain-workshop.jpg",
    hue: 210,
    story:
      "The Davao DeFi Community (DDC) visited HCDC to talk about the opportunities opening up in blockchain and how students can help build what comes next.",
  },
  {
    caption: "PLDT Vitro Facility Visit",
    place: "Poblacion District, Davao City",
    date: "November 25, 2026",
    image: "/images/pictures/pldt-vitro-visit.jpg",
    focus: "center 80%",
    hue: 0,
    story:
      "At PLDT Vitro Inc., classroom lessons on networking and uptime came to life: physical security, backup power, cooling and carrier-grade fiber.\n\nMy takeaway: reliable software depends as much on resilient infrastructure and monitoring as it does on clean code.",
  },
  {
    caption: "Jairosoft Inc. Visit",
    place: "Buhangin, Davao City",
    date: "November 25, 2026",
    image: "/images/pictures/jairosoft-visit.jpg",
    focus: "center 62%",
    hue: 222,
    story:
      "We saw how a professional software team plans, builds, tests and ships client work across sprints, and what companies expect from IT interns and junior developers.\n\nThe lesson: master the fundamentals (clean TypeScript, solid databases, clear communication) and stay open to AI-assisted tools.",
  },
  {
    caption: "Project MOSES Christmas Outreach",
    place: "Barangay Tibungco, Davao City",
    date: "December 13, 2026",
    image: "/images/pictures/project-moses-outreach.webp",
    hue: 140,
    story:
      "HCDC's Social Action Office and The Iconhope Foundation's Project MOSES held a pre-Christmas get-together for children living near the Tibungco cemetery.\n\nVolunteers from several programs ran activities by age group, with IT volunteers working with the 15- to 16-year-olds. Every child went home with a gift, and everyone shared a festive meal.",
  },
];

/** Every tool that has a logo in components/tool-logo.tsx. */
export const tools = ["VS Code", "Gemini", "Codex", "Claude Code", "Harness", "Figma", "Canva"] as const;

/** "My workflow tools" on the home page: what you use daily, grouped by job. */
export const workflow: { title: string; description: string; tools: ToolName[] }[] = [
  {
    title: "AI assistants",
    description: "Daily pair programmers for writing, reviewing and shipping code faster.",
    tools: ["Gemini", "Claude Code", "Codex", "Harness"],
  },
  {
    title: "UI design & prototyping",
    description: "Figma for interfaces and clickable prototypes, Canva for logos and graphics.",
    tools: ["Figma", "Canva"],
  },
  {
    title: "Code editor",
    description: "Where everything gets written, debugged and shipped.",
    tools: ["VS Code"],
  },
];

export type ToolName = (typeof tools)[number];
