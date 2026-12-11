/* ============================================================================
   PORTFOLIO DATA CONFIGURATION
   Edit this single object to update all copy, links, skills, projects,
   education, experience, and contact details across the portfolio.
   All placeholders requiring your real details are marked in [BRACKETS].
   ============================================================================ */

window.PORTFOLIO_DATA = {
  /* --------------------------------------------------------------------------
     1. BRAND & NAVIGATION
     -------------------------------------------------------------------------- */
  meta: {
    siteTitle: "Mayank Gohil — Developer Portfolio",
    description:
      "Portfolio of Mayank Gohil — Second-Year Computer Engineering Student at SVIT, Gujarat.",
    siteUrl: "[SITE_URL]",
    ogImage: "[OG_IMAGE_URL]",
  },

  brand: {
    logoText: "MAYANK.DEV",
    name: "Mayank Gohil",
    resumeUrl: "[RESUME_URL]",
  },

  navLinks: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],

  /* --------------------------------------------------------------------------
     2. HERO SECTION & CODE-CARD MOCKUP
     -------------------------------------------------------------------------- */
  hero: {
    badge: "OPEN TO INTERNSHIPS / FREELANCE",
    headlinePrefix: "I BUILD",
    headlineOutlined: "BOLD",
    headlineSuffix: "THINGS FOR THE WEB",
    intro:
      "Hi, I'm Mayank Gohil — Second-Year Computer Engineering Student at SVIT, Gujarat, building web applications, APIs, databases, and AI-integrated solutions.",
    primaryCta: { label: "View Projects", href: "#projects" },
    secondaryCta: { label: "Contact Me", href: "#contact" },
    codeMockup: {
      filename: "mayank.config.ts",
      lines: [
        { num: "01", code: 'const developer = {' },
        { num: "02", code: '  name: "Mayank Gohil",' },
        { num: "03", code: '  role: "Computer Engineering Student",' },
        { num: "04", code: '  location: "SVIT, Gujarat",' },
        { num: "05", code: '  focus: ["Frontend", "Backend", "AI & ML"],' },
        { num: "06", code: '  status: "OPEN_TO_OPPORTUNITIES",' },
        { num: "07", code: '  motto: "Problem-solving & continuous learning."' },
        { num: "08", code: '};' },
      ],
      footerStatus: "SECOND-YEAR CE STUDENT • SVIT, GUJARAT",
    },
  },

  /* --------------------------------------------------------------------------
     3. TECH STACK MARQUEE
     -------------------------------------------------------------------------- */
  marqueeTech: [
    "C",
    "C++",
    "Python",
    "Java",
    "PHP",
    "HTML",
    "CSS",
    "JavaScript",
    "Bootstrap",
    "React.js",
    "Node.js",
    "Express.js",
    "Flask",
    "REST APIs",
    "MySQL",
    "PostgreSQL",
    "Supabase",
    "SQL",
    "scikit-learn",
    "Git",
    "GitHub",
  ],

  /* --------------------------------------------------------------------------
     4. ABOUT ME SECTION (Before / Problem I Solve vs. How I Work)
     -------------------------------------------------------------------------- */
  about: {
    eyebrow: "ABOUT ME",
    heading: "ENGINEERING WITH CLARITY & CRAFT",
    bio: "I am a Second-Year Computer Engineering Student at SVIT, Gujarat, working across programming languages, full-stack web development, databases, and AI & Machine Learning fundamentals. I focus on problem-solving, debugging, teamwork, project development, and continuous learning.",
    location: "SVIT, Gujarat",
    currentFocus: "Second-Year Computer Engineering Student",
    problemCard: {
      label: "BEFORE / PROBLEM I SOLVE",
      title: "Cluttered UIs & fragile backends",
      points: [
        "Interfaces that look heavy, load slowly, or break on mobile viewports.",
        "Codebases with tangled state, poor accessibility, and undocumented APIs.",
        "Ideas stuck in notebooks because shipping feels over-engineered.",
      ],
    },
    workCard: {
      label: "HOW I WORK",
      title: "Structured systems, bold execution",
      points: [
        "Semantic, responsive UIs built mobile-first with WCAG AA contrast.",
        "Modular architecture, clean contracts, and measurable reliability.",
        "Rapid iteration from wireframe to deployed production build.",
      ],
    },
  },

  /* --------------------------------------------------------------------------
     5. SKILLS GRID (3 to 6 cards)
     -------------------------------------------------------------------------- */
  skills: {
    eyebrow: "TOOLKIT",
    heading: "SKILLS & CAPABILITIES",
    subheading: "Core technologies and engineering practices I use to take projects from concept to production.",
    items: [
      {
        icon: "lucide:layout",
        title: "Frontend Development",
        description:
          "Building responsive user interfaces and interactive web experiences with HTML, CSS, JavaScript, Bootstrap, and React.js.",
        tags: ["HTML", "CSS", "JavaScript", "Bootstrap", "React.js"],
      },
      {
        icon: "lucide:server",
        title: "Backend Development",
        description:
          "Developing server-side logic and structured API endpoints using Node.js, Express.js, Flask, and REST APIs.",
        tags: ["Node.js", "Express.js", "Flask", "REST APIs"],
      },
      {
        icon: "lucide:brain-circuit",
        title: "AI & Machine Learning",
        description:
          "Applying AI fundamentals, NLP basics, scikit-learn, and AI API integration in software projects.",
        tags: ["AI fundamentals", "NLP basics", "scikit-learn", "AI API integration"],
      },
      {
        icon: "lucide:database",
        title: "Databases",
        description:
          "Designing queries and managing application data with MySQL, PostgreSQL, Supabase, and SQL.",
        tags: ["MySQL", "PostgreSQL", "Supabase", "SQL"],
      },
      {
        icon: "lucide:git-branch",
        title: "Languages & Developer Tools",
        description:
          "Programming in C, C++, Python, Java, and PHP while managing codebases and collaboration with Git and GitHub.",
        tags: ["C", "C++", "Python", "Java", "PHP", "Git", "GitHub"],
      },
      {
        icon: "lucide:accessibility",
        title: "Core Skills",
        description:
          "Approaching engineering challenges through problem-solving, debugging, teamwork, project development, and continuous learning.",
        tags: ["Problem-solving", "Debugging", "Teamwork", "Project development", "Continuous learning"],
      },
    ],
  },

  /* --------------------------------------------------------------------------
     6. MY PROCESS (Dark 3-step section)
     -------------------------------------------------------------------------- */
  process: {
    eyebrow: "WORKFLOW",
    heading: "HOW AN IDEA BECOMES LIVE",
    steps: [
      {
        number: "01",
        title: "Understand",
        description:
          "Define the user problem, constraints, and core scope before touching a line of code.",
      },
      {
        number: "02",
        title: "Build",
        description:
          "Architect modular components, clean data flows, and accessible interfaces step by step.",
      },
      {
        number: "03",
        title: "Ship",
        description:
          "Test across viewports, polish edge cases, optimize performance, and deploy cleanly.",
      },
    ],
  },

  /* --------------------------------------------------------------------------
     7. FEATURED PROJECTS (3 cards: sage, raised yellow, dark)
     -------------------------------------------------------------------------- */
  projects: {
    eyebrow: "SELECTED WORK",
    heading: "FEATURED PROJECTS",
    subheading: "Selected web and AI applications with source repositories and live deployments.",
    items: [
      {
        variant: "sage",
        featured: false,
        tag: "WEB DEVELOPMENT",
        title: "Affiliate Marketing Website",
        description: "A web development project focused on affiliate marketing.",
        stack: [],
        imageAlt: "Affiliate Marketing Website application preview",
        demoUrl: "https://affiliate-marketing-website-red.vercel.app/",
        githubUrl: "https://github.com/mayank018-tech/affiliate-marketing-website",
      },
      {
        variant: "yellow",
        featured: true,
        tag: "AI APPLICATION",
        title: "AI News Summarizer",
        description:
          "An AI-powered application that helps users summarize news content into concise information.",
        stack: [],
        imageAlt: "AI News Summarizer application preview",
        demoUrl: "https://ai-news-summarizer-2-6s4e.onrender.com/",
        githubUrl: "https://github.com/mayank018-tech/AI-News-summarizer",
      },
      {
        variant: "dark",
        featured: false,
        tag: "WEB APPLICATION",
        title: "SVIT Attend-Hub",
        description:
          "A web application focused on attendance management for the SVIT community.",
        stack: [],
        imageAlt: "SVIT Attend-Hub application preview",
        demoUrl: "https://svit-attend-hub.vercel.app/",
        githubUrl: "https://github.com/nishant020208/svit-attend-hub",
      },
    ],
  },

  /* --------------------------------------------------------------------------
     8. EDUCATION, EXPERIENCE & ACHIEVEMENTS (Asymmetric cards)
     -------------------------------------------------------------------------- */
  experience: {
    eyebrow: "CREDENTIALS & MILESTONES",
    heading: "EDUCATION, EXPERIENCE & ACHIEVEMENTS",
    subheading: "Verified academic background and hackathon recognition.",
    cards: [
      {
        category: "EDUCATION",
        icon: "lucide:graduation-cap",
        title: "Second-Year Computer Engineering Student",
        organization: "SVIT, Gujarat",
        period: "Second Year",
        summary:
          "Second-Year Computer Engineering Student at SVIT, Gujarat, focused on project development, problem-solving, and continuous learning.",
      },
      {
        category: "EXPERIENCE",
        icon: "lucide:briefcase",
        title: "AI News Summarizer — Project Experience",
        organization: "AI Application Developer",
        period: "",
        summary:
          "Developed an AI-powered web application that summarizes news content into concise, easy-to-understand information.",
        demoUrl: "https://ai-news-summarizer-2-6s4e.onrender.com/",
        githubUrl: "https://github.com/mayank018-tech/AI-News-summarizer",
      },
      {
        category: "ACHIEVEMENT",
        icon: "lucide:award",
        title: "1st Prize Winner — GDG Hackfest 2026",
        organization: "GDG Hackfest 2026 • Team Hardreset",
        period: "2026",
        summary:
          "1st Prize Winner at GDG Hackfest 2026 for the SVIT ERP project with Team Hardreset.",
      },
    ],
  },

  /* --------------------------------------------------------------------------
     9. CONTACT / FINAL CTA & 10. SOCIALS
     -------------------------------------------------------------------------- */
  contact: {
    badge: "LET'S CONNECT",
    headlinePrefix: "LET'S BUILD",
    headlineOutlined: "SOMETHING BOLD",
    subtitle:
      "Have an internship opportunity, freelance brief, or collaboration idea? Reach out directly by email, LinkedIn, or the form below.",
    email: "mayankkumar.gohil6474@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/mayank-gohil-082914372/",
    formspreeEndpoint: "[FORMSPREE_ENDPOINT]", // e.g. "https://formspree.io/f/yourFormId" — falls back to mailto: if left as placeholder
  },

  footer: {
    shortBio:
      "Developer portfolio of Mayank Gohil — focused on clean architecture, expressive Neo-Brutalist UI, and dependable web software.",
    socials: [
      { label: "GitHub", icon: "lucide:github", url: "[GITHUB_URL]" },
      { label: "LinkedIn", icon: "lucide:linkedin", url: "https://www.linkedin.com/in/mayank-gohil-082914372/" },
      { label: "Twitter / X", icon: "lucide:twitter", url: "[TWITTER_X_URL]" },
      { label: "Email", icon: "lucide:mail", url: "mailto:mayankkumar.gohil6474@gmail.com" },
    ],
  },
};

