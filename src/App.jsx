import { useEffect, useRef, useState } from "react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Strengths", href: "#strengths" },
  { label: "Experience", href: "#experience" },
  { label: "Engineering Work", href: "#work" },
  { label: "Background", href: "#background" },
  { label: "Contact", href: "#contact" },
];
const technicalCertificates = [
  {
    title: "AWS Academy Introduction to Cloud",
    issuer: "AWS Training and Certification",
    year: "April 2022",
    thumbnail: "/certificates/aws-academy-introduction-to-cloud-thumb.jpg",
    image: "/certificates/aws-academy-introduction-to-cloud.jpg",
    verificationUrl: "https://www.credly.com/go/eRf8NGTg",
  },
  {
    title: "Advanced Web Development",
    issuer: "Coding Ninjas",
    year: "June 2021",
    thumbnail: "/certificates/advanced-web-development-thumb.jpg",
    image: "/certificates/advanced-web-development.jpg",
    verificationUrl:
      "https://certificate.codingninjas.com/verify/8b2b9513b64a93c6",
  },
  {
    title: "Object Oriented Programming in Java",
    issuer: "Coding Ninjas",
    year: "June 2021",
    thumbnail: "/certificates/oop-java-thumb.jpg",
    image: "/certificates/oop-java.jpg",
    verificationUrl:
      "https://certificate.codingninjas.com/verify/753fe0a4e3df2693",
  },
  {
    title: "Introduction to Python",
    issuer: "Coding Ninjas",
    year: "January 2021",
    thumbnail: "/certificates/introduction-to-python-thumb.jpg",
    image: "/certificates/introduction-to-python.jpg",
    verificationUrl:
      "https://students.codingninjas.com/verify/a5418189ba7e843c",
  },
];

const eventCertificates = [
  {
    title: "RRR to EnvironQuest",
    issuer: "Chitkara University · ISTE",
    year: "March 2023",
    thumbnail: "/certificates/rrr-environquest-thumb.jpg",
    image: "/certificates/rrr-environquest.jpg",
  },
  {
    title: "Five Days National Workshop on Energy Conversion and Storage Devices",
    issuer: "Chitkara University · ISTE",
    year: "July 2022",
    thumbnail: "/certificates/five-day-energy-thumb.jpg",
    image: "/certificates/five-day-energy.jpg",
  },
  {
    title: "ISTE Student Chapter Orientation",
    issuer: "Chitkara University · ISTE",
    year: "December 2021",
    thumbnail: "/certificates/iste-orientation-2021-thumb.jpg",
    image: "/certificates/iste-orientation-2021.jpg",
  },
  {
    title: "Five Days Hands-On Workshop on Patent Filing",
    issuer: "Chitkara University · ISTE",
    year: "October 2021",
    thumbnail: "/certificates/five-day-patent-thumb.jpg",
    image: "/certificates/five-day-patent.png",
  },
];

const strengths = [
  {
    title: "Integration Engineering",
    text: "Built and maintained 40+ third-party integrations across HRMS, CRM, file storage, knowledge, and project management platforms.",
  },
  {
    title: "Developer Tooling",
    text: "Built and maintained Truto's CLI as a full platform interface from the terminal, with the same capabilities as the dashboard plus LLM-powered integration and unified-mapping generation.",
  },
  {
    title: "Backend Systems & APIs",
    text: "Designed backend services, retrieval flows, and synchronization logic for production systems in fast-moving startup environments.",
  },
  {
    title: "AI Knowledge Systems",
    text: "Improved ingestion and permission-aware retrieval for workplace AI products, including a roughly 40% response-time reduction at Chat Aid.",
  },
  {
    title: "Evidence-Led Debugging",
    text: "Investigated customer and production issues with logs, provider APIs, and sandbox checks, then verified fixes before rollout.",
  },
  {
    title: "Startup Ownership",
    text: "Comfortable owning features end-to-end across architecture, implementation, production debugging, and collaborative rollout.",
  },
];

