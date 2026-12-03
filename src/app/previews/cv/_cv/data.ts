// CV content, from ShairaAndreaSantos_CV_2026.pdf without the street address and phone number.

export type Entry = { title: string; org: string; dates: string; bullets: string[] };
export type Project = { name: string; tagline: string; url: string; bullets: string[] };

export const cv = {
  name: "Shaira Andrea Santos",
  role: "Software Engineer · Full-Stack Developer",
  location: "Quezon City, Philippines",
  contacts: [
    { label: "shairaandreasantos@gmail.com", href: "mailto:shairaandreasantos@gmail.com" },
  ],
  summary:
    "Full-stack developer with 4+ years of experience building, deploying and supporting web applications with React.js, TypeScript, C#.NET and SQL Server. Using Claude Code, I designed, built and deployed four live apps (GitHub, Supabase, Vercel) brought together under one platform, TheNexus. Comfortable owning a change from requirement to production: building it, testing it, deploying it, and watching it after release.",
  experience: [
    {
      title: "Software Engineer",
      org: "Indra Philippines, Inc.",
      dates: "December 2023 – Present",
      bullets: [
        "Develop web applications with React.js, TypeScript, C#.NET and MS SQL Server.",
        "Built a web-based maintenance application that automates network performance reporting, cutting manual effort.",
        "Design and implement RESTful APIs for secure integration between applications.",
        "Implemented role-based access control (RBAC), audit logging and user management.",
        "Optimize SQL queries and stored procedures to improve application performance.",
        "Design data warehouse and ETL processes, with automated reporting in Qlik Cloud dashboards.",
        "Work with business analysts and stakeholders in Agile sprints to turn requests into delivered features.",
      ],
    },
    {
      title: "Application Developer",
      org: "Accenture, Inc.",
      dates: "August 2022 – December 2023",
      bullets: [
        "Designed, built and maintained applications with React.js, C#.NET and SQL Server.",
        "Delivered full-stack applications from requirements gathering through deployment.",
        "Wrote unit, integration and end-to-end tests to catch issues before release.",
        "Wrote technical documentation, user guides and deployment documentation.",
        "Managed credential and password rotations to keep applications secure and available.",
        "Ran scheduled data refreshes and validated data accuracy for reporting.",
      ],
    },
    {
      title: "Software Engineer",
      org: "Accenture, Inc.",
      dates: "July 2021 – August 2022",
      bullets: [
        "Provided Level 2/Level 3 support for applications in production.",
        "Monitored application health, performance and availability in Datadog and resolved issues proactively.",
        "Investigated production incidents in ServiceNow, ran root cause analysis and met SLA targets.",
        "Managed user access provisioning and application configuration.",
      ],
    },
  ] satisfies Entry[],
  projectsIntro:
    "Four free web apps I built with Claude Code and deployed to production on Vercel, with code managed in Git and GitHub, a Supabase database, and Cloudflare Turnstile for bot protection. TheNexus is the platform that brings them together: one place to find every app and one account to use them all.",
  projects: [
    {
      name: "TheNexus",
      tagline: "platform for all my apps",
      url: "thenexus-sand.vercel.app",
      bullets: [
        "Built TheNexus as the home of my Claude Code apps, with a home page that lists each app with a short description and a link to open it.",
        "Built one shared account for all the apps: sign-up with a 6-digit email code, sign-in, sign-out and password reset.",
        "Added \"Continue with TheNexus\" single sign-on with an \"Allow access\" consent page that shows which app is asking and what it will see.",
        "Linked existing TheHunt and TheVault accounts by email so users keep their data when they move to one account.",
      ],
    },
    {
      name: "TheVault",
      tagline: "personal expense tracker",
      url: "thevault-theshaii.vercel.app",
      bullets: [
        "Reads uploaded receipts, bills and e-wallet screenshots or PDFs and pulls out merchant, date, total, category and due date for review.",
        "Warns about duplicate receipts, and supports manual entry, search and filters.",
        "Monthly dashboard, budgets, and settings for categories, currency and merchant rules.",
      ],
    },
    {
      name: "TheHunt",
      tagline: "job search workspace",
      url: "thehunt-eosin.vercel.app",
      bullets: [
        "Application tracker with a table view and a drag-and-drop board, with a timeline of every status change.",
        "Follow-up reminders, interview planning, a monthly calendar, and private storage for résumés and cover letters.",
        "CSV import, Excel export, calendar export, a dashboard with charts, and a printable CV builder.",
      ],
    },
    {
      name: "TheSight",
      tagline: "Excel to interactive dashboard",
      url: "thesightapp.vercel.app",
      bullets: [
        "Detects tables on every sheet of an Excel or CSV file, including pivot tables with titles, totals and filters, and suggests charts.",
        "Data stays on the user's computer. Dashboards have pages, resizable cards, page-wide filters and switchable layouts.",
        "Exports to a standalone web page, Excel, CSV, images or PDF, and also runs offline as a single downloadable file.",
      ],
    },
  ] satisfies Project[],
  skills: [
    { group: "AI-assisted development", items: "Claude Code (building, debugging and reviewing code with coding agents)" },
    { group: "Frontend", items: "HTML5, CSS3, JavaScript, TypeScript, React.js" },
    { group: "Backend", items: "ASP.NET Core, .NET, C#, RESTful APIs, Python" },
    { group: "Deployment and DevOps", items: "Vercel, Git, GitHub, Microsoft Azure, CI/CD" },
    { group: "Database", items: "Supabase, Microsoft SQL Server, stored procedures, data warehousing, ETL" },
    { group: "Security", items: "Cloudflare Turnstile, RBAC, audit logging, credential rotation" },
    { group: "Platforms", items: "WordPress, Qlik Cloud, Power BI" },
    { group: "Ways of working", items: "Agile, Scrum, Kanban, SDLC" },
  ],
  certifications: [
    "AI Coder: Complete Claude Code & Coding Agents Course · Udemy",
    "Microsoft Azure Fundamentals (AZ-900)",
    "Microsoft Power Platform Fundamentals (PL-900)",
    "Civil Service Commission · Professional",
    "Training: WordPress, Power BI, Qlik Cloud / Qlik Sense",
  ],
  education: [
    { title: "Diploma in Computer Science", org: "University of the Philippines Open University", dates: "December 2025" },
    { title: "Bachelor of Arts in Information Technology", org: "CAP College Foundation Inc.", dates: "April 2019" },
  ],
};
