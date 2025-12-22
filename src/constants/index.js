export const myProjects = [
  {
    id: 1,
    title: "Kanbas",
    discription: "Built a scalable single-page learning platform with real-time collaboration, automated grading, and distributed caching, supporting 1,000+ concurrent users with 99.9% uptime. Implemented React + Redux modules, optimized backend APIs, and integrated MongoDB + Memcached pipelines, improving data retrieval speed and user interaction responsiveness by 35%.",
    href: "https://github.com/prajwalpr11/kanbas-react-web-app",
    image: "",
    tags: [
      { id: 1, name: "React" },
      { id: 2, name: "Redux" },
      { id: 3, name: "MongoDB" },
      { id: 4, name: "Memcached" },
      { id: 5, name: "Node.js" },
    ],
  },
  {
    id: 2,
    title: "AI-Powered Lead Scoring + WhatsApp Outreach",
    discription: "A lead scoring system using a Python scoring API integrated into Salesforce—prioritizes leads and triggers smart outreach workflows. Built scoring service, integrated via callouts, displayed rankings in Salesforce UI, and automated follow-ups. Result: Faster lead prioritization and a clear demo of AI + Salesforce automation working together.",
    href: "https://github.com/prajwalpr11/lead_score/",
    image: "",
    tags: [
      { id: 1, name: "Python" },
      { id: 2, name: "Flask" },
      { id: 3, name: "Salesforce Apex" },
      { id: 4, name: "LWC" },
      { id: 5, name: "Automation" },
    ],
  },
];

export const mySocials = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/prajwalprprasad/",
    icon: "/assets/socials/linkedIn.svg",
  },
];

export const certifications = [
  {
    id: 1,
    name: "Platform Developer I",
  },
  {
    id: 2,
    name: "Salesforce Administrator",
  },
  {
    id: 3,
    name: "Platform App Builder",
  },
  {
    id: 4,
    name: "Sales Cloud Consultant",
  },
  {
    id: 5,
    name: "AI Associate",
  },
  {
    id: 6,
    name: "AI Specialist",
  },
];

export const experiences = [
  {
    title: "Associate Consultant",
    job: "MTX Group Inc.",
    date: "Jan. 2025 – Present",
    location: "Frisco, TX",
    contents: [
      "Modernized a statewide early-care and learning platform by optimizing provider enrollment and payment workflows used by 50K+ childcare programs, strengthening system scalability and usability.",
      "Expanded the metadata-driven integration framework (Azure, DocuSign, Boomi) with orchestration and retry chains, increasing transaction reliability across 100K+ daily records.",
      "Spearheaded Batch Apex and Queueable pipelines for payment reconciliation and document synchronization, reducing bulk-data processing time by 20%.",
      "Delivered reusable LWC components and @Invocable Apex actions that standardized portal UI and Flow automation across 8+ program modules, reducing development effort and duplicate build time by 30%.",
      "Advanced release management with Gearset + GitHub pipelines, automating 150+ metadata deployments annually, implementing rollback controls, and increasing release success rates across multi-sandbox environments by 25%.",
    ],
  },
  {
    title: "Salesforce Developer Intern",
    job: "MTX Group Inc.",
    date: "Jan. 2024 – Sep. 2024",
    location: "Frisco, TX",
    contents: [
      "Collaborated on the development of major components of a public-facing Experience Cloud portal for a state licensing board, enhancing application, renewal, and tracking workflows used by 100K+ applicants each year.",
      "Developed Apex Batch and Queueable automation for approvals, compliance checks, and renewals, reducing manual review effort by 40% and improving processing consistency across high-volume records.",
      "Integrated secure SSO and payment gateway APIs, enforcing 100% PCI-compliant authentication and accelerating transaction handling for 50K+ diverse user groups while collaborating with a 6-member security, product, and engineering team.",
      "Implemented AWS S3-based document storage with metadata synchronization in Salesforce, improving large-file retrieval performance by 25% and enabling scalable document management across a 10+ member cross-functional team supporting statewide operations.",
      "Developed LWC-driven UI enhancements and Flow extensions that standardized portal interactions, increasing user completion rates and decreasing support tickets by an estimated 20%.",
    ],
  },
  {
    title: "Software Engineer Associate → Software Engineer Analyst",
    job: "Accenture",
    date: "Sep. 2019 - Nov. 2022",
    location: "Bengaluru, India",
    contents: [
      "Refactored Apex logic and accelerated Opportunity workflows for a Fortune 500 client, increasing transaction throughput and scalability across high-volume operations by 30%.",
      "Engineered a unified Apex Trigger Framework using an interface-handler pattern, consolidating multi-trigger structures into a single orchestrated flow and reducing technical debt by 40%.",
      "Directed the Salesforce Classic → Lightning Experience migration, refactoring 30+ Visualforce controllers for full LWC compatibility and increasing UI performance and global user adoption by 40%.",
      "Augmented Batch Apex and Schedulable jobs that automated API credential renewals and Opportunity synchronization for high-volume environments, removing 100% of manual interventions and sustaining near real-time data accuracy across dependent systems.",
      "Standardized CI/CD pipelines using the ANT Migration Tool and Bitbucket branching, lowering deployment failures by 35% and accelerating release velocity by 30%.",
    ],
  },
];