const experiences = [
  {
    role: "Senior Software Engineer",
    company: "Truto",
    period: "May 2026 - Nov 2026",
    summary:
      "At a unified API platform, I moved between developer experience, customer integrations, and the reliability of the core product.",
    bullets: [
      "Led Truto's CLI, a full platform interface with dashboard-equivalent capabilities. Added LLM-powered integration and mapping builders, schema discovery, safer apply previews, retries, and coverage checks.",
      "Expanded accounting API coverage by adding or deepening more than 900 mappings across providers such as NetSuite, QuickBooks, and Xero.",
      "Built 15+ backfill sync jobs for platforms including Salesforce, Jira, Slack, HubSpot, Microsoft Teams and Google Drive.",
      "Handled customer-specific integration requests, delivering tailored fixes and enhancements across sync workflows, NetSuite tax support, timezone handling, and provider-specific requirements.",
      "Shipped platform capabilities spanning tenant management, OAuth connection flows, and a customer-facing audit log.",
      "Resolved critical production issues, including a Slack OAuth refresh loop affecting 65 customer accounts and a Cloudflare D1 query-limit issue that disrupted the integrations catalogue."
    ],
  },
  {
    role: "Software Engineer",
    company: "Chat Aid",
    period: "Jun 2025 - Apr 2026",
    summary:
      "Worked on a workplace AI assistant, from data connectors and retrieval quality to admin controls and customer-facing fixes.",
    bullets: [
      "Built a queued Microsoft Teams sync with Graph APIs and OAuth, handling chats and channels while respecting source permissions.",
      "Replaced selected third-party connector paths with direct Notion, Confluence, and Microsoft integrations, reducing cost and improving control.",
      "Reduced AI answer response time by about 40% by filtering irrelevant documents earlier and tightening permission checks.",
      "Built admin-managed Q&A so teams could add trusted question-and-answer content without connecting an external integration; scoped each answer to the right user, team, or channel.",
      "Shipped a Dropbox–Zapier connection within hours for a new customer onboarding, and fixed production issues across Dropbox, Confluence, Zendesk, and AI workflows.",
    ],
  },
  {
    role: "Software Development Engineer 1",
    company: "Springworks",
    period: "Aug 2024 - May 2025",
    summary:
      "Built integrations and data pipelines for AI and enterprise workflow products across fast-moving requirements. Supported backend automation for backgorund verification workflows.",
    bullets: [
      "Automated campaign creation and verifier email initiation for AI-validated employment checks, eliminating 764 manual operations (about 45% of cases) within four days of release.",
      "Automated error-review task creation and assignment for 160+ daily errors, routing tasks to responsible agents and eliminating manual follow-ups.",
      "Built marketplace apps for Keka and Zoho People so customers could install and send employee data directly from their HR platform into SpringVerify.",
      "Helped grow the integration catalog past 40 providers across HR, CRM, ticketing, file storage, and knowledge tools.",
      "Reworked HubSpot document ingestion to sync changes incrementally, turning a roughly two-day run into 30–40 minutes.",
      "Streamlined redundant MongoDB writes, taking storage usage from 50 GB down to 7 GB.",
      "Worked with customer-facing teams on enterprise onboarding and integration setup issues.",
      "Fixed a multi-source ingestion bug that could expose one customer's data to another, strengthening customer data privacy.",
    ],
  },
  {
    role: "Software Development Engineer Intern",
    company: "Springworks",
    period: "Aug 2023 - Aug 2024",
    summary:
      "Joined the product engineering team and contributed to backend development, integrations, and AI-powered workplace products, including Trivia and Albus.",
    bullets: [
      "Earned an early full-time offer in May 2024 following strong internship performance.",
      "Standardized integration architecture, reducing new integration development time to 4-5 hours.",
      "Investigated and fixed a channel-archival bug that could delete historical Slack data.",
      "Built backend features and Slack Apps with Node.js, JavaScript and Slack Bolt.",
      "Introduced detailed test scenarios covering edge cases and unintended flow changes, helping catch regressions earlier.",
    ],
  },
];

