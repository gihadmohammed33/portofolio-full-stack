'use client';

import React, { useState, useEffect } from 'react';

// ============================================================================
// CONFIGURATION: Replace '#' and '/assets/...' with your existing codebase URLs
// ============================================================================
const LINKS = {
  cvDownload: '/Gihad_Mohammed_CV.pdf', // Update with your existing CV path
  github: 'https://github.com/gihadmohammed33',
  linkedin: '#', // Replace with your existing LinkedIn URL
  email: 'gihadmohammed2024@gmail.com',
  phone: '01111898219',
};

const SKILL_CATEGORIES = [
  {
    title: 'Backend Development',
    badge: 'Primary Specialization',
    primary: true,
    description:
      'High-throughput APIs, real-time event architectures, authentication, and scalable service design.',
    skills: [
      'Node.js',
      'NestJS',
      'Express.js',
      'TypeScript',
      'JavaScript',
      'PHP',
      'Laravel',
      'REST APIs',
      'WebSockets',
      'WebRTC',
      'JWT',
      'RBAC',
    ],
  },
  {
    title: 'Frontend Development',
    primary: false,
    description:
      'Responsive, accessible, SSR/SSG web interfaces built with modern component architectures.',
    skills: ['React.js', 'Next.js', 'Angular', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    title: 'Databases & Caching',
    primary: false,
    description:
      'Relational schema modeling, query optimization, indexing, and in-memory caching.',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
  },
  {
    title: 'Cloud & DevOps',
    primary: false,
    description:
      'Containerized deployments, serverless cloud runtimes, and automated CI/CD pipelines.',
    skills: [
      'AWS',
      'Google Cloud Platform',
      'Cloud Run',
      'Cloud SQL',
      'Docker',
      'GitHub Actions',
      'CI/CD',
    ],
  },
];

const EXPERIENCE = [
  {
    role: 'Software Engineer',
    company: 'Eureka Digital',
    period: 'January 2023 – Present',
    type: 'Full-Time',
    highlights: [
      'Backend development and API integrations',
      'Node.js backend services',
      'Database optimization and Redis caching',
      'Laravel application development',
      'React frontend development',
      'AWS and GCP deployments',
      'AI-assisted engineering workflows',
    ],
    stack: ['Node.js', 'React.js', 'Laravel', 'Redis', 'AWS', 'GCP'],
  },
  {
    role: 'Contract Software Engineer',
    company: 'Xtreme Digital',
    period: 'January 2025 – October 2026',
    type: 'Contract',
    highlights: [
      'Node.js backend development and API integrations',
      'Laravel APIs',
      'Next.js applications',
      'Clean Architecture and Repository Pattern',
      'Client communication and production delivery',
    ],
    stack: ['Node.js', 'Next.js', 'Laravel', 'TypeScript', 'Clean Architecture'],
  },
  {
    role: 'Remote Software Engineer',
    company: 'FleeTour GmbH',
    period: 'June 2024 – December 2024',
    type: 'Remote • Berlin, Germany',
    highlights: [
      'Node.js and NestJS backend development',
      'TypeScript and PostgreSQL',
      'Real-time APIs and WebSockets',
      'Fleet tracking systems',
      'Authentication and RBAC',
      'CI/CD and automated testing',
    ],
    stack: ['Node.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'WebSockets', 'JWT/RBAC'],
  },
  {
    role: 'Freelance Software Engineer',
    company: 'Self-Employed',
    period: '2022 – Present',
    type: 'Remote',
    highlights: [
      'Full Stack application development',
      'Node.js backend and API development',
      'E-commerce and analytics applications',
      'Deployment and maintenance',
    ],
    stack: ['Node.js', 'React.js', 'Next.js', 'PostgreSQL', 'MySQL'],
  },
];

const PROJECTS = [
  {
    title: 'Reeka AI',
    category: 'Web & Mobile AI Platform',
    summary:
      'Multi-model AI web and mobile application featuring structured AI conversation workflows, side-by-side model comparison, research tools, and document processing.',
    highlights: [
      'Multi-model AI web and mobile application',
      'AI conversation workflows',
      'Model comparison and research tools',
      'Document processing',
      'Published on Google Play and Apple App Store',
    ],
    tech: ['Node.js', 'TypeScript', 'Next.js', 'AI Workflows', 'Document Processing'],
    screenshot: '/projects/reeka-ai.png', // Keep existing asset path
    links: {
      live: '#', // Preserve existing URL from your repo
      googlePlay: '#', // Preserve existing URL from your repo
      appStore: '#', // Preserve existing URL from your repo
    },
  },
  {
    title: 'Eureka Meet',
    category: 'Real-Time Video Conferencing',
    summary:
      'Real-time video conferencing platform engineered with low-latency WebRTC integration, supporting both instant rooms and scheduled meetings across web and mobile.',
    highlights: [
      'Real-time video conferencing application',
      'WebRTC integration',
      'Instant and scheduled meetings',
      'Published on Google Play and Apple App Store',
    ],
    tech: ['Node.js', 'WebRTC', 'WebSockets', 'React.js', 'REST APIs'],
    screenshot: '/projects/eureka-meet.png', // Keep existing asset path
    links: {
      live: '#', // Preserve existing URL from your repo
      googlePlay: '#', // Preserve existing URL from your repo
      appStore: '#', // Preserve existing URL from your repo
    },
  },
  {
    title: 'FleeTour',
    category: 'Real-Time Fleet Tracking SaaS',
    summary:
      'Enterprise fleet telemetry and live GPS tracking platform monitoring 200+ active vehicles over WebSockets with role-based access control and optimized PostgreSQL queries.',
    highlights: [
      'Real-time fleet tracking platform',
      'Node.js, NestJS, Angular, PostgreSQL',
      'WebSockets, JWT, RBAC',
      'Tracking for 200+ vehicles',
      'Backend performance optimization',
    ],
    tech: ['Node.js', 'NestJS', 'Angular', 'PostgreSQL', 'WebSockets', 'JWT', 'RBAC'],
    screenshot: '/projects/fleetour.png', // Keep existing asset path
    links: {
      live: '#', // Preserve existing URL from your repo
    },
  },
];

const AI_TOOLS = [
  {
    name: 'Claude Code',
    role: 'Agentic architecture refactoring & multi-file code generation',
  },
  {
    name: 'OpenAI Codex',
    role: 'Automated test generation & backend logic synthesis',
  },
  {
    name: 'Cursor',
    role: 'AI-native IDE workflow for rapid full-stack iteration',
  },
  {
    name: 'Windsurf',
    role: 'Context-aware codebase navigation & debugging',
  },
  {
    name: 'GitHub Copilot',
    role: 'Inline code completion & PR review acceleration',
  },
  {
    name: 'Gemini CLI',
    role: 'Terminal-native scripting, log analysis & DevOps automation',
  },
  {
    name: 'OpenCode',
    role: 'Open-source terminal coding agent workflows',
  },
  {
    name: 'Ollama / Local Models',
    role: 'Local LLM inference, privacy-first prototyping & RAG testing',
  },
];

export default function PortfolioPage() {
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'AI Engineering', href: '#ai-engineering' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* =====================================================================
          STICKY NAVIGATION BAR
      ===================================================================== */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-50/90 dark:bg-[#0B0F19]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a
            href="#"
            className="font-mono text-sm font-semibold tracking-tight text-slate-900 dark:text-white flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>gihad.dev</span>
          </a>

          {/* Desktop Nav */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle color theme"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
            >
              {darkMode ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <nav className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B0F19] px-6 py-4 flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-slate-700 dark:text-slate-300 py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1">
        {/* ===================================================================
            1. HERO SECTION
        =================================================================== */}
        <section className="max-w-6xl mx-auto px-6 pt-20 pb-24 md:pt-28 md:pb-32">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 space-y-6">
              {/* Positioning Pillars */}
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs uppercase tracking-wider">
                <span className="px-3 py-1 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 font-semibold">
                  FULL STACK SOFTWARE ENGINEER
                </span>
                <span className="px-3 py-1 rounded-md bg-slate-200/70 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-300/60 dark:border-slate-700/60">
                  3+ YEARS EXPERIENCE
                </span>
                <span className="px-3 py-1 rounded-md bg-slate-200/70 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-300/60 dark:border-slate-700/60">
                  NODE.JS BACKEND SPECIALIZATION
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-950 dark:text-white leading-[1.1]">
                Gihad Mohammed
              </h1>

              <p className="text-xl sm:text-2xl font-medium text-slate-700 dark:text-slate-300">
                Full Stack Software Engineer architecting scalable{' '}
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                  Node.js &amp; TypeScript
                </span>{' '}
                backends and modern web applications.
              </p>

              <p className="text-base text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                Designing reliable REST &amp; real-time WebSocket/WebRTC APIs, optimizing relational databases, and shipping production software across React, Next.js, AWS, and Google Cloud.
              </p>

              {/* Primary & Secondary Action Buttons */}
              <div className="pt-3 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="px-5 py-2.5 rounded-lg bg-slate-900 text-white dark:bg-emerald-500 dark:text-slate-950 font-semibold text-sm hover:opacity-90 transition-opacity"
                >
                  View Projects
                </a>
                <a
                  href={LINKS.cvDownload}
                  download
                  className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-medium text-sm hover:border-slate-400 dark:hover:border-slate-500 transition-colors"
                >
                  Download CV
                </a>
                <a
                  href="#contact"
                  className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-medium text-sm hover:border-slate-400 dark:hover:border-slate-500 transition-colors"
                >
                  Contact Me
                </a>
                <a
                  href={LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white text-sm font-mono transition-colors"
                >
                  GitHub ↗
                </a>
                <a
                  href={LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white text-sm font-mono transition-colors"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>

            {/* Technical Architecture Visual Card (Minimalist System Blueprint) */}
            <div className="lg:col-span-4">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111726] p-6 font-mono text-xs space-y-4 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                  <span className="text-slate-500 dark:text-slate-400">system.profile.ts</span>
                  <span className="text-emerald-600 dark:text-emerald-400">● Available</span>
                </div>

                <div className="space-y-2.5 text-slate-700 dark:text-slate-300 leading-relaxed">
                  <div>
                    <span className="text-slate-400">role:</span>{' '}
                    <span className="text-slate-950 dark:text-white font-semibold">
                      &quot;Full Stack Software Engineer&quot;
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400">experience:</span>{' '}
                    <span className="text-emerald-600 dark:text-emerald-400">&quot;3+ Years&quot;</span>
                  </div>
                  <div>
                    <span className="text-slate-400">coreBackend:</span> [
                    <div className="pl-4 text-slate-800 dark:text-slate-200">
                      &quot;Node.js&quot;, &quot;NestJS&quot;, &quot;Express.js&quot;,
                      <br />
                      &quot;TypeScript&quot;, &quot;PostgreSQL&quot;, &quot;Redis&quot;
                    </div>
                    ]
                  </div>
                  <div>
                    <span className="text-slate-400">realtime:</span> [
                    <span className="text-slate-800 dark:text-slate-200">
                      &quot;WebSockets&quot;, &quot;WebRTC&quot;
                    </span>
                    ]
                  </div>
                  <div>
                    <span className="text-slate-400">frontend:</span> [
                    <span className="text-slate-800 dark:text-slate-200">
                      &quot;React.js&quot;, &quot;Next.js&quot;, &quot;Angular&quot;
                    </span>
                    ]
                  </div>
                  <div>
                    <span className="text-slate-400">cloud:</span> [
                    <span className="text-slate-800 dark:text-slate-200">
                      &quot;AWS&quot;, &quot;GCP&quot;, &quot;Docker&quot;
                    </span>
                    ]
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            2. ABOUT ME
        =================================================================== */}
        <section
          id="about"
          className="border-t border-slate-200 dark:border-slate-800/80 py-20 bg-white dark:bg-[#0E1320]"
        >
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-12 gap-10">
            <div className="md:col-span-4">
              <p className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">
                01 / Overview
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
                About Me
              </h2>
            </div>

            <div className="md:col-span-8 space-y-5 text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
              <p>
                I&apos;m a Full Stack Software Engineer with 3+ years of experience building and delivering production-ready web, mobile, and AI-powered applications.
              </p>
              <p>
                My primary technical specialization is <strong className="font-semibold text-slate-950 dark:text-white">Node.js backend development</strong>, with experience in NestJS, Express.js, TypeScript, API architecture, database optimization, and real-time systems.
              </p>
              <p>
                I also build modern frontend applications using React and Next.js, and work with cloud infrastructure and AI-powered development workflows.
              </p>
              <p>
                I focus on building scalable, maintainable software, solving real engineering problems, and delivering reliable products from architecture to deployment.
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            3. TECHNICAL SKILLS (BACKEND EMPHASIZED)
        =================================================================== */}
        <section id="skills" className="border-t border-slate-200 dark:border-slate-800/80 py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-12">
              <p className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">
                02 / Stack &amp; Architecture
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
                Technical Skills
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {SKILL_CATEGORIES.map((category) => (
                <div
                  key={category.title}
                  className={`rounded-xl p-6 sm:p-8 border transition-colors ${
                    category.primary
                      ? 'md:col-span-2 bg-white dark:bg-[#111726] border-emerald-500/40 dark:border-emerald-500/30'
                      : 'bg-white dark:bg-[#111726] border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-950 dark:text-white">
                      {category.title}
                    </h3>
                    {category.badge && (
                      <span className="font-mono text-xs px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 font-medium">
                        {category.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-5">
                    {category.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`font-mono text-xs sm:text-sm px-3 py-1.5 rounded-md border ${
                          category.primary
                            ? 'bg-slate-50 dark:bg-[#0B0F19] border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-medium'
                            : 'bg-slate-50 dark:bg-[#0B0F19] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            4. PROFESSIONAL EXPERIENCE TIMELINE
        =================================================================== */}
        <section
          id="experience"
          className="border-t border-slate-200 dark:border-slate-800/80 py-20 bg-white dark:bg-[#0E1320]"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-12">
              <p className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">
                03 / Career History
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
                Professional Experience
              </h2>
            </div>

            <div className="relative border-l border-slate-200 dark:border-slate-800 ml-3 space-y-12">
              {EXPERIENCE.map((job) => (
                <div key={`${job.company}-${job.role}`} className="relative pl-8 sm:pl-10">
                  {/* Timeline Node */}
                  <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-white dark:ring-[#0E1320]" />

                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                        {job.role}
                      </h3>
                      <p className="text-base font-medium text-emerald-600 dark:text-emerald-400">
                        {job.company}{' '}
                        <span className="text-slate-400 dark:text-slate-500 font-normal">
                          • {job.type}
                        </span>
                      </p>
                    </div>
                    <span className="font-mono text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                      {job.period}
                    </span>
                  </div>

                  <ul className="space-y-2 text-sm sm:text-base text-slate-700 dark:text-slate-300 mb-4">
                    {job.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="text-emerald-500 mt-1.5 text-xs">▸</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {job.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            5. FEATURED PROJECTS
        =================================================================== */}
        <section id="projects" className="border-t border-slate-200 dark:border-slate-800/80 py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-12">
              <p className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">
                04 / Selected Production Work
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
                Featured Projects
              </h2>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {PROJECTS.map((project) => (
                <article
                  key={project.title}
                  className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111726] overflow-hidden flex flex-col justify-between hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
                >
                  <div>
                    {/* Screenshot Container */}
                    <div className="aspect-video bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 relative overflow-hidden flex items-center justify-center">
                      <img
                        src={project.screenshot}
                        alt={`${project.title} application preview`}
                        className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                        onError={(e) => {
                          // Clean fallback if local asset path needs mapping
                          (e.currentTarget as HTMLImageElement).style.display = 'none';
                        }}
                      />
                      <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
                        {project.title}
                      </span>
                    </div>

                    <div className="p-6">
                      <p className="font-mono text-xs text-emerald-600 dark:text-emerald-400 mb-1">
                        {project.category}
                      </p>
                      <h3 className="text-xl font-bold text-slate-950 dark:text-white mb-3">
                        {project.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                        {project.summary}
                      </p>

                      <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 mb-5">
                        {project.highlights.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <span className="text-emerald-500">•</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-100 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-4 text-xs font-mono">
                      {project.links.live && (
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 font-semibold"
                        >
                          Live App ↗
                        </a>
                      )}
                      {project.links.googlePlay && (
                        <a
                          href={project.links.googlePlay}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
                        >
                          Google Play ↗
                        </a>
                      )}
                      {project.links.appStore && (
                        <a
                          href={project.links.appStore}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
                        >
                          App Store ↗
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            6. AI-FIRST ENGINEERING
        =================================================================== */}
        <section
          id="ai-engineering"
          className="border-t border-slate-200 dark:border-slate-800/80 py-20 bg-white dark:bg-[#0E1320]"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl mb-12">
              <p className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">
                05 / Modern Development Velocity
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white mb-3">
                AI-First Engineering
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Integrating agentic coding tools, CLI assistants, and local LLM runtimes into daily software architecture, automated testing, and code review workflows to ship reliable production systems faster.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {AI_TOOLS.map((tool) => (
                <div
                  key={tool.name}
                  className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#111726]"
                >
                  <h3 className="font-mono text-sm font-semibold text-slate-950 dark:text-white mb-1.5">
                    {tool.name}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {tool.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            7. ACHIEVEMENTS & EDUCATION
        =================================================================== */}
        <section id="education" className="border-t border-slate-200 dark:border-slate-800/80 py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-12">
              <p className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">
                06 / Academic &amp; Competitive Foundation
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
                Achievements &amp; Education
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Education Card */}
              <div className="p-6 sm:p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111726]">
                <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                  Education • Graduated June 2023
                </span>
                <h3 className="text-xl font-bold text-slate-950 dark:text-white mt-1">
                  B.Sc. in Computer Science &amp; Artificial Intelligence
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 mb-4">
                  Helwan University — Cairo, Egypt
                </p>
                <div className="inline-flex items-center gap-3 font-mono text-xs px-3 py-1.5 rounded bg-slate-100 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200">
                  <span>GPA: 3.93 / 4.0</span>
                  <span>•</span>
                  <span>Top 10 in Graduating Class</span>
                </div>
              </div>

              {/* Competitive Programming & Mentorship Card */}
              <div className="p-6 sm:p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111726]">
                <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                  Competitive Programming &amp; Leadership
                </span>
                <h3 className="text-xl font-bold text-slate-950 dark:text-white mt-1 mb-4">
                  Algorithmic Problem Solving
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-500 mt-0.5">▸</span>
                    <span>
                      <strong>ICPC Egypt Qualification Round</strong> — Qualified 3 consecutive years (2021–2023)
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-500 mt-0.5">▸</span>
                    <span>
                      <strong>ACPC Girls</strong> (Africa &amp; Arab Collegiate Programming Contest) — 2021, 2022
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-500 mt-0.5">▸</span>
                    <span>
                      <strong>Problem Solving with C</strong> — Instructor, ACM Helwan University
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            8. CONTACT ME
        =================================================================== */}
        <section
          id="contact"
          className="border-t border-slate-200 dark:border-slate-800/80 py-20 bg-white dark:bg-[#0E1320]"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#111726] p-8 sm:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
              <div className="max-w-xl space-y-3">
                <p className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                  07 / Get In Touch
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
                  Let&apos;s build reliable, scalable software.
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
                  Open to international Full Stack &amp; Node.js Software Engineering roles, remote opportunities, and technical consulting.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
                <a
                  href={`mailto:${LINKS.email}`}
                  className="px-6 py-3 rounded-lg bg-slate-900 text-white dark:bg-emerald-500 dark:text-slate-950 font-semibold text-sm text-center hover:opacity-90 transition-opacity"
                >
                  {LINKS.email}
                </a>
                <div className="flex items-center justify-center gap-3">
                  <a
                    href={LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-mono text-center text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-500"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href={LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-mono text-center text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-500"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={LINKS.cvDownload}
                    download
                    className="flex-1 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-mono text-center text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-500"
                  >
                    CV PDF ↓
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =====================================================================
          FOOTER
      ===================================================================== */}
      <footer className="border-t border-slate-200 dark:border-slate-800/80 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400 font-mono">
          <p>© {new Date().getFullYear()} Gihad Mohammed. Full Stack Software Engineer.</p>
          <p>Cairo, Egypt • Node.js • TypeScript • React • Next.js</p>
        </div>
      </footer>
    </div>
  );
}
