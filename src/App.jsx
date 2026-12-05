import { useEffect, useState } from "react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Strengths", href: "#strengths" },
  { label: "Experience", href: "#experience" },
  { label: "Background", href: "#background" },
  { label: "Engineering Work", href: "#work" },
  { label: "Contact", href: "#contact" },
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
      "Built 15+ reusable historical backfill jobs and resolved provider-specific sync issues, including NetSuite tax support and timezone boundaries.",
      "Shipped platform capabilities spanning tenant management, OAuth connection flows, and a customer-facing audit log.",
      "Diagnosed a Slack reconnect loop affecting 65 customer accounts and restored the integrations catalogue after hitting a D1 query limit.",
      "Found and fixed CLI security flaws involving JSONata code execution and server-side request forgery (SSRF).",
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
      "Built integrations and data pipelines for AI and enterprise workflow products across fast-moving requirements. Supported backend automation for backgorung verification workflows.",
    bullets: [
      "Helped grow the integration catalog past 40 providers across HR, CRM, ticketing, file storage, and knowledge tools.",
      "Automated campaign initiation for AI-validated employment checks, removing 764 manual operations (about 45% of cases) within four days of release.",
      "Connected verification errors to task allocation, routing work for 160+ daily cases to the responsible agent and cutting manual follow-ups.",
      "Unblocked operations with controlled billing-review status overrides and automatic assignment of processed verification emails to the right team.",
      "Built marketplace apps for Keka and Zoho People so customers could install the integrations directly from their HR platform and send employee data into SpringVerify",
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
      "Joined the product engineering team and contributed to Trivia and Albus, Springworks' AI-powered workplace knowledge assistant.",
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
      "Node.js",
      "Generative AI",
      "API Development",
      "Developer Tools",
      "Automation",
      "Security Engineering",
    ],
    challenges: [
      "Discovering useful provider schemas and documentation across inconsistent APIs",
      "Adding methods without overwriting existing integration configuration",
      "Making generated output safer and more reliable to apply",
    ],
    approach: [
      "Built schema and documentation discovery, LLM-powered unified-mapping generation, and local embedding-based references",
      "Added incremental generation, transient API retries, endpoint-matched coverage checks, and apply previews",
      "Addressed JSONata code-execution and documentation-fetch SSRF risks",
    ],
    impact:
      "Released several CLI versions and supported integration development across the Truto platform.",
  },
  {
    eyebrow: "Truto",
    meta: "900+ accounting mappings",
    title: "Unified Accounting API Coverage",
    description:
      "Expanded accounting coverage by researching provider APIs and adding or deepening unified data mappings across new and existing integrations.",
    chips: [
      "REST APIs",
      "Accounting Integrations",
      "Data Mapping",
      "Sandbox Testing",
      "Data Synchronization"    ],
    challenges: [
      "Provider APIs differed in available resources, fields, and write behaviour",
      "Customer workflows depended on provider-specific details such as tax, sync windows, and deleted records",
      "Coverage needed to grow without breaking existing mappings",
    ],
    approach: [
      "Researched provider API behaviour and mapped supported data to unified accounting models",
      "Added coverage for eight new integrations and deepened eleven existing integrations",
      "Implemented each provider's unified API mappings and validated them against its sandbox account.",
    ],
    impact:
      "Added or enhanced 900+ data mappings, broadening accounting coverage across the unified API.",
  },
  {
    eyebrow: "Truto",
    meta: "Backend + dashboard",
    title: "Customer-Facing Audit Log",
    description:
      "Built an audit-log feature that helps administrators review important account and platform activity from a searchable dashboard.",
    chips: [
      "Backend APIs",
      "Cloud Infrastructure",
      "Audit Logging",
      "Admin Tools",
      "Search & Export",
    ],
    challenges: [
      "Capturing account and administrative events across backend flows",
      "Making audit history useful to admins without exposing unrelated activity",
      "Connecting persistent storage, filters, export, and documentation",
    ],
    approach: [
      "Added audit-event storage and API support",
      "Built a searchable and filterable dashboard page with CSV export",
      "Documented the event types and audit-log workflow",
    ],
    impact:
      "The first phase shipped to production in November 2026.",
  },
  {
    eyebrow: "Springworks",
    meta: "40+ Integrations",
    title: "Integration Platform",
    description:
      "Built and maintained integrations connecting enterprise tools with AI knowledge systems across HRMS, CRM, knowledge base, and file storage platforms including Jira, Confluence, Notion, HubSpot, SharePoint and Dropbox.",
    chips: [
      "OAuth",
      "Pagination",
      "Rate Limits",
      "Sync Pipelines",
      "Multi-Tenant Isolation",
    ],
    challenges: [
      "Handling different OAuth patterns across providers",
      "Managing pagination, rate limits, and large-scale data synchronization",
      "Ensuring strict multi-tenant data isolation across ingestion flows",
    ],
    approach: [
      "Designed a modular architecture separating auth, data retrieval, sync, and AI ingestion",
      "Standardized integration patterns, reducing duplication and enabling new integrations to be built in 4–5 hours.",
      "Introduced incremental sync so only updated data was processed",
    ],
  },
  {
    eyebrow: "Chat Aid",
    meta: "Microsoft Graph",
    title: "Microsoft Teams Integration",
    description:
      "Built the Microsoft Teams integration that enabled the AI assistant to retrieve knowledge from Teams messages across private channels, public channels, group chats, and meeting chats, while enforcing strict permission controls to ensure data from private sources is only accessible to authorized users.",
    chips: [
      "Microsoft Graph APIs",
      "OAuth",
      "Queue Workers",
      "Rate Limits",
      "Incremental Sync",
      "Permission Management",
    ],
    challenges: [
      "Handling Microsoft Graph API rate limits reliably",
      "Keeping message synchronization consistent in background processing",
      "Ensuring permission-aware retrieval for enterprise data security",
    ],
    approach: [
      "Integrated Microsoft Graph APIs with OAuth authentication",
      "Built background workers to synchronize messages and files asynchronously",
      "Added permission checks so retrieved content matched user access rules",
    ],
  },
  {
    eyebrow: "Chat Aid",
    meta: "Admin Knowledge Control",
    title: "Admin-Provided Documentation and Scoped Answers",
    description:
      "Built a system that allowed admins to provide trusted question-answer documentation directly, without requiring access to their external tools, and control exactly who could access that knowledge.",
    chips: [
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
    eyebrow: "Springworks Freelance",
    meta: "Verification Automation",
    title: "Automated Verification Workflow",
    description:
      "Designed backend automation for employment verification workflows, enabling AI-validated cases to progress without manual intervention and eliminating ~764 manual operations (~45% of cases) within 4 days of release.",
    chips: ["Workflow Automation", "Task Routing", "Operational Tooling"],
    challenges: [
      "Manual review steps were slowing down otherwise straightforward workflows",
      "Operational teams needed clearer routing and review paths when exceptions happened",
      "Automation had to support internal productivity without breaking verification flow correctness",
    ],
    approach: [
      "Built automation for employment verification workflow progression",
      "Implemented task routing and error review flows for operational teams",
      "Improved internal tooling to reduce repetitive processing work and clarify next actions",
    ],
  },
  {
    eyebrow: "Springworks Freelance",
    meta: "Workflow Automation",
    title: "Error Review Task System",
    description:
      "Built an automated error review task system that creates and assigns resolution tasks whenever verification errors are raised, eliminating manual follow-ups and improving turnaround for 160+ daily error cases.",
    chips: [
      "Task Allocation",
      "Workflow Automation",
      "Queue Systems",
      "Operational Tooling",
    ],
    challenges: [
      "Errors raised by QC teams were not tied to actionable tasks, leading to delays in resolution",
      "Teams relied on manual Slack follow-ups to get errors fixed, creating inefficiencies",
      "QC workflows were blocked since tasks could not be completed until errors were resolved",
    ],
    approach: [
      "Integrated error handling with the internal task allocation system to automatically create review tasks",
      "Implemented assignment logic based on agent availability, routing tasks to the responsible user or fallback team members",
      "Automated task lifecycle by closing reporter tasks on error creation and restoring them once the error was resolved",
    ],
  },
];