const caseStudies = [
  {
    eyebrow: "Truto",
    meta: "Developer tooling",
    title: "Truto CLI & Developer Tooling",
    description:
      "Owned Truto's full platform interface from the terminal, with the same capabilities as its dashboard plus LLM-powered integration and unified-mapping generation.",
    chips: [
      "TypeScript",
      "Bun",
      "CLI Development",
      "Generative AI",
      "Developer Tools",
      "Automation",
      "Application Security",
    ],
    challenges: [
      "Discovering useful provider schemas and documentation across inconsistent APIs",
      "Generating and updating configurations without overwriting existing work",
      "Making AI-generated output reliable, verifiable, and safe to apply",
    ],
    approach: [
      "Built deeper schema and documentation discovery, plus AI-assisted integration and unified-mapping generation",
      "Introduced local ONNX embeddings, API retries, incremental generation, endpoint-matched coverage checks, and apply previews",
      "Fixed JSONata remote-code execution and documentation-fetch SSRF vulnerabilities",
    ],
    impact:
      "Owned the CLI through 34 releases, from v0.22.1 to v1.0.37, supporting integration development across the platform.",
  },
  {
    eyebrow: "Truto",
    meta: "Accounting integrations · 18 platforms",
    title: "Unified Accounting API Coverage",
    description:
      "Expanded Truto's unified accounting API by building new provider integrations and extending existing ones to support more accounting resources and customer workflows.",
    chips: [
      "REST APIs",
      "API Integrations",
      "Data Mapping",
      "Accounting Systems",
      "Sandbox Testing",
      "Data Synchronization",
    ],
    challenges: [
      "Provider APIs differed in resources, fields, authentication, and write behaviour",
      "Customer workflows required provider-specific handling for tax, incremental sync, and deleted records",
      "New mappings had to remain consistent with existing unified models",
    ],
    approach: [
      "Researched provider API behaviour and mapped supported data to unified accounting models",
      "Added coverage for eight new integrations and deepened eleven existing integrations including NetSuite, QuickBooks, Xero, Sage Intacct and Business Central",
      "Implemented and validated provider-specific mappings against their sandbox accounts.",
    ],
    impact:
      "Expanded accounting coverage across 18 new and existing provider integrations, including complex NetSuite tax and synchronization requirements.",
  },
  {
    eyebrow: "Truto",
    meta: "Backend + dashboard · Production feature",
    title: "Customer-Facing Audit Log",
    description:
      "Built a customer-facing audit log that gives administrators visibility into important account and platform activity through a searchable dashboard.",
    chips: [
      "Backend APIs",
      "Audit Logging",
      "Cloud Infrastructure",
      "Admin Tools",
      "Dashboard Development",
    ],
    challenges: [
      "Capturing relevant account and administrative events across backend workflows",
      "Making audit history useful without exposing unrelated activity",
      "Connecting event storage, API access, and the dashboard experience",
    ],
    approach: [
      "Implemented audit-event storage and backend API support",
      "Built the dashboard experience for administrators to review and search activity",
      "Documented event types and the audit-log workflow",
    ],
    impact:
      "The first phase of the customer-facing audit log shipped to production in November 2026.",
  },
  {
    eyebrow: "Springworks",
    meta: "40+ integrations",
    title: "Integration Platform",
    description:
      "Built and maintained integrations connecting enterprise applications to AI-powered workplace knowledge systems across HRMS, CRM, ticketing, collaboration, and file-storage platforms.",
    chips: [
      "Node.js",
      "API Integrations",
      "OAuth",
      "Pagination & Rate Limits",
      "Incremental Sync",
      "Data Pipelines",
      "Multi-Tenant Isolation",
    ],
    challenges: [
      "Handling different authentication, pagination, and rate-limiting behaviours across providers",
      "Synchronizing large volumes of changing documents efficiently",
      "Maintaining strict customer data isolation across ingestion workflows",
    ],
    approach: [
      "Built and maintained 40+ integrations, including Jira, Confluence, Notion, HubSpot, SharePoint, and Dropbox",
      "Standardized integration architecture, reducing the development time for new integrations to approximately 4–5 hours",
      "Introduced incremental ingestion and resolved cross-customer data-isolation issues",
    ],
    impact:
      "Reduced HubSpot ingestion time from 2 days to 30–40 minutes through incremental processing.",
  },
  {
    eyebrow: "Chat Aid",
    meta: "Microsoft Graph",
    title: "Microsoft Teams Integration",
    description:
      "Built the Microsoft Teams integration end-to-end, enabling an AI assistant to retrieve organizational knowledge from Teams conversations while respecting user permissions.",
    chips: [
      "Microsoft Graph APIs",
      "OAuth",
      "Webhooks",
      "Queue Workers",
      "Rate Limits",
      "Access Control",
    ],
    challenges: [
      "Handling Microsoft Graph API rate limits and asynchronous synchronization",
      "Keeping messages and conversations consistent across background sync workflows",
      "Ensuring private organizational content was accessible only to authorized users",
    ],
    approach: [
      "Integrated Microsoft Graph APIs and webhooks with OAuth authentication",
      "Built queue-based background synchronization for channels and chats",
      "Implemented permission-aware retrieval so results respected the requesting user's access",
    ],
    impact:
      "Enabled knowledge retrieval across public and private channels, group chats, and meeting chats with permission-aware access controls.",
  },
  {
    eyebrow: "Chat Aid",
    meta: "Admin Knowledge Control",
    title: "Admin-Provided Documentation and Scoped Answers",
    description:
      "Built a system that allowed admins to provide trusted question-answer documentation directly, without requiring access to their external tools, and control exactly who could access that knowledge.",
    chips: [
      "Node.js",
      "Access Control",
      "Authorization",
      "Scoped Data Access",
      "AI Knowledge Systems",
    ],
    challenges: [
      "Allowing admins to add trusted answers without the overhead of connecting external tools",
      "Scoping admin-provided knowledge to the right user, team, or channel",
      "Fixing overly broad answer visibility when users escalated incorrect AI responses",
    ],
    approach: [
      "Built admin workflows for creating structured question-answer knowledge inside the product",
      "Implemented access controls so knowledge could be targeted to a user, team, or channel",
      "Improved permission logic so admin-provided answers matched the actual sharing context",
    ],
  },
  {
    eyebrow: "Springworks",
    meta: "Employment verification · Workflow automation",
    title: "Automated Verification Workflow",
    description:
      "Automated employment-verification campaign initiation so AI-validated cases could progress without manual operational intervention.",
    chips: [
      "Node.js",
      "Workflow Automation",
      "Backend Systems",
      "Task Routing",
      "Operational Tooling",
    ],
    challenges: [
      "AI-validated checks still required manual campaign review and activation",
      "Manual steps delayed verifier communication and workflow progression",
      "Automation had to preserve the existing verification process and exception handling",
    ],
    approach: [
      "Automated campaign creation for eligible AI-validated employment checks",
      "Triggered verifier communication without requiring manual campaign activation",
      "Updated workflow progression to support automated handling of validated cases",
    ],
    impact:
      "Eliminated approximately 764 manual operations, around 45% of cases, within four days of release.",
  },
  {
    eyebrow: "Springworks",
    meta: "Error cases · Task automation",
    title: "Error Review Task System",
    description:
      "Connected verification error handling with the internal task-allocation system to automatically create and assign actionable review tasks.",
    chips: [
      "Node.js",
      "Workflow Automation",
      "Queue Systems",
      "Task Routing",
      "Operational Tooling",
    ],
    challenges: [
      "Quality-control errors were not consistently connected to actionable resolution tasks",
      "Teams relied on manual Slack follow-ups to get errors resolved",
      "Task ownership and availability affected the time required to resolve errors",
    ],
    approach: [
      "Integrated error handling with the internal task-allocation engine to create review tasks automatically",
      "Assigned tasks to responsible agents, with fallback routing based on availability",
      "Automated task lifecycle updates when errors were raised and subsequently resolved",
    ],
    impact:
      "Automated task routing for 160+ daily error cases, eliminating manual follow-ups and making ownership clearer for operational teams.",
  },
];

const skills = [
  {
    title: "Languages & Backend",
    layout: "wide",
    items: [
      "JavaScript",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Bun",
      "REST APIs",
      "GraphQL",
      "OAuth 2.0",
      "Webhooks",
      "API Integrations",
      "CLI Development",
      "Microservices",
    ],
  },
  {
    title: "Frontend",
    items: [
      "HTML",
      "CSS",
      "React.js",
      "Vue.js",
    ],
  },
  {
    title: "Databases & Caching",
    items: [
      "MongoDB",
      "MySQL",
      "PostgreSQL",
      "SQLite",
      "Redis",
      "Valkey",
    ],
  },
  {
    title: "Cloud & DevOps",
    layout: "wide",
    items: [
      "AWS Lambda",
      "AWS S3",
      "AWS SQS",
      "AWS CloudWatch",
      "Cloudflare Workers",
      "Cloudflare Durable Objects",
      "Cloudflare D1",
      "Cloudflare R2",
      "Docker",
      "GitHub Actions",
      "GitLab CI/CD",
      "Azure DevOps",
    ],
  },
    {
    title: "Developer Tools",
    layout: "wide",
    items: [
      "Git",
      "GitHub",
      "Cursor",
      "Claude",
      "Postman",
      "Zapier",
      "Mocha",
      "Portkey",
      "Redash",
      "Appsmith",
      "Sentry",
      "Slack Bolt",
    
    ],
  },
  {
    title: "AI & Automation",
    items: [
      "LLM Integration",
      "Prompt Engineering",
      "AI-powered Applications",
      "RAG",
      "Embeddings",
      "Semantic Search",
    ],
  },
];