const skills = [
  {
    title: "Backend",
    items: ["Node.js", "TypeScript", "Express", "Java", "REST APIs", "GraphQL", "OAuth", "Webhooks", "Microservices"],
  },
  {
    title: "Data",
    items: ["MongoDB", "MySQL", "PostgreSQL", "SQLite", "Redis", "Valkey"],
  },
  {
    title: "Cloud & Ops",
    items: [
      "AWS Lambda",
      "AWS ECS",
      "AWS S3",
      "AWS SQS",
      "AWS CloudWatch",
      "Cloudflare Workers",
      "Durable Objects",
      "Cloudflare D1",
      "Cloudflare R2",
      "Docker",
      "Azure DevOps",
      "Gitlab CI/CD",
      "GitHub CI/CD",
      "Sentry",
    ],
  },
  {
    title: "AI & Product Tools",
    items: [
      "ONNX & Embeddings",
      "Semantic Search",
      "AI Retrieval",
      "Redash",
      "Appsmith",
      "Integrations & Automation",
    ],
  },
];

const profileTags = [
  "Quality-Driven",
  "Reliable",
  "Evidence-Led",
  "Structured",
  "Team-Oriented",
];

const principles = [
  {
    title: "Reliability First",
    text: "Software should behave predictably under failure. I think carefully about edge cases like API limits, inconsistent external data, and partial failures.",
  },
  {
    title: "Simplicity",
    text: "I prefer architectures that teams can understand, maintain, and extend without unnecessary complexity.",
  },
  {
    title: "Automation",
    text: "I value automation when it clearly reduces repetitive work and improves team efficiency, but only when it keeps systems understandable and reliable.",
  },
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
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 },
    );

    const revealElements = document.querySelectorAll(".reveal");
    revealElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };

  const closeMenu = () => setMenuOpen(false);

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
            <h1>Solving real problems. Building reliable software. Automating workflows.</h1>
            <p className="hero-text">
              I build and improve product features, integrations, and AI-powered workflows that help teams move faster with confidence.
            </p>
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
              <li>
                900+ accounting APIs mappings added or enhanced at Truto
              </li>
              <li>Built and managed 40+ enterprise integrations at Springworks</li>
              <li>
                AI retrieval response time reduced by about 40% at Chat Aid
              </li>
               <li>AI knowledge systems with permissions and retrieval logic</li>
              <li>
                Ownership across designing, shipping, debugging, and reliability in small
                teams
              </li>
            </ul>
          </aside>
        </section>

        <section className="intro-grid reveal">
          <article className="panel intro-card">
            <p className="section-tag">01 / About</p>
            <h2>Taking features from problem to production.</h2>
            <p>
              I enjoy building systems that remain reliable under real-world
              constraints. My work is centered on integrations, backend
              services, and AI knowledge systems that connect tools, data, and
              people in useful ways.
            </p>
          </article>
          <article className="panel intro-card signature-card">
            <p className="section-tag">Personal Signature</p>
            <div className="trait-grid">
              {profileTags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        </section>

        <section id="about" className="content-section reveal">
          <div className="section-heading">
            <p className="section-tag">02 / Profile</p>
            <h2>
              Building useful software across systems, tools, and workflows.
            </h2>
          </div>
          <div className="grid-two">
            <article className="panel content-card">
              <p>
                I am a software engineer who has taken product features from
                implementation through rollout and production support. My
                experience includes Node.js, integrations, automation systems,
                and AI-powered knowledge platforms. Working in startup
                environments has shaped how I build: structured, collaborative,
                and deeply focused on quality.
              </p>
              <p>
                I like untangling complex moving parts, improving reliability,
                and turning messy workflows into systems that are easier for
                teams to trust and maintain.
              </p>
            </article>
            <article className="panel detail-stack">
              <div>
                <p className="detail-label">Core Stack</p>
                <p>Node.js, Express, MongoDB, MySQL, Redis</p>
              </div>
              <div>
                <p className="detail-label">Strength Areas</p>
                <p>
                  APIs, Integrations, Enterprise Permissions, AI Pipelines,
                  Background Processing
                </p>
              </div>
              <div>
                <p className="detail-label">Work Style</p>
                <p>
                  Collaborative, detail-conscious, evidence-led debugging, and production-minded engineering
                </p>
              </div>
            </article>
          </div>
        </section>

        <section id="strengths" className="content-section reveal">
          <div className="section-heading">
            <p className="section-tag">03 / Strengths</p>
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
            <p className="section-tag">04 / Experience</p>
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
                    <h3>{experience.role}</h3>
                    <p>{experience.company}</p>
                  </div>
                  <span>{experience.period}</span>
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

        <section id="background" className="content-section reveal">
          <div className="section-heading">
            <p className="section-tag">05 / Background</p>
            <h2>Education, leadership, and recognition.</h2>
          </div>
          <div className="grid-two">
            <article className="panel content-card">
              <p className="detail-label">Education</p>
              <div className="case-study-block">
                <h3>Bachelor of Engineering in Computer Science</h3>
                <p>Chitkara University · Rajpura, Punjab, India</p>
                <p className="project-subtext">2020–2024 · CGPA 9.84/10</p>
              </div>
              <div className="case-study-block">
                <h3>12th Class</h3>
                <p>Sanatan Dharam Vidya Mandir School · Panipat, Haryana, India</p>
                <p className="project-subtext">2019–2020</p>
              </div>
            </article>
            <article className="panel content-card">
              <p className="detail-label">Positions of Responsibility · ISTE, Chitkara University</p>
              <div className="case-study-block">
                <h3>President</h3>
                <p className="project-subtext">Jul 2022–Jul 2023</p>
                <ul>
                  <li>Led a 30+ member technical society and organized 15+ events and workshops reaching 500+ students.</li>
                  <li>Led event planning, team coordination, promotions, faculty collaboration, and speaker outreach.</li>
                  <li>Mentored team members and emerging leads to support smooth delivery and continuity.</li>
                </ul>
              </div>
              <div className="case-study-block">
                <h3>Senior Executive</h3>
                <p className="project-subtext">Mar 2022–Jun 2022</p>
                <ul>
                  <li>Coordinated on-site event flow, student movement, discipline, and crowd management.</li>
                  <li>Handled stage and backstage logistics, speaker assistance, and volunteer assignments.</li>
                </ul>
              </div>
              <div className="case-study-block">
                <h3>Database Head</h3>
                <p className="project-subtext">Nov 2021–Feb 2022</p>
                <ul>
                  <li>Maintained registration, participant, attendance, and feedback records.</li>
                  <li>Coordinated certificate preparation and distribution, keeping participant and event records accurate.</li>
                </ul>
              </div>
            </article>
          </div>
          <div className="grid-two credential-grid">
            <article className="panel content-card">
              <p className="detail-label">Award</p>
              <div className="case-study-block">
                <h3>ISTE Best Student Award 2023</h3>
                <p>Presented at the ISTE Student Convention 2023, GNA University, Punjab.</p>
                <p className="certificate-note">Certificate link to be added.</p>
              </div>
            </article>
            <article className="panel content-card">
              <p className="detail-label">Certificates</p>
              <div className="case-study-block">
                <h3>Organising</h3>
                <ul className="certificate-list">
                  <li>RRR to EnvironQuest · Mar 2023 <span>(link to be updated)</span></li>
                  <li>Five Days National Workshop · Jul 2022 <span>(link to be updated)</span></li>
                  <li>ISTE Orientation 2021 · Dec 2021 <span>(link to be updated)</span></li>
                </ul>
              </div>
              <div className="case-study-block">
                <h3>Learning</h3>
                <ul className="certificate-list">
                  <li>
                    <a className="certificate-link" href="https://ninjasfiles.s3.amazonaws.com/certificate141048825e6286a411998362029b7d04d95c641.pdf" target="_blank" rel="noreferrer">Coding Ninjas · Advanced Web Development</a> · Jun 2021
                  </li>
                  <li>
                    <a className="certificate-link" href="https://ninjasfiles.s3.amazonaws.com/certificate14082542d792014eae3bde5809a0a3ac946553b.pdf" target="_blank" rel="noreferrer">Coding Ninjas · Object Oriented Programming in Java</a> · Jun 2021
                  </li>
                </ul>
              </div>
            </article>
          </div>
        </section>

        <section id="work" className="content-section reveal">
          <div className="section-heading">
            <p className="section-tag">06 / Engineering Work</p>
            <h2>
              Case studies from the features, tools, and systems I have built and improved.
            </h2>
          </div>
          <div className="project-grid">
            {caseStudies.map((project) => (
              <article
                className={`panel project-card ${project.featured ? "featured-project" : ""} ${
                  project.placeholder ? "placeholder-project" : ""
                }`}
                key={project.title}
              >
                <div className="project-topline">
                  <span>{project.eyebrow}</span>
                </div>
                <h3>{project.title}</h3>
                <p className="project-subtext">{project.meta}</p>
                <p>{project.description}</p>
                <div className="case-study-block">
                  <p className="detail-label">Engineering Challenges</p>
                  <ul>
                    {project.challenges.map((challenge) => (
                      <li key={challenge}>{challenge}</li>
                    ))}
                  </ul>
                </div>
                <div className="case-study-block">
                  <p className="detail-label">Approach</p>
                  <ul>
                    {project.approach.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <p className="impact-line">{project.impact}</p>
                <div className="chip-row">
                  {project.chips.map((chip) => (
                    <span key={chip}>{chip}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section reveal">
          <div className="section-heading">
            <p className="section-tag">07 / Toolkit</p>
            <h2>Tools I use to build and support software.</h2>
          </div>
          <div className="tool-columns">
            {skills.map((group) => (
              <article className="panel tool-card" key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section reveal">
          <div className="section-heading">
            <p className="section-tag">08 / Engineering Principles</p>
            <h2>How I approach building systems that works in practice.</h2>
          </div>
          <div className="card-grid principles-grid">
            {principles.map((principle) => (
              <article
                className="panel skill-card principle-card"
                key={principle.title}
              >
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="content-section reveal">
          <article className="panel contact-panel">
            <p className="section-tag">09 / Contact</p>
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
    </div>
  );
}

export default App;