const profileTags = [
  "Quality-Driven",
  "Evidence-Led",
  "Structured",
  "Team-Oriented",
];

const themeKey = "riya-portfolio-theme";

function getPreferredTheme() {
  if (typeof window === "undefined") {
    return "dark";
  }

  const savedTheme = window.localStorage.getItem(themeKey);
  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

function App() {
  const [theme, setTheme] = useState(getPreferredTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);
  const certificateDialogRef = useRef(null);
  const caseStudyDialogRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(themeKey, theme);
  }, [theme]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: light)");
    const savedTheme = window.localStorage.getItem(themeKey);

    if (savedTheme) {
      return undefined;
    }

    const handleChange = (event) => {
      setTheme(event.matches ? "light" : "dark");
    };

    media.addEventListener("change", handleChange);

    return () => media.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    const revealElements = new Set(document.querySelectorAll(".reveal"));
    let frameId = 0;

    const revealVisibleElements = () => {
      frameId = 0;
      const triggerHeight = window.innerHeight * 0.1;

      revealElements.forEach((element) => {
        const rect = element.getBoundingClientRect();
        const visibleHeight =
          Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);

        if (visibleHeight >= triggerHeight) {
          element.classList.add("is-visible");
          revealElements.delete(element);
        }
      });
    };

    const scheduleRevealCheck = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(revealVisibleElements);
      }
    };

    window.addEventListener("scroll", scheduleRevealCheck, { passive: true });
    window.addEventListener("resize", scheduleRevealCheck);
    scheduleRevealCheck();

    return () => {
      window.removeEventListener("scroll", scheduleRevealCheck);
      window.removeEventListener("resize", scheduleRevealCheck);
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  useEffect(() => {
    if (!selectedCertificate) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    certificateDialogRef.current?.querySelector(".certificate-modal-close")?.focus();

    const handleDialogKeydown = (event) => {
      if (event.key === "Escape") {
        setSelectedCertificate(null);
        return;
      }

      if (event.key === "Tab") {
        const focusable = certificateDialogRef.current?.querySelectorAll(
          'button:not([disabled]), a[href]'
        );
        if (!focusable?.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleDialogKeydown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleDialogKeydown);
      previousFocusRef.current?.focus?.();
    };
  }, [selectedCertificate]);

  useEffect(() => {
    if (!selectedCaseStudy) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    caseStudyDialogRef.current?.querySelector(".case-study-close")?.focus();

    const handleDialogKeydown = (event) => {
      if (event.key === "Escape") {
        setSelectedCaseStudy(null);
        return;
      }

      if (event.key === "Tab") {
        const focusable = caseStudyDialogRef.current?.querySelectorAll(
          'button:not([disabled]), a[href]'
        );
        if (!focusable?.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleDialogKeydown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleDialogKeydown);
      previousFocusRef.current?.focus?.();
    };
  }, [selectedCaseStudy]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };

  const closeMenu = () => setMenuOpen(false);

  const openCertificate = (certificate) => {
    previousFocusRef.current = document.activeElement;
    setSelectedCertificate(certificate);
  };

  const openCaseStudy = (project) => {
    previousFocusRef.current = document.activeElement;
    setSelectedCaseStudy(project);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          Riya Sethi
        </a>
        <div className={`topbar-actions ${menuOpen ? "is-open" : ""}`}>
          <nav
            className={`topnav ${menuOpen ? "is-open" : ""}`}
            aria-label="Primary"
          >
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
          </nav>
          <button className="theme-toggle" type="button" onClick={toggleTheme}>
            {theme === "dark" ? "Light" : "Dark"} Mode
          </button>
        </div>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
        </button>
      </header>

      <main id="home">
        <section className="hero panel reveal">
          <div className="hero-copy">
            <p className="eyebrow">Software Engineer</p>
            <h1>
              Solving real problems. Building reliable software. Automating
              workflows.
            </h1>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                View Engineering Work
              </a>
              <a className="button button-secondary" href="#contact">
                Get In Touch
              </a>
            </div>
          </div>
          <aside className="hero-card">
            <p className="card-label">Selected Impact</p>
            <ul className="focus-list">
              <li>900+ API mappings added or enhanced at Truto</li>
              <li>
                Built and managed 40+ enterprise integrations at Springworks
              </li>
              <li>
                Reduced AI Chatbot response time by ~40% through improvements to document
                filtering and permission checks
              </li>
              <li>Built AI knowledge systems with permissions and retrieval logic</li>
              <li>
                End-to-end ownership across design, implementation, production
                debugging, and reliability
              </li>
            </ul>
          </aside>
        </section>

        <section id="about" className="content-section reveal">
          <div className="section-heading">
            <p className="section-tag">01 / About</p>
            <h2>Taking features from problem to production.</h2>
          </div>
          <div className="grid-two about-grid">
            <article className="panel content-card">
              <p>
                I'm a software engineer who enjoys building products and solving
                complex engineering problems. My experience spans backend
                systems, third-party integrations, developer tooling,
                automation, and AI-powered applications.
              </p>
              <p>
                I've worked across the engineering lifecycle, from understanding
                requirements and designing solutions to implementation,
                deployment, and production debugging. I enjoy improving system
                reliability and building solutions that are practical,
                maintainable, and scalable.
              </p>
              <p>
                Working in startup environments has shaped how I build:
                structured, collaborative, and deeply focused on quality.
              </p>
              <div className="signature-block">
                <p className="detail-label">Personal Signature</p>
                <div className="trait-grid">
                  {profileTags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
            <article className="panel detail-stack">
              <div className="detail-group">
                <p className="detail-label">Core Stack</p>
                <p>
                  Node.js, TypeScript, JavaScript, Express.js, React, MongoDB,
                  SQL, Redis, AWS, Cloudflare
                </p>
              </div>
              <div className="detail-group">
                <p className="detail-label">Strength Areas</p>
                <p>
                  Backend Systems, API Integrations, Developer Tooling, CLI
                  Development, Automation, AI-Powered Applications, Production
                  Reliability
                </p>
              </div>
            </article>
          </div>
        </section>

        <section id="strengths" className="content-section reveal">
          <div className="section-heading">
            <p className="section-tag">02 / Strengths</p>
            <h2>Strengths across systems, tools, and product delivery.</h2>
          </div>
          <div className="card-grid">
            {strengths.map((strength, index) => (
              <article className="panel skill-card" key={strength.title}>
                <p className="skill-number">0{index + 1}</p>
                <h3>{strength.title}</h3>
                <p>{strength.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="content-section reveal">
          <div className="section-heading">
            <p className="section-tag">03 / Experience</p>
            <h2>
              Progress shaped by ownership, production learning, and teamwork.
            </h2>
          </div>
          <div className="timeline">
            {experiences.map((experience) => (
              <article
                className="panel timeline-card"
                key={`${experience.company}-${experience.period}`}
              >
                <div className="timeline-head">
                  <div>
                    <h3>
                      {experience.role} @ {experience.company}
                    </h3>
                    <p>{experience.period}</p>
                  </div>
                </div>
                <p>{experience.summary}</p>
                <ul>
                  {experience.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="work" className="content-section reveal">
          <div className="section-heading">
            <p className="section-tag">04 / Engineering Work</p>
            <h2>
              Case studies from the systems I have built and improved.
            </h2>
          </div>
          <div className="project-grid">
            {caseStudies.map((project) => (
              <article className="panel project-card" key={project.title}>
                <div className="project-topline">
                  <span>{project.eyebrow}</span>
                </div>
                <h3>{project.title}</h3>
                <p className="project-subtext">{project.description}</p>
                <div className="chip-row">
                  {project.chips.map((chip) => (
                    <span key={chip}>{chip}</span>
                  ))}
                </div>
                <button
                  className="project-link case-study-open"
                  type="button"
                  onClick={() => openCaseStudy(project)}
                >
                  View case study ↗
                </button>
              </article>
            ))}
          </div>
        </section>

        <section id="background" className="content-section reveal">
          <div className="section-heading">
            <p className="section-tag">05 / Background</p>
            <h2>Education, leadership, and recognition.</h2>
          </div>
          <div className="background-block">
            <div className="education-grid">
              <article className="panel education-card">
                <p className="detail-label education-card-label">Education</p>
                <div className="education-entry">
                  <div className="education-entry-heading">
                    <h3>Bachelor of Engineering in Computer Science</h3>
                    <p className="education-period">2020–2024</p>
                  </div>
                  <p className="education-school-location">
                    <strong>Chitkara University</strong> · Rajpura, India
                  </p>
                  <p className="education-result">
                    CGPA: <strong>9.84/10</strong>
                  </p>
                </div>
                <div className="education-entry">
                  <div className="education-entry-heading">
                    <h3>Senior Secondary Education, CBSE (12th Grade)</h3>
                    <p className="education-period">2019–2020</p>
                  </div>
                  <p className="education-school-location">
                    <strong>Sanatan Dharam Vidya Mandir School</strong> ·
                    Panipat, India
                  </p>
                  <p className="education-result">
                    Percentage: <strong>85%</strong>
                  </p>
                </div>
              </article>
            </div>
          </div>

          <div className="background-highlight-grid">
            <article className="panel leadership-card">
              <p className="detail-label">Leadership · Indian Society for Technical Education, Chitkara University</p>
              <ol className="leadership-timeline">
                <li className="leadership-entry leadership-entry-featured">
                  <div className="leadership-entry-head">
                    <h3>President</h3>
                    <span>Jul 2022–Jul 2023</span>
                  </div>
                  <ul>
                    <li>
                      Led a 30+ member technical society and organized 15+ events
                      and workshops reaching 500+ students.
                    </li>
                    <li>
                      Led event planning, team coordination, promotions, faculty
                      collaboration, and speaker outreach.
                    </li>
                    <li>
                      Mentored team members and emerging leads to support smooth
                      delivery and continuity.
                    </li>
                  </ul>
                </li>
                <li className="leadership-entry">
                  <div className="leadership-entry-head">
                    <h3>Senior Executive</h3>
                    <span>Mar 2022–Jun 2022</span>
                  </div>
                  <ul>
                    <li>
                      Coordinated on-site event flow, student movement,
                      discipline, and crowd management.
                    </li>
                    <li>
                      Handled stage and backstage logistics, speaker assistance,
                      and volunteer assignments.
                    </li>
                  </ul>
                </li>
                <li className="leadership-entry">
                  <div className="leadership-entry-head">
                    <h3>Database Head</h3>
                    <span>Nov 2021–Feb 2022</span>
                  </div>
                  <ul>
                    <li>
                      Maintained registration, participant, attendance, and
                      feedback records.
                    </li>
                    <li>
                      Coordinated certificate preparation and distribution,
                      keeping participant and event records accurate.
                    </li>
                  </ul>
                </li>
              </ol>
            </article>
            <article className="panel award-card">
              <div className="award-card-layout">
                <div className="award-copy">
                  <p className="detail-label">Awards &amp; Recognition</p>
                  <h3>ISTE Best Student Award 2023</h3>
                  <p>
                    Presented at the ISTE Student Convention 2023, GNA University,
                    Punjab.
                  </p>
                </div>
                <button
                  className="certificate-preview-trigger award-certificate-preview"
                  type="button"
                  onClick={() =>
                    openCertificate({
                      title: "ISTE Best Student Award 2023",
                      image: "/certificates/iste-best-student.jpg",
                    })
                  }
                  aria-label="Preview ISTE Best Student Award 2023 certificate"
                >
                  <img
                    src="/certificates/iste-best-student-thumb.jpg"
                    alt="ISTE Best Student Award 2023 certificate thumbnail"
                    loading="lazy"
                  />
                  <span>View certificate</span>
                </button>
              </div>
            </article>
          </div>

          <div className="background-block certificates-block">
            <article className="panel certificate-collection-card">
              <p className="detail-label certificate-collection-label">
                Certificates
              </p>
              <div className="certificate-categories">
                <section className="certificate-category-section">
                  <div className="certificate-category-heading">
                    <h3>Technical Learning</h3>
                  </div>
                  <div className="certificate-gallery">
                    {technicalCertificates.map((certificate) => (
                      <CertificateTile
                        certificate={certificate}
                        key={certificate.title}
                        onPreview={openCertificate}
                      />
                    ))}
                  </div>
                </section>
                <section className="certificate-category-section">
                  <div className="certificate-category-heading">
                    <h3>Event Organisation &amp; Leadership</h3>
                  </div>
                  <div className="certificate-gallery">
                    {eventCertificates.map((certificate) => (
                      <CertificateTile
                        certificate={certificate}
                        key={certificate.title}
                        onPreview={openCertificate}
                      />
                    ))}
                  </div>
                </section>
              </div>
            </article>
          </div>
        </section>

        <section className="content-section reveal">
          <div className="section-heading">
            <p className="section-tag">06 / Toolkit</p>
            <h2>Tools I use to build and support software.</h2>
          </div>
          <div className="tool-columns">
            {skills.map((group) => (
              <article
                className={`panel tool-card ${
                  group.layout === "wide" ? "tool-card-wide" : ""
                }`}
                key={group.title}
              >
                <h3>{group.title}</h3>
                <ul
                  className={
                    group.layout === "wide"
                      ? "tool-card-list tool-card-list-columns"
                      : "tool-card-list"
                  }
                >
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="content-section reveal">
          <article className="panel contact-panel">
            <p className="section-tag">07 / Contact</p>
            <h2>
              Looking for someone who builds dependable systems with care?
            </h2>
            <p>
              I enjoy working on backend platforms, integrations, workflow
              automation, and AI-driven products with collaborative teams.
            </p>
            <div className="contact-links">
              <a href="mailto:riyasethi721@gmail.com">riyasethi721@gmail.com</a>
              <a
                href="https://www.linkedin.com/in/riyasethi13/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/riyasethi"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a
                href="https://flowcv.com/resume/l8jwaspqcs"
                target="_blank"
                rel="noreferrer"
              >
                Resume
              </a>
            </div>
          </article>
        </section>
      </main>

      {selectedCertificate && (
        <div
          className="certificate-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedCertificate(null);
            }
          }}
        >
          <section
            className="certificate-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            ref={certificateDialogRef}
          >
            <div className="certificate-modal-header">
              <h2 id="certificate-modal-title">{selectedCertificate.title}</h2>
              <button
                className="certificate-modal-close"
                type="button"
                onClick={() => setSelectedCertificate(null)}
                aria-label="Close certificate preview"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <img
              className="certificate-modal-image"
              src={selectedCertificate.image}
              alt={`${selectedCertificate.title} certificate`}
            />
          </section>
        </div>
      )}

      {selectedCaseStudy && (
        <div
          className="certificate-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedCaseStudy(null);
            }
          }}
        >
          <section
            className="case-study-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-modal-title"
            ref={caseStudyDialogRef}
          >
            <div className="certificate-modal-header case-study-modal-header">
              <div>
                <p className="project-topline">{selectedCaseStudy.eyebrow}</p>
                <h2 id="case-study-modal-title">{selectedCaseStudy.title}</h2>
              </div>
              <button
                className="certificate-modal-close case-study-close"
                type="button"
                onClick={() => setSelectedCaseStudy(null)}
                aria-label="Close case study"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <div className="case-study-modal-content">
              <section className="case-study-overview">
                <p className="detail-label">Overview</p>
                <p>{selectedCaseStudy.description}</p>
              </section>
              <div className="case-study-detail-grid">
                <section className="case-study-detail">
                  <p className="detail-label">Engineering Challenges</p>
                  <ul>
                    {selectedCaseStudy.challenges.map((challenge) => (
                      <li key={challenge}>{challenge}</li>
                    ))}
                  </ul>
                </section>
                <section className="case-study-detail">
                  <p className="detail-label">Approach</p>
                  <ul>
                    {selectedCaseStudy.approach.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              </div>
              {selectedCaseStudy.impact && (
                <section className="case-study-impact">
                  <p className="detail-label">Impact</p>
                  <p>{selectedCaseStudy.impact}</p>
                </section>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

function CertificateTile({ certificate, onPreview }) {
  return (
    <article className="certificate-tile">
      <div className="certificate-tile-copy">
        <span className="certificate-tile-title">{certificate.title}</span>
        <span className="certificate-tile-meta">
          {certificate.issuer} · {certificate.year}
          {certificate.verificationUrl && (
            <>
              {" · "}
              <a
                className="certificate-verification-link"
                href={certificate.verificationUrl}
                target="_blank"
                rel="noreferrer"
              >
                Verify ↗
              </a>
            </>
          )}
        </span>
      </div>
      <button
        className="certificate-thumbnail-preview"
        type="button"
        onClick={() => onPreview(certificate)}
        aria-label={`Preview ${certificate.title} certificate`}
      >
        <span className="certificate-thumbnail-wrap">
          <img src={certificate.thumbnail} alt="" loading="lazy" />
          <span className="certificate-thumbnail-hint">Preview</span>
        </span>
      </button>
    </article>
  );
}

export default App;
